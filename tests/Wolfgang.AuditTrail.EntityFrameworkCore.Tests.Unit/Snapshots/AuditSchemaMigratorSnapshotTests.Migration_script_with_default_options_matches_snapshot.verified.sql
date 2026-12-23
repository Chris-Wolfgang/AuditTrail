CREATE TABLE "__AuditSchemaVersion" (
    "Id" INTEGER NOT NULL CONSTRAINT "PK___AuditSchemaVersion" PRIMARY KEY,
    "Version" INTEGER NOT NULL
);

CREATE TABLE "AuditHeader" (
    "HeaderId" TEXT NOT NULL CONSTRAINT "PK_AuditHeader" PRIMARY KEY,
    "AuditSeq" INTEGER NOT NULL DEFAULT 0,
    "TransactionId" TEXT NOT NULL,
    "Ordinal" INTEGER NOT NULL DEFAULT 0,
    "AuditedAtUtc" TEXT NOT NULL,
    "OccurredAtUtc" TEXT NULL,
    "UserId" TEXT NOT NULL,
    "OnBehalfOfUserId" TEXT NULL,
    "EntityType" TEXT NOT NULL,
    "EntityTable" TEXT NOT NULL,
    "EntityKey" TEXT NOT NULL,
    "Operation" TEXT NOT NULL
);

CREATE TABLE "AuditDetail" (
    "DetailId" INTEGER NOT NULL CONSTRAINT "PK_AuditDetail" PRIMARY KEY AUTOINCREMENT,
    "HeaderId" TEXT NOT NULL,
    "ColumnName" TEXT NOT NULL,
    "ValueText" TEXT NULL,
    "ValueType" TEXT NOT NULL,
    CONSTRAINT "FK_AuditDetail_AuditHeader_HeaderId" FOREIGN KEY ("HeaderId") REFERENCES "AuditHeader" ("HeaderId") ON DELETE CASCADE
);

CREATE INDEX "IX_AuditDetail_ColumnName" ON "AuditDetail" ("ColumnName");

CREATE INDEX "IX_AuditDetail_HeaderId" ON "AuditDetail" ("HeaderId");

CREATE INDEX "IX_AuditHeader_AuditedAtUtc" ON "AuditHeader" ("AuditedAtUtc");

CREATE INDEX "IX_AuditHeader_AuditSeq" ON "AuditHeader" ("AuditSeq");

CREATE INDEX "IX_AuditHeader_EntityType_EntityKey" ON "AuditHeader" ("EntityType", "EntityKey");

CREATE INDEX "IX_AuditHeader_TransactionId" ON "AuditHeader" ("TransactionId");

CREATE INDEX "IX_AuditHeader_TransactionId_Ordinal" ON "AuditHeader" ("TransactionId", "Ordinal");

INSERT INTO "__AuditSchemaVersion" ("Id", "Version")
VALUES (1, 5);
SELECT changes();


UPDATE "AuditHeader" SET "AuditSeq" = numbered.n FROM (SELECT "HeaderId", ROW_NUMBER() OVER (ORDER BY "AuditedAtUtc", "TransactionId", "Ordinal") AS n FROM "AuditHeader") AS numbered WHERE "AuditHeader"."HeaderId" = numbered."HeaderId";
CREATE TRIGGER IF NOT EXISTS "AuditHeader_AuditSeq" AFTER INSERT ON "AuditHeader" FOR EACH ROW WHEN NEW."AuditSeq" = 0 BEGIN UPDATE "AuditHeader" SET "AuditSeq" = NEW.rowid WHERE rowid = NEW.rowid; END;