type: feature

The `AuditValueSerializerContractTests` base in Wolfgang.AuditTrail.TestKit.Xunit now also checks `float` NaN and infinities, nullable value types (`int?`, `decimal?`, `Guid?`, `DateTimeOffset?`, null included), and that a value encoded in one culture decodes the same in another (de-DE, tr-TR, fr-FR, ar-SA). A serializer that formats or parses with the current culture now fails the contract.
