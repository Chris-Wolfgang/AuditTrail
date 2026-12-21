using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using Testcontainers.MsSql;
using Wolfgang.AuditTrail;
using Wolfgang.AuditTrail.Entities;
using Wolfgang.AuditTrail.Example.AdventureWorks;
using Wolfgang.AuditTrail.Schema;

// AdventureWorks demo
// -------------------
// Spins up a SQL Server container, restores the canonical AdventureWorks2022
// sample database into it, then mutates a few realistic rows (rename a
// salesperson, update an email, insert + delete a secondary email). Prints
// the resulting audit history so you can see exactly what the library captures
// against a real production-style schema.
//
// Requires Docker. Run from the repo root:
//   dotnet run --project examples/Wolfgang.AuditTrail.EntityFrameworkCore.Example.AdventureWorks
//
// First run takes ~60-90 sec because it pulls and restores the AdventureWorks
// .bak. Subsequent runs reuse the cached image so they're much faster.

Console.WriteLine("📦 Starting SQL Server container + restoring AdventureWorks2022...");

await using var container = new MsSqlBuilder("mcr.microsoft.com/mssql/server:2022-CU14-ubuntu-22.04")
    .Build();
await container.StartAsync();
await RestoreAdventureWorksAsync(container);

// Switch InitialCatalog to AdventureWorks2022 via SqlConnectionStringBuilder
// rather than string.Replace — safer (no risk of replacing substrings inside
// the password or other values) and clearer about intent.
var connStr = new SqlConnectionStringBuilder(container.GetConnectionString())
{
    InitialCatalog = "AdventureWorks2022",
}.ConnectionString;

var auditOptions = new AuditOptions
{
    Schema = "Audit",          // keeps audit tables out of AdventureWorks's own schemas
};
IAuditUserProvider userProvider = new StaticAuditUserProvider("hr-admin@adventure-works.com");

var dbOptions = new DbContextOptionsBuilder<AdventureWorksContext>()
    .UseSqlServer(connStr)
    .Options;

// Deployment step: install the audit tables (and only the audit tables). In a real
// deployment this is the CLI, run before the application starts:
//   audittrail migrate --provider sqlserver --connection-string-env AUDIT_DB --schema Audit
// The demo's database only exists inside this process, so it runs the same migrator
// the CLI runs. The migrator creates the "Audit" schema too, and leaves
// AdventureWorks's own tables alone.
var migrationsOptions = new DbContextOptionsBuilder<AuditMigrationsDbContext>()
    .UseSqlServer(connStr)
    .Options;
await using (var migrations = new AuditMigrationsDbContext(migrationsOptions, auditOptions))
{
    await AuditSchemaMigrator.RunAsync(migrations);
}

// Application startup: check the schema instead of changing it. Throws
// AuditSchemaVersionMismatchException, naming 'audittrail migrate', if the
// deployment step was skipped.
await using (var startup = new AdventureWorksContext(dbOptions, userProvider, auditOptions))
{
    await startup.VerifyAuditSchemaAsync();
}

// 1. Update — a salesperson gets married and changes her last name.
Console.WriteLine();
Console.WriteLine("✏️  Renaming an employee...");
await using (var ctx = new AdventureWorksContext(dbOptions, userProvider, auditOptions))
{
    var ken = await ctx.People.SingleAsync(p => p.BusinessEntityID == 1);
    Console.WriteLine($"  Before: {ken.FirstName} {ken.MiddleName} {ken.LastName} (type={ken.PersonType})");
    ken.LastName = "Sánchez-Smith";
    await ctx.SaveChangesAsync();
    Console.WriteLine($"  After:  {ken.FirstName} {ken.MiddleName} {ken.LastName}");
}

// 2. Update — change the primary email for that same person.
Console.WriteLine();
Console.WriteLine("📧  Updating their primary email...");
await using (var ctx = new AdventureWorksContext(dbOptions, userProvider, auditOptions))
{
    var email = await ctx.EmailAddresses.FirstAsync(e => e.BusinessEntityID == 1);
    Console.WriteLine($"  Before: {email.EmailAddress1}");
    email.EmailAddress1 = "ken.sanchez-smith@adventure-works.com";
    await ctx.SaveChangesAsync();
    Console.WriteLine($"  After:  {email.EmailAddress1}");
}

// 3. Insert + immediate delete — add then remove a secondary email for that
// same person. We use EmailAddress rather than Person because EmailAddress's
// only FK is to an existing BusinessEntity (Person 1 already exists), so the
// insert won't trip AdventureWorks's FK constraints. EmailAddressID is an
// identity column in the real schema (configured in OnModelCreating), so SQL
// Server assigns the key on insert.
Console.WriteLine();
Console.WriteLine("➕  Adding then immediately removing a secondary email...");
await using (var ctx = new AdventureWorksContext(dbOptions, userProvider, auditOptions))
{
    var secondary = new EmailAddress
    {
        BusinessEntityID = 1,
        EmailAddress1    = "ken.alt@adventure-works.com",
    };
    ctx.EmailAddresses.Add(secondary);
    await ctx.SaveChangesAsync();
    Console.WriteLine($"  Added secondary email id={secondary.EmailAddressID}");

    ctx.EmailAddresses.Remove(secondary);
    await ctx.SaveChangesAsync();
    Console.WriteLine($"  Removed secondary email id={secondary.EmailAddressID}");
}

// 4. Print the resulting audit history for those rows.
Console.WriteLine();
Console.WriteLine("📜 Audit history for affected rows:");
int auditRowCount;
await using (var ctx = new AdventureWorksContext(dbOptions, userProvider, auditOptions))
{
    var headers = await ctx.Set<AuditHeader>()
        .Include(h => h.Details)
        .OrderBy(h => h.AuditedAtUtc)
        .ThenBy(h => h.HeaderId)
        .ToListAsync();

    foreach (var h in headers)
    {
        var operationName = h.Operation switch
        {
            AuditOperation.Insert => "INSERT",
            AuditOperation.Update => "UPDATE",
            AuditOperation.Delete => "DELETE",
            _ => h.Operation.ToString(),
        };

        Console.WriteLine();
        Console.WriteLine($"  [{h.AuditedAtUtc:u}] {operationName} on {h.EntityType.Split('.')[^1]} key={h.EntityKey} by {h.UserId}");
        foreach (var d in h.Details.OrderBy(d => d.ColumnName, StringComparer.Ordinal))
        {
            Console.WriteLine($"      {d.ColumnName} = {d.ValueText ?? "<null>"}  ({d.ValueType})");
        }
        if (h.Details.Count == 0)
        {
            Console.WriteLine("      (no detail rows — CaptureDeletedValues=false)");
        }
    }

    auditRowCount = headers.Count;
}

Console.WriteLine();
Console.WriteLine($"✅  Done — {auditRowCount} audit rows captured atomically with the user data.");

// container is disposed via `await using` at top — DisposeAsync runs even on
// exception, keeping the SQL Server container from leaking.



// ----------------------------------------------------------------------------

static async Task RestoreAdventureWorksAsync(MsSqlContainer container)
{
    // The SQL Server image ships no curl/wget, so download the backup on the host
    // and copy it into the container, then RESTORE.
    var bakPath = "/var/opt/mssql/backup/AdventureWorks2022.bak";

    var bak = await AdventureWorksBackup.DownloadAsync();
    await container.CopyAsync(bak, bakPath);

    // RESTORE DATABASE ... WITH MOVE so the MDF/LDF land where SQL Server expects.
    var sql = $@"
        RESTORE DATABASE [AdventureWorks2022]
          FROM DISK = '{bakPath}'
          WITH MOVE 'AdventureWorks2022' TO '/var/opt/mssql/data/AdventureWorks2022.mdf',
               MOVE 'AdventureWorks2022_log' TO '/var/opt/mssql/data/AdventureWorks2022_log.ldf',
               REPLACE;
    ";

    // Pull the SA password out of the container's own connection string so it
    // stays in sync if Testcontainers changes its default and so no credential
    // literal sits in source for secret scanners to flag.
    var saPassword = new SqlConnectionStringBuilder(container.GetConnectionString()).Password;

    // No -S: sqlcmd connects to the server inside the container it runs in.
    var restore = await container.ExecAsync(new[]
    {
        "/opt/mssql-tools18/bin/sqlcmd",
        "-U", "sa",
        "-P", saPassword,
        "-No",
        "-Q", sql,
    });
    if (restore.ExitCode != 0)
    {
        throw new InvalidOperationException($"AdventureWorks restore failed: {restore.Stderr}");
    }
}



namespace Wolfgang.AuditTrail.Example.AdventureWorks
{
    public sealed class StaticAuditUserProvider : IAuditUserProvider
    {
        private readonly AuditUser _user;
        public StaticAuditUserProvider(string userId) => _user = new AuditUser(userId);
        public AuditUser GetCurrentUser() => _user;
    }
}
