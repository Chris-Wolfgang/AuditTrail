type: internal

The generator test for the DST-gap filter sampled random dates against the machine's zone, so it could not fail on a UTC machine and almost never elsewhere. `ExistingLocalTimeArbitrary` gains an internal `Filtered(source, zone)` that the public-facing generator now goes through, and a new test feeds it a source that is half gap values in a fixed zone (#861).
