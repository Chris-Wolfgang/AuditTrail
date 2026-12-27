window.BENCHMARK_DATA = {
  "lastUpdate": 1798352332869,
  "repoUrl": "https://github.com/Chris-Wolfgang/AuditTrail",
  "entries": {
    "Mutation score": [
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "48992e6b8cacd10eb3f1e70e630e06d5de0f155d",
          "message": "build: pin the .NET SDK to the 10.0 major in global.json (#517)\n\nUbuntu runner image 20261111.196 preinstalls SDK 11.0.100. Without a\nglobal.json the build takes the newest installed SDK, so Linux and Windows\ncan compile with different SDKs (cross-OS reproducible-build mismatch seen on\nEtl-DbClient main 07871c1). Pin the 10.0 major with latestFeature roll-forward,\nas the fleet reproducible-builds standard specifies.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T18:52:27Z",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/48992e6b8cacd10eb3f1e70e630e06d5de0f155d"
        },
        "date": 1794617363481,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit)",
            "value": 77.14,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "08fb302ff602b7defca3bffb3e414a643b5be4e9",
          "message": "ci(benchmarks): retry the SQLite trend check once before failing the run (#509)\n\nThe push-to-main SQLite trend gate failed 4 of 13 runs this week (11-02, 11-06,\n11-07, 11-08). The unaudited baselines slowed as much as the audited benchmarks\nand the commits in between only touched docs, examples and templates, which\npoints at shared-runner noise (#404 records the same pattern twice before).\n\nThe action stores its data point before it evaluates the alert, so a plain\nrerun would compare against the noisy point and pass on a real regression.\nCheck attempt 1 with auto-push off, discard the local gh-pages commit, re-run\nthe benchmark only if it alerted, and store the run that decides the outcome.\nTwo alerts in a row still fail the run and file the tracking issue.\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-15T01:09:59Z",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/08fb302ff602b7defca3bffb3e414a643b5be4e9"
        },
        "date": 1794748246864,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit)",
            "value": 77.14,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cb92b98bdc576e931531fab43c8ab0ee18c91e5e",
          "message": "docs: describe the canonical reproducible-build gate in the verifier doc (#543)\n\n#507: docs/REPRODUCIBLE-BUILD.md described the old hand-edited workflow\n(build on Ubuntu and Windows, gate on cross-OS identity). State what the\ncanonical workflow does: same-commit double pack on Ubuntu gates\n(.dll/.pdb byte-identical, packages entry by entry), Windows reports.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T20:46:46Z",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/cb92b98bdc576e931531fab43c8ab0ee18c91e5e"
        },
        "date": 1795355249703,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit)",
            "value": 77.14,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "61a225189df8b94e5657a053dad028148828785b",
          "message": "build: add net11.0 to the integration suites and the benchmarks (#556)\n\nTests.Integration, Schema.Tests.Integration and the Benchmarks project were\nthe last multi-TFM lists without net11.0 (#513). The net11.0 slot reuses the\nnet10.0 slot's EF Core 10 provider packages and Compile Remove items (the\nproviders ship net10.0 builds, which net11.0 consumes). The benchmark\nsources' `#if NET10_0` provider blocks become `#if NET10_0_OR_GREATER` so\nthe net11.0 build compiles the same providers.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-28T21:39:54Z",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/61a225189df8b94e5657a053dad028148828785b"
        },
        "date": 1795932541736,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit)",
            "value": 77.14,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "bf799e807e11fe6a8b5fbb75039199a8b3bf7c69",
          "message": "docs: add a page on importing audit rows from another store (#573)\n\nCovers the non-auditing import context, one-save atomicity, idempotent\nretries on HeaderId, DetailId reassignment, trust checks and schema\nownership. The OccurredAtUtc part waits for #566.\n\nRefs #570\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-05T17:28:44Z",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/bf799e807e11fe6a8b5fbb75039199a8b3bf7c69"
        },
        "date": 1796537232322,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit)",
            "value": 77.91,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "680aba4c8fc1a050f06beba3d056500110619c45",
          "message": "fix(deps): bump Identity.EntityFrameworkCore to 10.0.16 (GHSA-47j5-f64q-w7xc) (#581)\n\n* fix(deps): bump Microsoft.AspNetCore.Identity.EntityFrameworkCore to 10.0.16 (GHSA-47j5-f64q-w7xc)\n\nResolves Dependabot alert 52 (medium) on the DocExamples test project.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(deps): bump CLI Microsoft.Extensions.Hosting to 11.0.1 (System.Text.Json advisories)\n\nHosting 11.0.0 pulls System.Text.Json 11.0.0, which now has two high-severity\nadvisories (GHSA-jhxf-6qff-p2jg, GHSA-mr7c-36pq-2g89). With warnings as\nerrors, NU1903 fails restore of the CLI and its tests, failing Stage 1 and\nVerify SourceLink. The CLI unit tests' Logging.Abstractions pin moves to\n11.0.1 too, otherwise restore reports an NU1605 downgrade.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs(changelog): add fragment for the CLI Hosting 11.0.1 bump\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(deps): pin Microsoft.Bcl.Cryptography 10.0.16 in Schema.Tests.Integration\n\nMicrosoft.Data.SqlClient 8.0.0 pulls Microsoft.Bcl.Cryptography 10.0.15 on\nnet10.0/net11.0, which carries GHSA-jhxf-6qff-p2jg. Stage 1 restores that\nproject with warnings as errors, so NU1903 failed the run. 10.0.16 is the\npatched release.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-12T17:19:56Z",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/680aba4c8fc1a050f06beba3d056500110619c45"
        },
        "date": 1797142096523,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit)",
            "value": 78.69,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d1190dd65addec074dbc7ae09e99c65833364de2",
          "message": "Bump dotnet-reportgenerator-globaltool and 12 others (#717)\n\nBumps dotnet-reportgenerator-globaltool from 5.6.1 to 5.6.3\nBumps Meziantou.Analyzer from 3.0.344 to 3.0.354\nBumps Microsoft.Bcl.Cryptography from 10.0.16 to 11.0.1\nBumps Microsoft.NET.Test.Sdk from 18.12.0 to 18.13.0\nBumps Microsoft.VisualStudio.Threading.Analyzers from 18.12.1 to 18.13.4\nBumps Serilog from 4.4.1 to 4.4.2\nBumps Serilog.Extensions.Hosting from 11.0.0 to 11.0.1\nBumps Serilog.Settings.Configuration from 11.0.0 to 11.0.1\nBumps Serilog.Sinks.Console from 6.1.1 to 6.1.2\nBumps Serilog.Sinks.File from 7.0.0 to 8.0.0\nBumps SonarAnalyzer.CSharp from 10.37.0.15768 to 10.38.0.16364\nBumps System.Security.Cryptography.Pkcs from 11.0.0 to 11.0.1\nBumps xunit.v3.aot from 4.0.3 to 4.0.4\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.354\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Bcl.Cryptography\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.VisualStudio.Threading.Analyzers\n  dependency-version: 18.13.4\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog\n  dependency-version: 4.4.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog.Extensions.Hosting\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog.Settings.Configuration\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog.Sinks.Console\n  dependency-version: 6.1.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog.Sinks.File\n  dependency-version: 8.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.38.0.16364\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: xunit.v3.aot\n  dependency-version: 4.0.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-12-20T02:48:51Z",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/d1190dd65addec074dbc7ae09e99c65833364de2"
        },
        "date": 1797747024755,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit)",
            "value": 79.84,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4c53321b4c60c96f6f9dee1fa4a690981c574cd4",
          "message": "feat: AuditOptions.SaveMode, audit rows in the same save as the data (#757)\n\n* feat: AuditOptions.SaveMode, audit rows in the same save as the data (#688)\n\nAuditSaveMode.TwoPass (default, unchanged), Automatic and SinglePass. In\none-save mode the header and detail rows are added to the change tracker\nbefore the save, so one SaveChanges writes data and history atomically,\nwith no transaction of AuditTrail's own and under EF Core's own execution\nstrategy (its retries reuse the same tracked rows).\n\n- Decision per entity type, from the finished model, stored on the\n  AuditEntityPlan (part 1): a key or audited property needs the database\n  when it is generated and is not a Guid EF Core generates in the app (a\n  key generated on add, or a property with a value generator, with no\n  default or computed SQL and no default value), or is a foreign key to\n  such a key. Found while testing: EF Core leaves a non-key Guid marked\n  ValueGeneratedOnAdd() with no generator to the database, so the issue's\n  \"Guid OnAdd with no default SQL\" rule is narrowed to that. HiLo and\n  sequences count as two passes.\n- Automatic: one save unless a type in the save needs two or the bulk\n  writer applies. SinglePass: never the bulk writer; the first save on a\n  model with offending members throws once per save with every\n  Type.Property listed (computed once per model, runtime annotation).\n- Both paths. AuditingDbContext: SaveSinglePass(Async). Interceptor:\n  SavingChanges adds the rows; failure hooks detach them; a later save\n  also drops rows a save left behind when an interceptor after ours threw.\n- #687 hooks in one-save mode run just before the save with the rows\n  final but Added; what they add joins the save; the read-only check\n  compares the rows with a copy taken first (count, state, values); a hook\n  that calls SaveChanges fails the save; a failed save undoes only what\n  the hooks did and the audit rows, leaving the user's entries pending.\n- acceptAllChangesOnSuccess: false works in one-save mode (the rows are\n  part of that save and are accepted with it).\n- Caveat (documented on SaveMode): in one-save mode AuditingDbContext\n  captures before SavingChanges interceptors run, as the interceptor\n  always has.\n\nTests (AuditSaveModeTests, both paths, sync and async): TwoPass saves\ntwice; Automatic once for app-generated values (insert/update/delete) and\ntwice for identity, default SQL, computed, rowversion and a foreign key to\nan identity key, recording the database's value; a mixed save twice;\nSinglePass throws listing every member; SinglePass skips the bulk writer,\nAutomatic keeps it; a failed one-save leaves no data or audit rows and a\nretry writes one set; caller-transaction rollback; a retrying execution\nstrategy; acceptAllChangesOnSuccess: false; hooks see the final rows in\neach mode, their writes join the save, tampering and saving fail, a throw\nis undone. AuditSavePlannerTests: each generated-value rule (sequence-style\nlong included; SQLite has no sequences, so that one is checked on the\nmodel), EF Core's Guid generation premise, keyless types, and the\nsingle-pass check computed once per model.\n\nUnit: net6 542, net8 634, net10 638, net11 636 passing; test assembly line\ncoverage 100% on every TFM. Not run here: provider integration tests\n(SQL Server / PostgreSQL / MySQL) in one-save mode.\n\nCloses #688\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: clear the InspectCode findings on the save mode tests\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n\n* refactor: number AuditSaveMode TwoPass, SinglePass, Automatic\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-27T02:08:56Z",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/4c53321b4c60c96f6f9dee1fa4a690981c574cd4"
        },
        "date": 1798352329876,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit)",
            "value": 77.94,
            "unit": "%"
          }
        ]
      }
    ]
  }
}