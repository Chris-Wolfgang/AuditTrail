# 0006 — Escape composite key parts and normalize decimal key parts

- **Status:** Accepted
- **Date:** 2026-12-20
- **Deciders:** Chris Wolfgang
- **Amends:** [ADR 0004](0004-pipe-delimited-default-key-serializer.md)

## Context and problem statement

[ADR 0004](0004-pipe-delimited-default-key-serializer.md) made
`PipeDelimitedEntityKeySerializer` the default. It joins key parts with `'|'`
without escaping and leaves consumers with pipe-containing composite keys to
swap in another serializer. A code review (issue #608) found two ways the
default splits or merges one entity's history:

- **Composite keys collide.** `("a|b", "c")` and `("a", "b|c")` both serialize
  to `a|b|c`, so two different entities share one history.
- **Decimal key parts keep their scale.** `1.0m` serializes to `1.0` and
  `1.00m` to `1.00`, so one entity can get two keys and its history splits.

## Considered options

- **Keep ADR 0004 as is** and document both cases.
- **Escape and normalize in the default serializer.**
- **Switch the default to JSON**, which ADR 0004 rejected for readability.

## Decision

The default serializer changes in two ways. The rest of ADR 0004 stands:
pipe-delimited, invariant culture, `null` parts as the empty string, and a
pluggable `IAuditEntityKeySerializer`.

1. **Composite keys escape `\` and `|` inside each part**, as `\\` and `\|`.
   The separator between parts stays a bare `|`. A single-part key is written
   as-is: with no separator it cannot collide, and the common keys (`int`,
   `Guid`, a plain string such as `DOMAIN\user`) keep their current form.
2. **Decimal parts drop trailing zeros**, using the custom format
   `0.############################` under the invariant culture. `1.0m` and
   `1.00m` both give `1`. The format never switches to exponent notation (as
   `G29` does for `0.0000001m`), and `-0.0m` gives `0`.

### Rationale

- The escape changes stored keys only for composite parts that contain `\` or
  `|`, which are exactly the keys that could collide.
- Escaping the escape character too (`\` → `\\`) keeps the encoding
  unambiguous: `("a\", "b")` gives `a\\|b`, which no other pair of parts can
  produce.
- Decimal normalization changes only keys whose decimal parts carry trailing
  zeros.

## Consequences

- **Positive:** distinct composite keys give distinct strings, and one entity's
  decimal key gives one string whatever scale EF reads it with.
- **Negative:** rows already written keep their old strings. A composite key
  with `\` or `|` in a part, or a decimal key with trailing zeros, is stored in
  a different form after the upgrade, so a query for one entity's full history
  across the upgrade has to match both forms.
- **Follow-ups:** none.
