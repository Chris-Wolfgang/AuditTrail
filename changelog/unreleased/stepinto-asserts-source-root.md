type: internal

The scheduled SourceLink step-into check now also fails when the stepped-into frame is not under the deterministic `/_/` source root, instead of passing on the file name alone.
