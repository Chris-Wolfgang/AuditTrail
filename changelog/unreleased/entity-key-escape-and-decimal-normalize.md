type: fix

The default entity-key serializer now escapes `\` and `|` inside the parts of a composite key (as `\\` and `\|`), so keys such as `("a|b", "c")` and `("a", "b|c")` no longer share one history, and it drops trailing zeros from decimal key parts, so `1.0m` and `1.00m` give the same key. Single-part keys without decimals are unchanged; rows written before the upgrade keep their old key strings (ADR 0006).
