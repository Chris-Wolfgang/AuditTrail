type: fix

`StringAuditValueSerializer.Decode` threw for a stored enum name the enum no longer has (a member renamed or removed after the audit row was written). It now returns the stored text, as it already does when the enum type itself cannot be resolved (#837).
