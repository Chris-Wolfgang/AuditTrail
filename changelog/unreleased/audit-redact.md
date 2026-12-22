type: feature
New `[AuditRedact]` attribute and `.AuditRedact()` fluent method: a change to a redacted property still writes its detail row (who and when), but its value is never stored. The row has a `null` `ValueText` and the `ValueType` `Redacted` (`AuditDetail.RedactedValueType`) (#706).
