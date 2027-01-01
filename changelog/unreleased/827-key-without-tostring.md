type: fix

A key whose CLR type does not override `ToString` (for example a key class mapped through a value converter) was recorded as the type's name, so every such row had the same `EntityKey`. `PipeDelimitedEntityKeySerializer` now throws `NotSupportedException` for it, as the value serializer already does; override `ToString` or register an `IAuditEntityKeySerializer` (#827).
