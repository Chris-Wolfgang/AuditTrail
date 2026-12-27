type: internal
The protected-files guard now also covers `global.json`, `zizmor.yml` and every `stryker-config.json`, so a pull request cannot change the SDK pin, the Actions scanner's config or the mutation-score floor together with the code they judge (#645).
