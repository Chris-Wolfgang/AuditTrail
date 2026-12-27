type: fix
Each package's `THIRD-PARTY-NOTICES.md` is now generated from that package's own dependencies when it is packed, instead of one committed file shared by every package that went stale when dependencies were updated (#624).
