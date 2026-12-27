window.BENCHMARK_DATA = {
  "lastUpdate": 1798337834496,
  "repoUrl": "https://github.com/Chris-Wolfgang/AuditTrail",
  "entries": {
    "Audit Interceptor Provider Benchmarks (net10.0)": [
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dcf7a63460f9098f09be9f5beb099ee68d003061",
          "message": "Merge pull request #293 from Chris-Wolfgang/protected/wire-provider-benchmarks-into-ci\n\nci: wire ProviderSaveChangesBenchmarks into the main-push trend chart",
          "timestamp": "2026-09-15T12:15:02-04:00",
          "tree_id": "bb15e0c4770c741b818500ac7347a19bce531873",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/dcf7a63460f9098f09be9f5beb099ee68d003061"
        },
        "date": 1789489451750,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 4694709.666666667,
            "unit": "ns",
            "range": "± 22213.135693398475"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 28964184.5,
            "unit": "ns",
            "range": "± 2692739.019558524"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6044728.833333333,
            "unit": "ns",
            "range": "± 280537.26718803926"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 39213067.666666664,
            "unit": "ns",
            "range": "± 683513.9265460019"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 10061788.333333334,
            "unit": "ns",
            "range": "± 6849917.343221108"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 38996300,
            "unit": "ns",
            "range": "± 850162.5317437837"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 21280403.5,
            "unit": "ns",
            "range": "± 1306500.1680049642"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 124575120,
            "unit": "ns",
            "range": "± 19883678.64112451"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 5890511.833333333,
            "unit": "ns",
            "range": "± 54121.83705615815"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 37908891.666666664,
            "unit": "ns",
            "range": "± 3496252.122479918"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3785f1e9e8a7e12c6b595e83c7a1b9defa6783dc",
          "message": "Merge pull request #294 from Chris-Wolfgang/dependabot/github_actions/github-actions-3aa15cda2b\n\nbuild(deps): bump reviewdog/action-actionlint from 1.73.3 to 1.73.4 in the github-actions group",
          "timestamp": "2026-09-15T12:28:01-04:00",
          "tree_id": "bfb07a1a541947b8e27c95c411a36d96754b055e",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/3785f1e9e8a7e12c6b595e83c7a1b9defa6783dc"
        },
        "date": 1789490274423,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3326899.5,
            "unit": "ns",
            "range": "± 30827.073555561514"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 19975293.833333332,
            "unit": "ns",
            "range": "± 1133324.5387290146"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6192020.166666667,
            "unit": "ns",
            "range": "± 201215.12275754358"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 69404665.83333333,
            "unit": "ns",
            "range": "± 27209116.29281415"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8988872.666666666,
            "unit": "ns",
            "range": "± 6406376.886794153"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 31522054.333333332,
            "unit": "ns",
            "range": "± 508559.2461182211"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 19150086.833333332,
            "unit": "ns",
            "range": "± 877997.1286202098"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 98955399.16666667,
            "unit": "ns",
            "range": "± 11058116.27877788"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6202236.5,
            "unit": "ns",
            "range": "± 89877.61519421841"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 42018856.666666664,
            "unit": "ns",
            "range": "± 4536170.548262525"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ba3b3c7114078e5df8bf8e2374165ed277b82411",
          "message": "Merge pull request #298 from Chris-Wolfgang/fix/benchmarks-yaml-provider-failure-resilience\n\nfix: benchmarks.yaml resilience after a real production failure",
          "timestamp": "2026-09-15T16:13:34-04:00",
          "tree_id": "30c7abfbc7be8fb4401797d5e1141cfa37c3aba7",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/ba3b3c7114078e5df8bf8e2374165ed277b82411"
        },
        "date": 1789503771354,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6898342.833333333,
            "unit": "ns",
            "range": "± 117040.63198878129"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 50322489.333333336,
            "unit": "ns",
            "range": "± 2452281.735946613"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6632984,
            "unit": "ns",
            "range": "± 167981.8083484042"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 39328576.166666664,
            "unit": "ns",
            "range": "± 817472.2509323073"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11710638.666666666,
            "unit": "ns",
            "range": "± 6572150.261984759"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 52895121.333333336,
            "unit": "ns",
            "range": "± 8325539.868730816"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 312954187.6666667,
            "unit": "ns",
            "range": "± 426114707.69874835"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 574270992,
            "unit": "ns",
            "range": "± 662308295.7219772"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6716485.666666667,
            "unit": "ns",
            "range": "± 48769.45176371509"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 48697521,
            "unit": "ns",
            "range": "± 4084227.191441118"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7e04a11191eb66bbdfa9239cd57c8c0a54dbe562",
          "message": "Merge pull request #307 from Chris-Wolfgang/chore/baseline-0.4.1\n\nchore(pack): advance PackageValidation baseline to 0.4.1",
          "timestamp": "2026-09-15T18:51:17-04:00",
          "tree_id": "5963320c3bffac604e5faab94473104efb5d547b",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/7e04a11191eb66bbdfa9239cd57c8c0a54dbe562"
        },
        "date": 1789513227261,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 9776224.666666666,
            "unit": "ns",
            "range": "± 56992.002994572256"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 39895658.333333336,
            "unit": "ns",
            "range": "± 2073598.1799901188"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6649200.166666667,
            "unit": "ns",
            "range": "± 138258.61550128923"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 41647900.666666664,
            "unit": "ns",
            "range": "± 715692.3536222344"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11327639,
            "unit": "ns",
            "range": "± 6798824.097620338"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 55986785,
            "unit": "ns",
            "range": "± 14740357.078313231"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 27418277,
            "unit": "ns",
            "range": "± 420162.34794184024"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 252172097.16666666,
            "unit": "ns",
            "range": "± 159928303.54447994"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 7329426.666666667,
            "unit": "ns",
            "range": "± 356212.8101154327"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 47078923.5,
            "unit": "ns",
            "range": "± 5947502.7682044"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e6bf9fd11e0354695f451de3cdb1507e409c830d",
          "message": "Merge pull request #309 from Chris-Wolfgang/baseline/scorecard-badge\n\ndocs: add OpenSSF Scorecard badge to README (baseline item 17)",
          "timestamp": "2026-09-15T21:56:06-04:00",
          "tree_id": "dc07530abd5dbae8af140a69cedd71a586437922",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/e6bf9fd11e0354695f451de3cdb1507e409c830d"
        },
        "date": 1789524313833,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 4800439.833333333,
            "unit": "ns",
            "range": "± 64393.53658818045"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 29745280.333333332,
            "unit": "ns",
            "range": "± 1746402.0060170377"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6484990.333333333,
            "unit": "ns",
            "range": "± 28955.690448223355"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 45867415.166666664,
            "unit": "ns",
            "range": "± 10945633.129262388"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 10498963.666666666,
            "unit": "ns",
            "range": "± 7042570.405147422"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 47098647.5,
            "unit": "ns",
            "range": "± 13590092.335881608"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 23343527,
            "unit": "ns",
            "range": "± 914240.4972418363"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 213703549.66666666,
            "unit": "ns",
            "range": "± 109615902.95145434"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 5817426.333333333,
            "unit": "ns",
            "range": "± 63532.800775137664"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 38547700.333333336,
            "unit": "ns",
            "range": "± 4050250.0563996457"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f068e6421119856259bf034f7d1a2a5042702167",
          "message": "chore: ship gitleaks pre-commit hook (baseline item 4) (#308)\n\n* chore: ship gitleaks pre-commit hook (baseline item 4)\n\nCopies .githooks/pre-commit from repo-template and documents\n`git config core.hooksPath .githooks` in CONTRIBUTING.md's Getting\nStarted steps, matching the template's wording. The hook runs\n`gitleaks protect --staged --redact` on each commit and blocks on a\nhit; if the gitleaks CLI isn't installed it warns and lets the commit\nthrough, since pr.yaml's \"Secrets Scan (gitleaks)\" catches the same\nthing in CI.\n\nCloses #299\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* fix: make .gitleaks.toml extend the built-in rules -- it defined none\n\nCopilot flagged on the hook that an allowlist-only .gitleaks.toml has no\ndetection rules. Verified against gitleaks v8.24.0 source and by\nexperiment, and it is worse than the hook: cmd/root.go loads\n(source)/.gitleaks.toml IN PLACE of the defaults whenever the file\nexists, and config.Translate only merges the built-in rules when\n[extend] useDefault = true. pr.yaml's \"Secrets Scan (gitleaks)\" runs\n`gitleaks detect --source .` with no --config, so it has been loading\nthis rule-less file too -- the CI gate has been passing while scanning\nfor nothing.\n\nRepro (throwaway repo, one commit with a synthetic ghp_ token):\n  no .gitleaks.toml            -> leaks found: 1  (built-in rules)\n  this repo's file, as-was     -> no leaks found  (zero rules)\n  this repo's file + [extend]  -> leaks found: 1\n\nSafe to turn on here: a full-history scan of AuditTrail (437 commits)\nwith the fixed config finds nothing, so CI will not go red on merge.\n\nThe same allowlist-only file ships from repo-template and is present\nin every fleet repo -- tracked separately; this PR fixes AuditTrail only.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-15T22:25:14-04:00",
          "tree_id": "9bed683e75521cfa498e41fa3ed0cb98d92fec63",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/f068e6421119856259bf034f7d1a2a5042702167"
        },
        "date": 1789526059887,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6700900.666666667,
            "unit": "ns",
            "range": "± 23101.33096454257"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 51637298.333333336,
            "unit": "ns",
            "range": "± 2675458.1625901633"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 7105979.333333333,
            "unit": "ns",
            "range": "± 238320.93940804558"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 40726269.833333336,
            "unit": "ns",
            "range": "± 1214748.3278841479"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11868776.666666666,
            "unit": "ns",
            "range": "± 6873507.923697283"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 48354601.833333336,
            "unit": "ns",
            "range": "± 2456498.1834066827"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 26106837.666666668,
            "unit": "ns",
            "range": "± 796889.1338607481"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 197545690,
            "unit": "ns",
            "range": "± 67088210.83574776"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6888802.833333333,
            "unit": "ns",
            "range": "± 210475.7319130482"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 44810261.5,
            "unit": "ns",
            "range": "± 4430953.1419866085"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "98f42d4f2411b6dd473bfd5a5e95dac1b715ea68",
          "message": "chore: add changelog fragment tooling (baseline item 19, part 1 of 2) (#311)\n\n* chore: add changelog fragment tooling (baseline item 19, part 1 of 2)\n\nCopies scripts/changelog.ps1 and changelog/unreleased/README.md from\nrepo-template verbatim, and creates the `no-changelog` label the check\nhonours. This is the non-protected half; the pr.yaml `changelog-check`\njob follows in a separate protected PR and MUST merge after this one --\nthat job fails closed if scripts/changelog.ps1 is not already on main\n(it refuses to run a PR-controlled copy of its own validator).\n\nVerified against this repo's layout: `bump` reads the em-dash\n\"## [0.4.1] — 2026-09-15\" heading as 0.4.1 -> 0.4.2; `check` fails on\na src/ change with no fragment, passes with the no-changelog label or\nan added fragment, and rejects a malformed fragment.\n\nRefs #304\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* fix: close a fragment-check bypass; align CHANGELOG headings with the tool\n\nTwo Copilot findings on the changelog tooling, both verified:\n\n1. `check` counted ANY added path under changelog/unreleased/ as a\n   fragment, but Get-Fragments only enumerates direct *.md children --\n   so `changelog/unreleased/sub/x.md` or `y.txt` satisfied the gate while\n   never being validated or assembled. Reproduced (src/ change + only\n   those two files -> passed). Predicate now requires a direct .md child;\n   the same probe now fails, and a real fragment still passes.\n\n2. `assemble` writes `## [x.y.z] - date` (Keep-a-Changelog's hyphen) but\n   every existing heading here used an em dash. Fixed in CHANGELOG.md,\n   not the script: the file's own header claims Keep-a-Changelog, whose\n   format is the hyphen, and the script is shared template code.\n   Normalized the 7 existing headings; a scratch `assemble` now inserts\n   a heading identical in form to its neighbours.\n\nFix 1 also applies to repo-template's copy; raised separately.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T10:47:01-04:00",
          "tree_id": "fe6fcee478794145ab3944da2da870d30ad5f38a",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/98f42d4f2411b6dd473bfd5a5e95dac1b715ea68"
        },
        "date": 1789570592211,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6757586.333333333,
            "unit": "ns",
            "range": "± 46772.201063594744"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 51785743.333333336,
            "unit": "ns",
            "range": "± 2499726.854042324"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 7726314,
            "unit": "ns",
            "range": "± 613005.7992458147"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 42687732.666666664,
            "unit": "ns",
            "range": "± 1293939.464948161"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11963878.333333334,
            "unit": "ns",
            "range": "± 7005243.522586873"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 51557875.666666664,
            "unit": "ns",
            "range": "± 582845.779953268"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 315859925,
            "unit": "ns",
            "range": "± 421029891.94612026"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 447856830.3333333,
            "unit": "ns",
            "range": "± 290193177.6997314"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 7325739.666666667,
            "unit": "ns",
            "range": "± 382812.9769813627"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 45781192,
            "unit": "ns",
            "range": "± 4208350.43677199"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "af91d11f2b6165aff20e72988bcc9fe716bbf384",
          "message": "ci: add security-alert triage workflow (baseline item 20) (#310)\n\n* ci: add security-alert triage workflow (baseline item 20)\n\nCopies .github/workflows/security-alerts.yml and scripts/security-alerts.ps1\nfrom repo-template verbatim. The script ships in the same PR because the\nworkflow sparse-checks-out scripts/security-alerts.ps1 at run time -- a\nworkflow-only split would land a nightly job that can't find its own\nlogic (the protected-file-split \"needs supporting files\" lesson).\n\nNightly it opens one `security`-labelled issue per open code-scanning,\nsecret-scanning, and Dependabot alert, and closes each when its alert\ncloses; Mondays it posts a stale-alerts summary. Issues are matched by\na body marker, so the existing `security`-labelled baseline issues are\nignored, not touched.\n\nHeads-up for the first run: AuditTrail currently has 13 open\ncode-scanning alerts (10 Scorecard -- 7 of them the known\npull_request_target finding on pr.yaml -- and 3 InspectCode), so\nexpect ~13 new issues the first night. That is the intended\n\"surface them for triage\" behaviour, not a bug.\n\nSecret-scanning and Dependabot reads need a SECURITY_ALERTS_TOKEN\nrepository secret (fine-grained PAT: Secret scanning alerts read,\nDependabot alerts read, Metadata read). Without it those two kinds are\nskipped with a notice; code-scanning works on GITHUB_TOKEN alone.\n\nCloses #305\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* fix: harden security-alerts workflow and script per review\n\nFour Copilot findings, each checked against the code/API before acting:\n\n- Both privileged checkouts now pin `ref: main`. Without it a\n  workflow_dispatch checks out the branch selected at dispatch, so a\n  branch carrying an edited scripts/security-alerts.ps1 would run with\n  SECURITY_ALERTS_TOKEN (a PAT scoped to every repo's secret-scanning\n  alerts), issues: write and, in the autofix job, security-events:\n  write. Requires write access to trigger, but it is the same\n  trusted-from-main rule pr.yaml already applies to its config and\n  validator, and costs nothing on schedule runs (already main).\n\n- Get-TrackedIssues: the issues listing is newest-first (confirmed\n  against the live API) and state=all includes closed summaries, so the\n  last-assignment-wins loop let an older CLOSED summary displace the\n  newer OPEN one -- the next run would then open a duplicate summary\n  instead of commenting. Now keeps the OPEN summary (else the newest).\n\n- Autofix mode: a failed `gh issue comment` was piped to Out-Null and\n  never counted, contradicting the documented \"exit 1 if any issue\n  create/close/comment failed\" contract. Now counted, and the mode\n  exits 1 when any write failed. Deliberately NOT treating a rejected\n  autofix POST as a failure: 403/404 there means \"not enabled\" or \"no\n  autofix for this alert\", an expected outcome that is already\n  recorded on the issue -- failing the job for it would be noise.\n\nAll three script/workflow changes apply to repo-template's copies too;\nraised separately.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T11:14:43-04:00",
          "tree_id": "70d4c09da8c1d49368955a3772071eca74009599",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/af91d11f2b6165aff20e72988bcc9fe716bbf384"
        },
        "date": 1789572175849,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 1944451.3333333333,
            "unit": "ns",
            "range": "± 36897.20771729662"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 11631989.333333334,
            "unit": "ns",
            "range": "± 781158.8239675292"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 3892443.6666666665,
            "unit": "ns",
            "range": "± 62777.85031628061"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 25492750.666666668,
            "unit": "ns",
            "range": "± 3434491.8994463114"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 6169137.666666667,
            "unit": "ns",
            "range": "± 4717004.054745908"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 21078858.5,
            "unit": "ns",
            "range": "± 298677.1103934816"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 12178473.833333334,
            "unit": "ns",
            "range": "± 105555.0485970867"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 55965549.833333336,
            "unit": "ns",
            "range": "± 6421507.208133487"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 4678700.333333333,
            "unit": "ns",
            "range": "± 550622.4220228716"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 31699969.5,
            "unit": "ns",
            "range": "± 5026610.774073023"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "398492e2c0edab930643133d32b42e57ed30f22e",
          "message": "ci: add changelog-fragment check to pr.yaml (baseline item 19, part 2 of 2) (#312)\n\n* ci: add changelog-fragment check to pr.yaml (baseline item 19, part 2 of 2)\n\nAdds the template's `changelog-check` job, placed before inspectcode as\nin the template, with the checkout pinned to the SHA this repo already\nuses. Fails any non-Dependabot PR that changes src/ without adding a\nfragment under changelog/unreleased/ (or carrying `no-changelog`).\n\nORDERING: merge only after #311 (scripts/changelog.ps1 + fragment dir)\nis on main. The job deliberately fails closed if the script is missing\nfrom origin/main, refusing to run a PR-controlled copy of its own\nvalidator -- so merging this first would fail every subsequent PR.\n\nCloses #304\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* fix: fetch main fully in changelog-check -- shallow base breaks the merge base\n\nCopilot flagged that `git fetch origin $BASE_SHA --depth=1` leaves the\nbase commit shallow. Reproduced: a PR branched 5 commits behind main,\nchecked out CI-style (PR head only, full depth), then main --depth=1\nand BASE_SHA --depth=1 -> `git diff BASE...HEAD` fails with \"fatal: no\nmerge base\". That is the normal state of any PR once anything else has\nmerged, so the template job as written would have failed valid PRs.\nDropping --depth=1 from both fetches keeps the repo unshallow;\nre-tested the same scenario and the check passes. Cost is negligible:\nthe PR head's history already contains most of main's.\n\nSame defect is in repo-template's pr.yaml; raised separately.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T11:32:19-04:00",
          "tree_id": "1a4014060fe5bbc3f4eae8d737f6af7f8a702072",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/398492e2c0edab930643133d32b42e57ed30f22e"
        },
        "date": 1789573172397,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 5637759.666666667,
            "unit": "ns",
            "range": "± 85316.00343624479"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 39397910.5,
            "unit": "ns",
            "range": "± 12077200.026331475"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 9061646.666666666,
            "unit": "ns",
            "range": "± 1917357.4961934807"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 47505100,
            "unit": "ns",
            "range": "± 10653383.63682755"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11907105.5,
            "unit": "ns",
            "range": "± 6193130.006615314"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 46601338,
            "unit": "ns",
            "range": "± 1803282.528527352"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 26671838.333333332,
            "unit": "ns",
            "range": "± 1061761.9716684779"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 188902635.66666666,
            "unit": "ns",
            "range": "± 19883860.834135063"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "64d2d49c9711d11675700c1d6d1bee9ef0e21c83",
          "message": "ci: pin every workflow action to a commit SHA with an exact # vX.Y.Z comment (#315)\n\nRan repo-template's scripts/pin-actions.ps1 -PinTags: tag references become\nSHA pins and major-only comments (# v7) become the exact tag on the pinned\ncommit (# v7.0.1), so zizmor's ref-version-mismatch stops firing when the\nmajor tag moves on. Only the ref/comment text changed. Dependabot keeps the\nprecision it finds, so this stays converted.\n\n51 already exact, 51 line(s) rewritten, 0 tag reference(s), 0 pinned SHA(s) with no tag\n\nRefs Chris-Wolfgang/repo-template#447\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T21:44:54-04:00",
          "tree_id": "e31eae5f75be0c8b264e6550539eb55482e906d6",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/64d2d49c9711d11675700c1d6d1bee9ef0e21c83"
        },
        "date": 1789610096984,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3696654.6666666665,
            "unit": "ns",
            "range": "± 62092.20854771824"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 22949937.333333332,
            "unit": "ns",
            "range": "± 2030827.9827652397"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 24369103.833333332,
            "unit": "ns",
            "range": "± 32069063.637248054"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 104986180.83333333,
            "unit": "ns",
            "range": "± 126498869.40087983"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8355868.5,
            "unit": "ns",
            "range": "± 5827716.815875322"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 30489958.166666668,
            "unit": "ns",
            "range": "± 727285.8121291336"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 20778945.833333332,
            "unit": "ns",
            "range": "± 603408.3620271875"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 130190904.33333333,
            "unit": "ns",
            "range": "± 15656829.06309117"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 146934235.33333334,
            "unit": "ns",
            "range": "± 121259126.63631596"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 36344259.666666664,
            "unit": "ns",
            "range": "± 4280296.9746647645"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "def5bca69c42fbb03b15caf5884cf1ca0a7cbadf",
          "message": "chore: take template updates via scripts/upgrade.ps1 (safe bucket) + .template-version (#339)\n\n* chore: take template updates via scripts/upgrade.ps1 (safe bucket) and stamp .template-version\n\nBase = repo-template 44d150679 (last template sync in this repo's history).\nIn sync : 3 file(s);Safe    : 23 file(s);Review  : 20 file(s);\n\nApplied the safe bucket (template changed, local untouched since the base, or\nnew in the template), plus: license-audit.yaml taken from the template where\nthe local allowlist was a subset (old .github/license/ layout removed),\ntfm-parity wired into pr.yaml Stage 2 + build-pr.ps1 where the anchors exist,\nand .template-version stamped with this repo's placeholder values. Review\nbucket (customised here AND changed upstream) untouched; sidecars discarded.\n\nRelease build of the solution after the change: ok\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* chore: keep this repo's own license-audit workflow (generates the packed THIRD-PARTY-NOTICES.md); drop the template's config\n\nThe sweep took the template's nuget-license workflow because the allowlist was a\nsubset, but AuditTrail's workflow is a different tool (dotnet-project-licenses)\nthat also generates THIRD-PARTY-NOTICES.md, which every src package includes.\nRestored the original workflow and .github/license/; removed the unconsumed\n.github/license-audit/*. Template follow-up: notices generation.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* chore: review follow-ups (round 4)\n\n- `scripts/Setup-BranchRuleset.ps1` updated to the template version (the old copy lacked `-RequireLinearHistory`, which `Fix-BranchRuleset.ps1` now passes); repository placeholder filled\n- `.github/workflows/sbom.yaml`: updated to the template version from repo-template#572 (exact net10.0 match / workload restore)\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-17T20:53:06-04:00",
          "tree_id": "ee65819005040b0b858d2bf84d19909d6daba449",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/def5bca69c42fbb03b15caf5884cf1ca0a7cbadf"
        },
        "date": 1789693324522,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 4740367.666666667,
            "unit": "ns",
            "range": "± 21385.45571956168"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 29141268.666666668,
            "unit": "ns",
            "range": "± 2447280.3670708295"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6157758.666666667,
            "unit": "ns",
            "range": "± 110791.19120820632"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 38817859.5,
            "unit": "ns",
            "range": "± 213625.39181239667"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 10239201.666666666,
            "unit": "ns",
            "range": "± 6685163.642980352"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 39079953.5,
            "unit": "ns",
            "range": "± 1045171.2693625863"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 24047899,
            "unit": "ns",
            "range": "± 1012443.453206647"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 452069222,
            "unit": "ns",
            "range": "± 552591021.374873"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6210002.5,
            "unit": "ns",
            "range": "± 233064.1237020404"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 39559388.333333336,
            "unit": "ns",
            "range": "± 4734329.524683758"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5259cfa2882d2a0af4368c264cbe4509110f4ba6",
          "message": "ci(guard): configuration-only PRs pass the protected-file guard; mixed PRs fail and cannot be bypassed (#341)\n\nTemplate change repo-template#582: a PR whose only changes are protected files\n(workflows, Directory.Build.props, .editorconfig, ...) passes the guard with a\nwarning banner and merges on review with the ruleset active; a PR that mixes\nprotected files with anything else fails and must be split. The diff is now\ntaken against the merge base with main, so a PR that is merely behind main is\nnot blamed for files main changed since it branched. Ends the\ndisable-ruleset / merge / re-enable routine.\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-19T09:15:23-04:00",
          "tree_id": "86c36e908103869e23f769e219ce60b1603c88a7",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/5259cfa2882d2a0af4368c264cbe4509110f4ba6"
        },
        "date": 1789824273429,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6682954,
            "unit": "ns",
            "range": "± 82240.85886589464"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 49823735.5,
            "unit": "ns",
            "range": "± 13146095.197309503"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6493584.666666667,
            "unit": "ns",
            "range": "± 133474.0818336404"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 38857890.833333336,
            "unit": "ns",
            "range": "± 869790.4370653504"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11577995,
            "unit": "ns",
            "range": "± 6795235.653126313"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 56043997.333333336,
            "unit": "ns",
            "range": "± 8584916.814714417"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 163994001.16666666,
            "unit": "ns",
            "range": "± 188427406.4185728"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 561719759.3333334,
            "unit": "ns",
            "range": "± 473611993.5180991"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6757167.166666667,
            "unit": "ns",
            "range": "± 313744.89768812706"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 43159934.666666664,
            "unit": "ns",
            "range": "± 3897416.856171577"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3119c13cc468b35bdf5a576b9162cda335d5512f",
          "message": "ci(guard): find the merge base on a shallow checkout and fail closed when it cannot (#342)\n\nrepo-template#584: the detect job's checkout is depth 1, so the guard's\nthree-dot diff had no merge base, failed silently and reported \"no protected\nconfiguration files changed\" for every PR. Deepen the PR head until a merge\nbase exists, diff against it explicitly, and error out if none can be found.\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-19T13:46:48-04:00",
          "tree_id": "0c0b1b53d52504339dc4e826fc9aed3de5b6f0d2",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/3119c13cc468b35bdf5a576b9162cda335d5512f"
        },
        "date": 1789840566102,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6912897.833333333,
            "unit": "ns",
            "range": "± 35170.08469329202"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 56775813.5,
            "unit": "ns",
            "range": "± 2245930.8216187335"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 7385236.666666667,
            "unit": "ns",
            "range": "± 184684.74514786905"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 42870173.166666664,
            "unit": "ns",
            "range": "± 1054009.2027322785"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12178173,
            "unit": "ns",
            "range": "± 7070133.966159976"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 56051848.833333336,
            "unit": "ns",
            "range": "± 4407257.715394499"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 87036063.83333333,
            "unit": "ns",
            "range": "± 72287315.7245898"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 260270259.16666666,
            "unit": "ns",
            "range": "± 146141387.4298534"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 7755064.666666667,
            "unit": "ns",
            "range": "± 134861.73653165426"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 42636025.5,
            "unit": "ns",
            "range": "± 4507471.5414344"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "acaafb63efe4655b0e560f032b44b00056ebe218",
          "message": "chore(deps): bump the github-actions group with 4 updates (#348)\n\nBumps the github-actions group with 4 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [benchmark-action/github-action-benchmark](https://github.com/benchmark-action/github-action-benchmark), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.37.9 to 4.38.0\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/v4.37.9...b96794f015dfd88f77b49b1c93e0fa7110f94c63)\n\nUpdates `benchmark-action/github-action-benchmark` from 1.22.1 to 1.22.2\n- [Release notes](https://github.com/benchmark-action/github-action-benchmark/releases)\n- [Changelog](https://github.com/benchmark-action/github-action-benchmark/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/benchmark-action/github-action-benchmark/compare/52576c92bccf6ac60c8223ec7eb2565637cae9ba...4322e5726e6334590d251fc4f92bec0efafc45dc)\n\nUpdates `github/codeql-action/init` from 4.37.9 to 4.38.0\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/cdf488f595d80d6e07e03d4674febd5ab45fa938...b96794f015dfd88f77b49b1c93e0fa7110f94c63)\n\nUpdates `github/codeql-action/analyze` from 4.37.9 to 4.38.0\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/cdf488f595d80d6e07e03d4674febd5ab45fa938...b96794f015dfd88f77b49b1c93e0fa7110f94c63)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.38.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: benchmark-action/github-action-benchmark\n  dependency-version: 1.22.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.38.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.38.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-22T12:50:44-04:00",
          "tree_id": "4507567bdac7722a78ee35eee2cd1aedef806008",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/acaafb63efe4655b0e560f032b44b00056ebe218"
        },
        "date": 1790096400496,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 4827906.666666667,
            "unit": "ns",
            "range": "± 18636.905599732305"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 29280674.666666668,
            "unit": "ns",
            "range": "± 2705305.329426853"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6830973.666666667,
            "unit": "ns",
            "range": "± 145744.231132259"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 39595548.666666664,
            "unit": "ns",
            "range": "± 701378.090184127"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 10770049.833333334,
            "unit": "ns",
            "range": "± 7244937.015774142"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 40689829.5,
            "unit": "ns",
            "range": "± 583170.0830709683"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 24279986.333333332,
            "unit": "ns",
            "range": "± 877807.7166853418"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 422830995.8333333,
            "unit": "ns",
            "range": "± 493305179.5148324"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6531288.5,
            "unit": "ns",
            "range": "± 216836.1002208811"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 43240942.666666664,
            "unit": "ns",
            "range": "± 4363418.903129212"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c82bcc17b0a9456708c00cd78e9336683c26c7fc",
          "message": "Bump the dotnet-dependencies group with 14 updates (#349)\n\nBumps Meziantou.Analyzer from 3.0.228 to 3.0.259\nBumps Microsoft.AspNetCore.Identity.EntityFrameworkCore from 10.0.11 to 10.0.12\nBumps Microsoft.Bcl.TimeProvider from 10.0.11 to 10.0.12\nBumps Microsoft.Data.SqlClient from 7.0.2 to 7.0.3\nBumps Microsoft.EntityFrameworkCore.Design from 10.0.11 to 10.0.12\nBumps Microsoft.EntityFrameworkCore.SqlServer from 9.0.19 to 9.0.20\nBumps Microsoft.EntityFrameworkCore.Tasks from 10.0.11 to 10.0.12\nBumps Microsoft.Extensions.DependencyInjection.Abstractions from 10.0.11 to 10.0.12\nBumps Microsoft.Extensions.Hosting from 10.0.11 to 10.0.12\nBumps Microsoft.Extensions.Logging.Abstractions from 10.0.11 to 10.0.12\nBumps Microsoft.SourceLink.GitHub from 10.0.400 to 10.0.401\nBumps SonarAnalyzer.CSharp from 10.33.0.1635 to 10.34.0.3385\nBumps System.Configuration.ConfigurationManager from 10.0.11 to 10.0.12\nBumps System.Security.Cryptography.Xml from 10.0.11 to 10.0.12\n\n---\nupdated-dependencies:\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.259\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.AspNetCore.Identity.EntityFrameworkCore\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Bcl.TimeProvider\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Data.SqlClient\n  dependency-version: 7.0.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.EntityFrameworkCore.Design\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.EntityFrameworkCore.SqlServer\n  dependency-version: 9.0.20\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.EntityFrameworkCore.Tasks\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection.Abstractions\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Hosting\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 10.0.401\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.34.0.3385\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Configuration.ConfigurationManager\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Xml\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-09-22T13:17:49-04:00",
          "tree_id": "e8c43eb41e38b34e4be108da981d703b70288a88",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/c82bcc17b0a9456708c00cd78e9336683c26c7fc"
        },
        "date": 1790098093087,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3399011.6666666665,
            "unit": "ns",
            "range": "± 44159.52407276751"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 19839964.833333332,
            "unit": "ns",
            "range": "± 935789.9335515067"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6060776.166666667,
            "unit": "ns",
            "range": "± 191941.69157411667"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 37611811.333333336,
            "unit": "ns",
            "range": "± 870922.0251413631"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 9153362.166666666,
            "unit": "ns",
            "range": "± 6630696.325886922"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 33033230.666666668,
            "unit": "ns",
            "range": "± 278626.9374671684"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 22008916.333333332,
            "unit": "ns",
            "range": "± 1726713.4938168905"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 270650143.3333333,
            "unit": "ns",
            "range": "± 290405642.2372723"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6929567,
            "unit": "ns",
            "range": "± 116941.47949722545"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 42655607.333333336,
            "unit": "ns",
            "range": "± 3913994.421979844"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c0b4bbeb8d1ae7b33815b65f47c53a1b2db49b0c",
          "message": "security(ci): silence zizmor self-repository on the docfx call, with the reason (#352)\n\nzizmor flags `uses: ./.github/workflows/docfx.yaml` and asks for GitHub's\ndedicated `$/` self-repository syntax. We cannot switch yet: actionlint is a\nrequired check here and rejects `$/` until rhysd/actionlint#732 ships. The\nalert has therefore been sitting open with nothing to do about it.\n\nrepo-template resolved this by keeping `./` and carrying a rule-specific inline\nignore plus the reason and the exit condition. This takes the same four lines,\nso the alert closes and the next reader learns why the preferred syntax is not\nin use and when to switch.\n\nNo behaviour change: the workflow call is byte-identical apart from the comment.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-23T10:47:56-04:00",
          "tree_id": "c98ddde8b1c5f41f6af4b1310d4992e481e7d859",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/c0b4bbeb8d1ae7b33815b65f47c53a1b2db49b0c"
        },
        "date": 1790175480708,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6898852.5,
            "unit": "ns",
            "range": "± 34678.66093147197"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 50219939.166666664,
            "unit": "ns",
            "range": "± 2336806.585220594"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 7068679.333333333,
            "unit": "ns",
            "range": "± 258199.73540717142"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 40808990.666666664,
            "unit": "ns",
            "range": "± 1132465.3424354023"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12377711.666666666,
            "unit": "ns",
            "range": "± 7070867.319894522"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 53228793.666666664,
            "unit": "ns",
            "range": "± 3821199.0997073594"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 52854152.333333336,
            "unit": "ns",
            "range": "± 6841248.826536156"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 540111997.8333334,
            "unit": "ns",
            "range": "± 550808483.0232967"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6448842.333333333,
            "unit": "ns",
            "range": "± 166990.11245380167"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 43092998.666666664,
            "unit": "ns",
            "range": "± 5868719.088942776"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a3bbe78a1cb788e154b474652db065170b627466",
          "message": "fix(cli): unsubscribe the Ctrl+C handler before the token source is disposed (#355)\n\n* fix(cli): unsubscribe the Ctrl+C handler before the token source is disposed\n\nClears the repository's three open InspectCode warnings. Each was checked\nagainst the code rather than taken on the analyzer's word; all three were real.\n\nAccessToDisposedClosure, Cli/Program.cs:37 — the genuine bug. Console.CancelKeyPress\nis a STATIC event, so the handler added in Main outlives the method. `cancellation`\nis a `using` local, so once Main returns the CancellationTokenSource is disposed\nwhile the handler is still subscribed; a Ctrl+C arriving in that window calls\nCancel() on a disposed source and throws during shutdown. The handler is now held\nin a variable and removed in the existing finally block.\n\nRedundantCast, EntityFrameworkCore/Internal/AuditCapture.cs:91 — correct, and this\nis the finding class that most often is not, so it was verified: ReadKeyValues\nreturns IReadOnlyList<object?> and object?[] converts to it but not the reverse,\nso best-common-type resolution already produces IReadOnlyList<object?> and the\ncast changes nothing. Rather than just deleting it, the variable now states its\ntype and the conditional is target-typed - which is what the sibling\nResolvePostSaveKey already does, via its return type.\n\nInvalidXmlDocComment, Npgsql test support — <paramref name=\"connection\"/> on a\nCLASS summary, where there is no such parameter; `connection` belongs to\nBeginBinaryImport. Now <c>connection</c>. Documentation only.\n\nTEST-CODE CHANGE: one XML doc comment in\ntests/.../TestSupport/FakeNpgsqlBinaryImporterFactory.cs. No behaviour, no\nassertions, no coverage effect.\n\nVerified locally: EntityFrameworkCore builds clean on net6.0, net8.0 and net10.0\n(0 Error(s)); tests pass 286/307/309 across those three TFMs, Npgsql unit 23/23,\nCli unit 30/30.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* chore: re-fire CI so the perf-impact-acknowledged label is visible to the gate\n\nEmpty on purpose. pr-benchmarks.yaml reads the override label from the event\npayload:\n\n  LABELS: ${{ join(github.event.pull_request.labels.*.name, ',') }}\n\nand its trigger has no `labeled` type, so adding the label neither starts a run\nnor reaches a re-run - a re-run replays the original payload, which predates the\nlabel. A fresh `synchronize` event is the only way to make the documented\noverride take effect.\n\nThe three benchmarks over threshold are all _without_audit control paths, which\nthis PR cannot touch: it changes a CLI event-handler unsubscribe, a redundant\ncast whose removal emits identical IL, and an XML doc comment. Every audited path\nis flat or faster in the same run and allocations are unchanged. Reasoning in full\non the PR.\n\nWorth fixing separately: adding `labeled` to that workflow's trigger types would\nmake the override work as documented, without an empty commit.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* fix(cli): close the shutdown race the unsubscribe alone left open\n\nReview finding on Program.cs:74, and it is right. Removing the handler stops\nFUTURE invocations; it does not wait for one already dispatched.\nConsole.CancelKeyPress runs handlers on their own thread, so a Ctrl+C that\narrived moments before Main returned can still be inside the lambda when the\n`using` disposes the CancellationTokenSource - reproducing the exact\nObjectDisposedException the previous commit claimed to prevent. A narrower\nwindow than the original bug, but the same bug, and the claim was wrong.\n\nMoved into ConsoleCancellationBridge. Disposal unsubscribes and then takes the\nsame lock the callback holds, so it cannot return until any in-flight callback\nhas left; the callback re-checks a shutdown flag under that lock and does\nnothing if it lost the race. The bridge is declared AFTER `cancellation` in\nMain, so `using` disposes it FIRST - unsubscribe and drain, then dispose the\nsource.\n\nExtracting it was not only for tidiness: the inline lock pushed Main to 70 lines\nand MA0051 (max 60) failed the Release build locally. Caught before pushing.\n\nVerified: build 0 Error(s), Cli unit tests 30/30, and `audittrail --help` runs\nand exits 0.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* fix(cli): use System.Threading.Lock for the shutdown gate\n\nThe bridge added in 4bde2c3 guarded itself with a plain `object`, which tripped\nMA0158 (\"Use System.Threading.Lock\") - a NEW InspectCode alert introduced by the\nvery PR that clears three of them.\n\nSystem.Threading.Lock exists on net9.0+ and this project targets net10.0 only,\nso there is no multi-TFM conditional to worry about. C# 13 recognises it in a\n`lock` statement, so the statement bodies are unchanged; it takes the dedicated\nlock path rather than Monitor.\n\nVerified: build 0 Error(s), Cli unit tests 30/30.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-23T20:03:57-04:00",
          "tree_id": "e7b2ffd330decff928254b446c8c03a18cb81695",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/a3bbe78a1cb788e154b474652db065170b627466"
        },
        "date": 1790208780102,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6760569.833333333,
            "unit": "ns",
            "range": "± 4119.6740566862"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 50944611.5,
            "unit": "ns",
            "range": "± 2676661.876330479"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6951615.333333333,
            "unit": "ns",
            "range": "± 55383.127036429905"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 45101066,
            "unit": "ns",
            "range": "± 4301453.010269785"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11990730.666666666,
            "unit": "ns",
            "range": "± 6875987.851055027"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 52242348.333333336,
            "unit": "ns",
            "range": "± 1365276.8036062627"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 26983184.666666668,
            "unit": "ns",
            "range": "± 1221856.5648488915"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 449799735.3333333,
            "unit": "ns",
            "range": "± 529800437.80782515"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6527010,
            "unit": "ns",
            "range": "± 37244.35496823646"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 46421435.833333336,
            "unit": "ns",
            "range": "± 2636890.0876263944"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f98d1ee6611ba33f10e8c43fb1dc449cccd292f4",
          "message": "ci: re-run the gates on push to main so main's InspectCode alerts refresh (#358)\n\n* ci: re-run the gates on push to main so main's InspectCode alerts refresh\n\n#351 swapped this workflow from pull_request_target to pull_request. That fixed\neight critical DangerousWorkflow alerts, but it silently broke something I did\nnot port at the time: under pull_request_target the InspectCode SARIF was\nattributed to refs/heads/main, and under pull_request it is attributed to\nrefs/pull/N/merge. Main is therefore never re-scanned, and an alert stays open\nafter the code that caused it is fixed - which is exactly what #355 would have\nleft behind for alerts #528/#531/#536 and issues #333/#334/#335.\n\nrepo-template's pr.yaml has carried the push trigger and this rationale all\nalong. Porting it is four changes, not one, because this workflow still has the\nPR-shaped pieces the template moved out:\n\n- push: branches [main] added.\n- The protected-file classifier is gated to pull_request. It diffs the PR\n  against its merge base; on a push there is no PR and it would fail closed.\n- changelog-check is gated to pull_request. It reads\n  github.event.pull_request.base.sha, which a push does not have.\n- inspectcode-upload-sarif now allows push. Its fork/Dependabot guard, added in\n  #351, tests github.event.pull_request.head.repo.full_name - empty on a push,\n  so without this the one job the trigger exists for would skip and the change\n  would accomplish nothing.\n\nChecked every remaining github.event.pull_request reference for push behaviour:\nthe concurrency group falls back to github.ref, and the six \"fetch trusted\nconfiguration from main\" steps are no-ops when the run is already on main.\n\nCost, stated plainly: one full matrix run per merge to main.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* ci: gate the trusted-config restoration to pull_request\n\nReview finding on this PR, and it corrects something I asserted. When I added the\npush trigger I checked every github.event.pull_request reference and called the\nsix \"fetch trusted configuration from main\" steps harmless on push - \"no-ops when\nthe run is already on main\". That is only true if main does not move.\n\nIt does. Those steps run `git fetch origin main:main-branch` and overwrite the\nchecked-out files from the MOVING main ref, not from the pushed SHA. If another\ncommit lands while the run is executing - routine here, several PRs often merge\nin a row - the run for SHA A is built and scanned with SHA B's configuration, so\nit no longer validates the merged result the trigger exists to validate.\n\nThe gitleaks job had the same problem and no guard at all: it fetched\n.gitleaks.toml from main unconditionally, so a push run could be scanned with a\nlater commit's allowlist.\n\nAll seven are now pull_request only. This does not weaken anything: on a push the\nchecked-out files ARE the trusted configuration, because the run is on main at\nthe pushed commit. Restoring them was never doing useful work there.\n\nRe-audited every remaining github.event.pull_request reference: PR_NUMBER sits\ninside the step gated above it, BASE_SHA/PR_LABELS inside changelog-check's\njob-level gate, and the SARIF upload's reference is the || branch after\ngithub.event_name == 'push' short-circuits.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-23T20:45:40-04:00",
          "tree_id": "db08246bb2e711bf616cac9ac2a050498e801ef9",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/f98d1ee6611ba33f10e8c43fb1dc449cccd292f4"
        },
        "date": 1790211688240,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 4886286.666666667,
            "unit": "ns",
            "range": "± 28138.686826739682"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 28740946.666666668,
            "unit": "ns",
            "range": "± 2440282.8586334684"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6311180.166666667,
            "unit": "ns",
            "range": "± 276038.3657108796"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 49317428.666666664,
            "unit": "ns",
            "range": "± 12656820.554457478"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 10218553,
            "unit": "ns",
            "range": "± 6940939.454600292"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 40257021.333333336,
            "unit": "ns",
            "range": "± 800723.00950849"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 21491064.666666668,
            "unit": "ns",
            "range": "± 1121765.0324744186"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 125246766.33333333,
            "unit": "ns",
            "range": "± 15092932.859293595"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6752833,
            "unit": "ns",
            "range": "± 107281.4540729198"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 36879214.333333336,
            "unit": "ns",
            "range": "± 4531192.7060989505"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6a2838fddc4442e9a936159b9c98758eeba316da",
          "message": "fix(ci): keep the benchmark-regression label description under GitHub's limit (#357)\n\nSurfaced by the run behind #354:\n\n  HTTP 422: Validation Failed (.../labels)\n  description is too long (maximum is 100 characters)\n\nThe description is 104 characters. `|| true` keeps that from failing the step,\nso the consequence is quiet rather than loud: the label is never created or\nupdated from this workflow, and every run logs a 422 that reads like a real\nfailure while triaging something else - which is exactly what it cost while\ntriaging #354.\n\nShortened to 82 characters. The comment above the call already explains why\nlabel creation matters here (the first real run of this handler failed outright\nbecause `gh issue create --label` hard-fails on a missing label), so the fix\nbelongs with it.\n\nChecked the other three label-creating workflows in this repository -\ncoyote.yaml (53), fuzz.yaml (54) and shadow.yaml (73) are all within the limit.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-23T21:30:57-04:00",
          "tree_id": "622c33b204ff2aaa5c2157fc16df67d295780e7e",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/6a2838fddc4442e9a936159b9c98758eeba316da"
        },
        "date": 1790214010379,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 4793798,
            "unit": "ns",
            "range": "± 71315.88913418945"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 29140780,
            "unit": "ns",
            "range": "± 2701046.747545292"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6117592.5,
            "unit": "ns",
            "range": "± 187691.68470659535"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 38944242.5,
            "unit": "ns",
            "range": "± 900777.1774934132"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 10189886.333333334,
            "unit": "ns",
            "range": "± 6751319.495386982"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 40025322.166666664,
            "unit": "ns",
            "range": "± 284873.70281641185"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 23162559.666666668,
            "unit": "ns",
            "range": "± 1229897.3267798957"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 211781448,
            "unit": "ns",
            "range": "± 57572560.84714833"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6212646,
            "unit": "ns",
            "range": "± 141090.6507356175"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 38668538.5,
            "unit": "ns",
            "range": "± 4028332.1148198545"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "094696ac88e1d6f48b63d7dd8d415bbefced1dc9",
          "message": "fix(shadow): compare against 0.4.1, not a package three releases old (#356)\n\nTriaging #347 turned up why the shadow gate fired: BaselineVersion is still\n0.2.1, while 0.3.0, 0.4.0 and 0.4.1 have all shipped since.\nPackageValidationBaselineVersion was bumped to 0.4.1 after the release; this\nproperty was not.\n\nThe gate is therefore not measuring what it is for. It compares main against a\npackage three releases old, so every accumulated change since 0.2.1 reads as a\nregression - and, worse in the other direction, a regression introduced since\n0.4.1 is invisible inside that larger delta. Both failure modes are silent.\n\nBumped to 0.4.1 and the comment now says the property must be bumped after each\nrelease alongside PackageValidationBaselineVersion, so the next release does not\nrepeat it.\n\nVerified the baseline package restores and the sample builds against it\n(-p:UseBaselinePackage=true, 0 Error(s)).\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-23T22:19:23-04:00",
          "tree_id": "6a4da2281d87c90f0618cb80d2ba6bffe65ec168",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/094696ac88e1d6f48b63d7dd8d415bbefced1dc9"
        },
        "date": 1790216895066,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3685229.3333333335,
            "unit": "ns",
            "range": "± 44307.99585101241"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 22141755.166666668,
            "unit": "ns",
            "range": "± 2033373.2008995134"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 10665292.666666666,
            "unit": "ns",
            "range": "± 10066202.070955576"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 26238870.333333332,
            "unit": "ns",
            "range": "± 93505.44044243272"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7876903.5,
            "unit": "ns",
            "range": "± 5306063.292393241"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 30085501.666666668,
            "unit": "ns",
            "range": "± 596871.5736004969"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 35446639,
            "unit": "ns",
            "range": "± 31092826.00127137"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 93117091,
            "unit": "ns",
            "range": "± 6152145.429585763"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6461284.5,
            "unit": "ns",
            "range": "± 3096458.993941467"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 31748464,
            "unit": "ns",
            "range": "± 2834696.0987190497"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b9e798fc6af7a0429f1e15cedc345ce8e8f46eb3",
          "message": "ci(release): attach the SLSA provenance bundle to the GitHub Release (#359)\n\nAuditTrail has attested every release since #47 - attest-build-provenance binds\neach .nupkg by SHA-256 to this repository, commit and workflow run, signed\nkeylessly through the job's OIDC identity. That lands in GitHub's attestation\nstore, which is what `gh attestation verify` reads, exactly as SECURITY.md\ndocuments.\n\nTooling that audits the RELEASE PAGE never queries that store. OpenSSF\nScorecard's Signed-Releases check looks for an asset whose name ends in\n.intoto.jsonl, finds .nupkg and .bom.json, and scores 0 - a false negative on a\nrepository that has been doing this correctly for months. Anyone reading the\nrelease page without the gh CLI is in the same position.\n\nThe bundle the action writes IS that document. It is now copied to\nAuditTrail-<tag>.intoto.jsonl and attached alongside the packages.\n\nTo be exact about what this buys: NOTHING cryptographic. The attestation was\nalready real and already verifiable. This only makes the same evidence visible\nwhere tools and people look for it.\n\nUnlike repo-template, attesting and attaching already happen in the same job\nhere (update-release-artifacts holds contents/id-token/attestations write), so\nno artifact round-trip is needed. Staging fails loudly if the action reports no\nbundle, rather than letting the upload quietly omit it.\n\nSame change at source in repo-template#647.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-24T10:41:35-04:00",
          "tree_id": "aea83e2cd8afd8ca30690dea3ce1bcca4d0659a9",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b9e798fc6af7a0429f1e15cedc345ce8e8f46eb3"
        },
        "date": 1790261461598,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 7021746.333333333,
            "unit": "ns",
            "range": "± 113889.18388650141"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 51846461.833333336,
            "unit": "ns",
            "range": "± 2636887.5173886986"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 7043967,
            "unit": "ns",
            "range": "± 262306.2498473874"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 43599082.166666664,
            "unit": "ns",
            "range": "± 1364042.0680995632"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12035994,
            "unit": "ns",
            "range": "± 6788721.640034521"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 51177149.666666664,
            "unit": "ns",
            "range": "± 2809659.718655683"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 26309522,
            "unit": "ns",
            "range": "± 1169598.8795817993"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 145636483.33333334,
            "unit": "ns",
            "range": "± 33445631.914907455"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6603751.166666667,
            "unit": "ns",
            "range": "± 161922.67252405803"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 51557481.666666664,
            "unit": "ns",
            "range": "± 10742607.345699942"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f0d326e87d84895b2dc807431c7d6672ca067615",
          "message": "ci(benchmarks): let the perf-impact-acknowledged label re-trigger the gate (#361)\n\n* ci(benchmarks): let the perf-impact-acknowledged label re-trigger the gate\n\nThe workflow documents an override - \"Add the 'perf-impact-acknowledged' label to\noverride\" - that could not work. The gate reads the label from the event payload:\n\n  LABELS: ${{ join(github.event.pull_request.labels.*.name, ',') }}\n\nand the trigger had no `labeled` type, so adding the label started nothing, and a\nre-run replays the ORIGINAL payload, which predates the label. On #355 the only\nway through was an empty commit, which re-runs every workflow on the PR rather\nthan this one.\n\n`labeled` added to the trigger types (with the three defaults spelled out, since\nnaming any type replaces them all). The job then ignores label events other than\nthe override, so an unrelated label does not pay for a full base-and-head\nBenchmarkDotNet run.\n\nKnown trade-off: on an unrelated label the job is skipped, and that skipped check\nrun becomes the latest for \"Benchmark delta vs base\" - visually superseding an\nearlier failure. It is not a required check so nothing is unblocked by it, but\nthe alternative is re-running the whole suite on every label. Raised on the PR so\nthe choice is visible rather than buried here.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* ci(benchmarks): re-evaluate when the override label is removed too\n\nReview finding, and it is the symmetric half of what this PR set out to fix.\nAdding the label now re-runs the gate; removing it did not. So an acknowledged\nrun stayed green after the acknowledgement was withdrawn - the check and its\ncomment kept asserting an override that no longer existed, which is worse than\nthe original bug because it reads as a pass rather than as something stuck.\n\n`unlabeled` added to the trigger types, and the job guard now covers both label\nactions while still ignoring every other label, so an unrelated add or remove\ndoes not pay for a full base-and-head BenchmarkDotNet run. `github.event.label`\nis populated for both actions, so the same condition works for each.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-24T14:28:15-04:00",
          "tree_id": "9a90e29341169940736d80e742b1e1f66efc6e72",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/f0d326e87d84895b2dc807431c7d6672ca067615"
        },
        "date": 1790275356210,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 2481352.6666666665,
            "unit": "ns",
            "range": "± 13457.235241063943"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 14564455.666666666,
            "unit": "ns",
            "range": "± 661651.7026822596"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 8645730,
            "unit": "ns",
            "range": "± 3873222.948729004"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 84612210.33333333,
            "unit": "ns",
            "range": "± 89269312.36657523"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7813777,
            "unit": "ns",
            "range": "± 5479640.353599221"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 26271084.333333332,
            "unit": "ns",
            "range": "± 342422.3697720891"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 18774573.666666668,
            "unit": "ns",
            "range": "± 1483522.6145746256"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 90685023.5,
            "unit": "ns",
            "range": "± 15558773.148739813"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 81611956.66666667,
            "unit": "ns",
            "range": "± 41516072.398956195"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 302141322,
            "unit": "ns",
            "range": "± 228961955.80742916"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a266291ac5939eb729d8f39d1dde6ff26743429f",
          "message": "ci: retire the inline guard and the trusted-config restoration (#362)\n\n* ci: retire the inline guard and the trusted-config restoration\n\nFinishes the migration #351 started. That PR moved pr.yaml to `pull_request` and\nadded protected-files.yaml; this removes what the old pull_request_target model\nneeded and the new one does not. repo-template completed the same migration and\ncarries none of these steps.\n\nRemoved, 429 lines across eight jobs:\n\n- \"Detect protected configuration file changes\" (61 run-lines) inside the\n  REQUIRED \"Detect .NET Projects\" job. Protected Files Guard now does this\n  properly - from main, with no checkout, reading the PR's file list through the\n  API - and is a required check as of today. The inline copy ran from the PR's\n  OWN pr.yaml under `pull_request`, so it looked like a gate and was not one. A\n  required check that cannot be trusted is worse than no check there.\n- Seven \"Fetch trusted configuration files from main branch\" steps, plus the\n  gitleaks and changelog-script equivalents. Under `pull_request` the PR's own\n  copies are what run and what reviewers see; restoring main's versions over them\n  made CI validate something other than the merged result. They were also the\n  source of the race found on #358 (the fetch takes the MOVING main ref) and of\n  the .editorconfig-collapse bug recorded in the fleet notes.\n\nWhat replaces them: a PR cannot weaken a gate and pass it in the same change,\nbecause Protected Files Guard fails any PR mixing a protected file with anything\nelse, and nothing bypasses it. A configuration-only PR runs CI with the new\nconfiguration and is reviewed on its own - the documented, intended behaviour.\n\nKept deliberately: the TFM-parity step's own fetch of scripts/tfm-parity.ps1 from\nmain. Different purpose (the script may not be on the branch yet) and it skips\ngracefully; not part of this pattern.\n\ndetect-projects keeps its has-projects output and every required job name still\nexists.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* docs(ci): the changelog check runs the PR's own script now, so say that\n\nReview finding. Removing \"Fetch trusted changelog script from main\" left the\ncomment above changelog-check still claiming the script \"is taken from main so a\nPR cannot weaken its own check\". That is now false, and falsely reassuring - it\ndescribes an integrity mechanism this workflow no longer has.\n\nThe comment now says what is true: the script, the fragments and the diff all\ncome from the PR head, and integrity comes from the guard instead -\nscripts/changelog.ps1 is a protected file, so protected-files.yaml fails any PR\nchanging it alongside anything else, and a change to it can only land as a\nconfiguration-only PR reviewed on its own.\n\nChecked the other comments the removal could have stranded. The tfm-parity one at\nline 440 makes the same claim and is still TRUE - that step's own fetch of\nscripts/tfm-parity.ps1 from main was deliberately kept - so it is left alone.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-24T20:09:18-04:00",
          "tree_id": "b18f1596e31fc0944f1c0264c893c15255cb366d",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/a266291ac5939eb729d8f39d1dde6ff26743429f"
        },
        "date": 1790295539681,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 7017833.333333333,
            "unit": "ns",
            "range": "± 116980.52616710754"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 48000857,
            "unit": "ns",
            "range": "± 5723768.0177064305"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 7701802.5,
            "unit": "ns",
            "range": "± 684105.9094343507"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 41720622.666666664,
            "unit": "ns",
            "range": "± 471963.5607992775"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12877320,
            "unit": "ns",
            "range": "± 7815435.863052744"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 51482139.333333336,
            "unit": "ns",
            "range": "± 396408.04975344957"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 52823286.333333336,
            "unit": "ns",
            "range": "± 4731696.425858947"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 134045153.33333333,
            "unit": "ns",
            "range": "± 16638942.380016414"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 7407394.5,
            "unit": "ns",
            "range": "± 1111731.4910049099"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 44594288.666666664,
            "unit": "ns",
            "range": "± 2818722.812016878"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee20d5b6fb699b3c02a328c48c6c32373d8d0cf2",
          "message": "ci: run the schema integration tests in the integration workflow (#366)\n\nWolfgang.AuditTrail.EntityFrameworkCore.Schema.Tests.Integration has\nnever run in CI. integration.yaml names two projects explicitly and this\nis not one of them, and pr.yaml's sweep over ./tests reaches it but\nleaves IsTestProject false without RunIntegrationTests, so it discovers\nno test framework and runs nothing. The whole suite covering\nAuditSchemaMigrator against real SQL Server and PostgreSQL containers has\nonly ever been run by hand.\n\nAdd it to the restore, build and test steps alongside the other two. Both\nSDKs were already installed, so the project's net8.0 and net10.0 slots\nboth run without further setup.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-25T10:48:44-04:00",
          "tree_id": "a8f2d1f6e8af5e7c1e3f3327a1594367f8e88a05",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/ee20d5b6fb699b3c02a328c48c6c32373d8d0cf2"
        },
        "date": 1790348284307,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6844508.666666667,
            "unit": "ns",
            "range": "± 34264.124391750236"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 51588691.666666664,
            "unit": "ns",
            "range": "± 15889311.423367482"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6594932.333333333,
            "unit": "ns",
            "range": "± 117355.72786333581"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 50012078.333333336,
            "unit": "ns",
            "range": "± 12841830.920420278"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12261447.166666666,
            "unit": "ns",
            "range": "± 7295298.831412552"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 49331976.666666664,
            "unit": "ns",
            "range": "± 1011378.941100878"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 61068739,
            "unit": "ns",
            "range": "± 17235463.9172767"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 175877505,
            "unit": "ns",
            "range": "± 58813578.41473786"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6874997.666666667,
            "unit": "ns",
            "range": "± 915193.2694531431"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 41611504.666666664,
            "unit": "ns",
            "range": "± 3600825.784522813"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a2dfe45a13dd5347bd788b7d7fc37aa62fb601cd",
          "message": "Bump the dotnet-dependencies group with 4 updates (#382)\n\nBumps coverlet.collector from 10.0.1 to 10.1.0\nBumps Meziantou.Analyzer from 3.0.259 to 3.0.290\nBumps Microsoft.Data.SqlClient from 7.0.3 to 7.1.0\nBumps SonarAnalyzer.CSharp from 10.34.0.3385 to 10.35.0.4138\n\n---\nupdated-dependencies:\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.290\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Data.SqlClient\n  dependency-version: 7.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.35.0.4138\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-10T10:13:41-04:00",
          "tree_id": "6a6797d0695f0344e2a26b3b2e1edd95cbdbc84c",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/a2dfe45a13dd5347bd788b7d7fc37aa62fb601cd"
        },
        "date": 1791643796312,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 2854043.5,
            "unit": "ns",
            "range": "± 4556.282805094522"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 17636625.333333332,
            "unit": "ns",
            "range": "± 1062855.0185807722"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 5728156.666666667,
            "unit": "ns",
            "range": "± 176536.70365205457"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 32972526.166666668,
            "unit": "ns",
            "range": "± 508380.9596054256"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8349848.833333333,
            "unit": "ns",
            "range": "± 5797453.494417124"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 31632323.666666668,
            "unit": "ns",
            "range": "± 603219.7882839498"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 19399310,
            "unit": "ns",
            "range": "± 1203171.3537094374"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 103301607,
            "unit": "ns",
            "range": "± 30407030.603640385"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6828406.666666667,
            "unit": "ns",
            "range": "± 1450127.4437932458"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 39501786,
            "unit": "ns",
            "range": "± 4244489.303773659"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "467360754c3a24753bfd45bb7b7b976de3661ce7",
          "message": "chore(deps): bump urllib3 (#379)\n\nBumps the pip group with 1 update in the /.github/requirements directory: [urllib3](https://github.com/urllib3/urllib3).\n\n\nUpdates `urllib3` from 2.7.0 to 2.8.0\n- [Release notes](https://github.com/urllib3/urllib3/releases)\n- [Changelog](https://github.com/urllib3/urllib3/blob/main/CHANGES.rst)\n- [Commits](https://github.com/urllib3/urllib3/compare/2.7.0...2.8.0)\n\n---\nupdated-dependencies:\n- dependency-name: urllib3\n  dependency-version: 2.8.0\n  dependency-type: indirect\n  dependency-group: pip\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-10-10T16:31:30-04:00",
          "tree_id": "819a4c863ac479ac8bb1c28fd5f499ebe94110b6",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/467360754c3a24753bfd45bb7b7b976de3661ce7"
        },
        "date": 1791665311089,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6825613.666666667,
            "unit": "ns",
            "range": "± 27801.266056302782"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 52816890,
            "unit": "ns",
            "range": "± 18659785.08219677"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 7635270,
            "unit": "ns",
            "range": "± 1192970.9438913423"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 48020491.166666664,
            "unit": "ns",
            "range": "± 9477860.88128573"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11583136.666666666,
            "unit": "ns",
            "range": "± 6903919.527522633"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 50597965.166666664,
            "unit": "ns",
            "range": "± 1261538.33182521"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 27846484.833333332,
            "unit": "ns",
            "range": "± 1513866.9233325408"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 519976082.8333333,
            "unit": "ns",
            "range": "± 343918217.7933238"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 7144318.166666667,
            "unit": "ns",
            "range": "± 121395.02836744729"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 43101255,
            "unit": "ns",
            "range": "± 3215752.5296727982"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "816fdf6c0ec26adfa9b24a7f0fbce95cf6e8bf13",
          "message": "chore(deps): bump the github-actions group with 3 updates (#373)\n\nBumps the github-actions group with 3 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\nUpdates `github/codeql-action/init` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\nUpdates `github/codeql-action/analyze` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-10-10T19:18:02-04:00",
          "tree_id": "0e1218820ce7e61d58ad0610a8ffdc95230dc4cf",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/816fdf6c0ec26adfa9b24a7f0fbce95cf6e8bf13"
        },
        "date": 1791675017033,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6796356.666666667,
            "unit": "ns",
            "range": "± 32665.32695892287"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 40188299.333333336,
            "unit": "ns",
            "range": "± 2116556.050458937"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6658943.666666667,
            "unit": "ns",
            "range": "± 28031.945746475274"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 44541339.333333336,
            "unit": "ns",
            "range": "± 4582065.604307989"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12236635.666666666,
            "unit": "ns",
            "range": "± 7412559.292500826"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 53633430.333333336,
            "unit": "ns",
            "range": "± 8867325.276255311"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 46631515.5,
            "unit": "ns",
            "range": "± 3326722.540218676"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 496014994.3333333,
            "unit": "ns",
            "range": "± 638079371.391808"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6366112.333333333,
            "unit": "ns",
            "range": "± 55153.77195925346"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 41745849.333333336,
            "unit": "ns",
            "range": "± 3414444.2991001233"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5452c6e31904cd5b3a7a19f6cd6816bc11f6aaec",
          "message": "chore(dependabot): raise open-pull-requests-limit to 10 on every entry (#384)\n\nThese entries were still at 5 while the rest of the fleet uses 10.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-11T11:15:00-04:00",
          "tree_id": "f98979e4abb55c23b1cbc25f828599c80f4cb582",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/5452c6e31904cd5b3a7a19f6cd6816bc11f6aaec"
        },
        "date": 1791732238724,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6728219.666666667,
            "unit": "ns",
            "range": "± 38568.02069504389"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 40275004.833333336,
            "unit": "ns",
            "range": "± 2082941.7414899855"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6916150.666666667,
            "unit": "ns",
            "range": "± 206124.12584249652"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 41933730.333333336,
            "unit": "ns",
            "range": "± 1100690.3576107738"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12574832.166666666,
            "unit": "ns",
            "range": "± 6946929.455863672"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 61144235,
            "unit": "ns",
            "range": "± 19458507.99836429"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 28903231.333333332,
            "unit": "ns",
            "range": "± 1771327.314871064"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 124198663,
            "unit": "ns",
            "range": "± 5883887.306719682"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 7297095.833333333,
            "unit": "ns",
            "range": "± 100476.62066537337"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 42441924.666666664,
            "unit": "ns",
            "range": "± 3937728.4741300195"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "63f984360bbe071818018b099f792350dade9d33",
          "message": "Bump the dotnet-dependencies group with 3 updates (#386)\n\nBumps Meziantou.Analyzer from 3.0.290 to 3.0.294\nBumps Microsoft.Data.SqlClient from 7.1.0 to 7.1.1\nBumps Roslynator.Analyzers from 5.0.0 to 5.0.1\n\n---\nupdated-dependencies:\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.294\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Data.SqlClient\n  dependency-version: 7.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Roslynator.Analyzers\n  dependency-version: 5.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-11T12:14:41-04:00",
          "tree_id": "54c8f8b9e5b4ba1cd3cddbab026b825a4a022b89",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/63f984360bbe071818018b099f792350dade9d33"
        },
        "date": 1791735833878,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 7400124,
            "unit": "ns",
            "range": "± 61658.529588370824"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 49442745.333333336,
            "unit": "ns",
            "range": "± 12893525.870159192"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 9280649.333333334,
            "unit": "ns",
            "range": "± 895582.4910846199"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 43031226.666666664,
            "unit": "ns",
            "range": "± 1281078.8963418035"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11934770,
            "unit": "ns",
            "range": "± 7068322.489395981"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 51145512.833333336,
            "unit": "ns",
            "range": "± 774999.351146395"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 59482618.833333336,
            "unit": "ns",
            "range": "± 9848480.417817632"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 285774691.5,
            "unit": "ns",
            "range": "± 183104365.78493968"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 10948159.833333334,
            "unit": "ns",
            "range": "± 5267217.729911811"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 40510611.333333336,
            "unit": "ns",
            "range": "± 4159862.1063355375"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e391198cbe9cb6e1b9007e936e44fb53d6b8150e",
          "message": "chore(deps): bump the github-actions group with 3 updates (#385)\n\nBumps the github-actions group with 3 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.38.1 to 4.38.2\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/1c5b675653bb5c22dbe9b12b556ec555138e09fd...2892aa5e19bbd11bc0cff5427e3b750a04d9e3c2)\n\nUpdates `github/codeql-action/init` from 4.38.1 to 4.38.2\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/1c5b675653bb5c22dbe9b12b556ec555138e09fd...2892aa5e19bbd11bc0cff5427e3b750a04d9e3c2)\n\nUpdates `github/codeql-action/analyze` from 4.38.1 to 4.38.2\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/1c5b675653bb5c22dbe9b12b556ec555138e09fd...2892aa5e19bbd11bc0cff5427e3b750a04d9e3c2)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.38.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.38.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.38.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-10-11T13:23:38-04:00",
          "tree_id": "e77bd57413bb296fcc40c4f905587490955b04fc",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/e391198cbe9cb6e1b9007e936e44fb53d6b8150e"
        },
        "date": 1791739998940,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 7170623.833333333,
            "unit": "ns",
            "range": "± 99792.43719507674"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 50897435.166666664,
            "unit": "ns",
            "range": "± 2194546.7623922564"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 8833551.333333334,
            "unit": "ns",
            "range": "± 897151.9988888914"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 46332606,
            "unit": "ns",
            "range": "± 1319193.1887418916"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 13166191,
            "unit": "ns",
            "range": "± 6597685.987594969"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 51096136,
            "unit": "ns",
            "range": "± 748853.3464070251"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 279931770,
            "unit": "ns",
            "range": "± 222772910.2461009"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 302253518.6666667,
            "unit": "ns",
            "range": "± 178468837.84185478"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 8020834,
            "unit": "ns",
            "range": "± 225369.7054685922"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 45045481.166666664,
            "unit": "ns",
            "range": "± 5547858.405496785"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2c497754e04576415a8476ac6726c1ec0a69d4ce",
          "message": "ci(semgrep): install the hash-pinned tree with --no-deps (1/2 for PyJWT/urllib3 alerts) (#375)\n\n* ci(semgrep): install the hash-pinned tree with --no-deps\n\n* ci(semgrep): describe --no-deps without the follow-up override file\n\nThe comment pointed at semgrep-overrides.txt and an override that only arrive\nwith the 2/2 PR, so on its own this PR documented state main does not have.\nIt now says what --no-deps does and what it enables, with no file reference.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-11T19:59:36-04:00",
          "tree_id": "053f672a0f01ce7188cddfc2364e95cf8ecedc34",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/2c497754e04576415a8476ac6726c1ec0a69d4ce"
        },
        "date": 1791763699393,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3675794.3333333335,
            "unit": "ns",
            "range": "± 40181.12559813791"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 22259503.666666668,
            "unit": "ns",
            "range": "± 1871361.837595908"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4829380.666666667,
            "unit": "ns",
            "range": "± 187691.37448570546"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 35669785.166666664,
            "unit": "ns",
            "range": "± 9889512.186917024"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7913062,
            "unit": "ns",
            "range": "± 5446934.9614917375"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 30157632.666666668,
            "unit": "ns",
            "range": "± 631193.7124816227"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 17439280.5,
            "unit": "ns",
            "range": "± 508995.7909413397"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 297519487.6666667,
            "unit": "ns",
            "range": "± 370511875.0672801"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 4808273.333333333,
            "unit": "ns",
            "range": "± 65451.39674852885"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 31920797.833333332,
            "unit": "ns",
            "range": "± 3462737.8192661847"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "22d9d052a4cfa8e79bea0d8ba37008040729213c",
          "message": "deps(semgrep): semgrep 1.180.0 → PyJWT 2.15.1 + urllib3 2.8.0, no override (#376)\n\n* deps(semgrep): add semgrep-overrides.txt (PyJWT ~=2.15.0)\n\n* deps(semgrep): recompile semgrep.txt (PyJWT 2.15.1, urllib3 2.8.0)\n\n* deps(semgrep): recompile against semgrep 1.180.0 instead of overriding PyJWT\n\nsemgrep 1.179.0 and later declare pyjwt[crypto]>=2.15.0,<3, so the plain\ncompile of semgrep.in now resolves pyjwt 2.15.1 (and urllib3 2.8.0) without\nany override. semgrep-overrides.txt is removed, as its own comment asked once\na semgrep release allowed pyjwt 2.15. Regenerated with:\n  uv pip compile --universal --generate-hashes semgrep.in -o semgrep.txt\n  (--upgrade-package semgrep --upgrade-package pyjwt)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-11T21:22:34-04:00",
          "tree_id": "59abb588cf084a8aad1fd6b624ef3a27fbc7f517",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/22d9d052a4cfa8e79bea0d8ba37008040729213c"
        },
        "date": 1791768668057,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 5337352.5,
            "unit": "ns",
            "range": "± 21328.396939291993"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 31770850.5,
            "unit": "ns",
            "range": "± 1481157.1271391162"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 7332666,
            "unit": "ns",
            "range": "± 282283.2434399888"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 36313351.166666664,
            "unit": "ns",
            "range": "± 1173823.8478840569"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 10992423.833333334,
            "unit": "ns",
            "range": "± 6659942.640621038"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 43662557.833333336,
            "unit": "ns",
            "range": "± 841324.4429911289"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 28124185.5,
            "unit": "ns",
            "range": "± 748698.1976317293"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 123331267.16666667,
            "unit": "ns",
            "range": "± 25216168.76639313"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6787260.666666667,
            "unit": "ns",
            "range": "± 182933.33674410832"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 37972557.333333336,
            "unit": "ns",
            "range": "± 3633440.8502176465"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "502274912c9bcb3d153da42e39eaef0a0f5f5fd2",
          "message": "ci(semgrep): explain --no-deps without the removed PyJWT override (#387)\n\nThe install step's comment still described --no-deps as carrying an override\nof semgrep's PyJWT pin (and, in older copies, pointed at semgrep-overrides.txt).\nThe override is gone: semgrep 1.179.0+ declares pyjwt>=2.15.0, so the lock\nneeds none. The flag stays; the comment now gives the reason that still holds.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-11T22:34:27-04:00",
          "tree_id": "ab1c7e88d73aa68dd301691a514294a6f3076194",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/502274912c9bcb3d153da42e39eaef0a0f5f5fd2"
        },
        "date": 1791773106238,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6739109.833333333,
            "unit": "ns",
            "range": "± 77190.9429553321"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 48523387.833333336,
            "unit": "ns",
            "range": "± 11699657.124097798"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6609662.166666667,
            "unit": "ns",
            "range": "± 218542.0519129747"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 42168917,
            "unit": "ns",
            "range": "± 1095716.6318099767"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11626044.166666666,
            "unit": "ns",
            "range": "± 6911389.050208528"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 48794581.666666664,
            "unit": "ns",
            "range": "± 866234.4150501833"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 219069555.5,
            "unit": "ns",
            "range": "± 172946501.8586533"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 269110018.6666667,
            "unit": "ns",
            "range": "± 216297458.54398316"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6655806.166666667,
            "unit": "ns",
            "range": "± 29230.00140837036"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 42069472.333333336,
            "unit": "ns",
            "range": "± 3896564.133732349"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "776d921b4e55d07c3d798ed1620be16a32f37629",
          "message": "test: collect coverage from Concurrency and Fuzz and bring both to 100% (#378)\n\n* test: collect coverage from Concurrency and Fuzz and bring both to 100%\n\nThe Concurrency and Fuzz test projects had no coverlet.collector, so Stage 1\nran their tests but recorded no coverage row for either assembly. Add the\ncollector at the version the other test projects use (10.0.1) and remove\nthe lines a passing run could leave unexecuted:\n\n- Concurrency: the cleanup swallowed IOException from File.Delete because a\n  pooled SQLite handle could still hold the file, so which of the try/catch\n  lines ran depended on the OS (on Windows the delete always failed). The\n  connection string now sets Pooling=False (each simulated replica owns its\n  connection, as separate processes would), so disposal closes the handle\n  and the delete is unconditional.\n- Fuzz: three properties returned early on inputs the generator rarely or\n  never draws (null int[], equal GUIDs, null/equal byte arrays). Each is now\n  a single boolean expression, so its coverage no longer depends on the\n  random draw.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: drop [ExcludeFromCodeCoverage] from non-integration test code and cover it\n\nRemoves every [ExcludeFromCodeCoverage] from Tests.Unit, Npgsql.Tests.Unit,\nCli.Tests.Unit and Tests.Smoke, and brings each test assembly to 100% line\ncoverage under repo-template #702's coverlet.runsettings (only\nAutoGeneratedProgram excluded).\n\nNew tests only, plus mechanical reachability changes:\n- TestSupportTests (Unit, Npgsql.Unit) and StringConsoleTests pin the\n  test-double members no behavior test reaches.\n- NoDiagnosticMessage.Format replaces the never-invoked messageGenerator\n  lambdas and FormatNothing with one shared method group, pinned by a test.\n- The async failed-save test detaches with ChangeTracker.Clear() instead of\n  a foreach whose body never runs (nothing is tracked at that point).\n- DocExamples: LocateSourceDirectory takes its start directory and\n  AddReference is extracted, so new tests drive the not-found and\n  already-referenced paths. DocExamples goes from 98.6% to 100%.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: drop [ExcludeFromCodeCoverage] from the integration suites and cover them\n\nRemoves every [ExcludeFromCodeCoverage] from Tests.Integration,\nNpgsql.Tests.Integration and Schema.Tests.Integration (fixtures, entities,\ncontexts, Db2 helpers, and the class-level ones on the schema test\nclasses). Measured the way integration.yaml runs them\n(RunIntegrationTests=true, Docker): Npgsql.Tests.Integration and\nSchema.Tests.Integration reach 100%, Tests.Integration 99.6%. The one\nremaining line is Db2Fixture's Linux-only SetDllImportResolver call,\nwhich runs on integration.yaml's ubuntu runner but not on Windows.\n\n- DockerContainerStartup: TryStartAsync takes rethrow (IsRunningInCi() in\n  production) so new tests drive the available, skippable and CI-rethrow\n  outcomes.\n- Db2TableOnlyDatabaseCreator: the multi-pass drop moves into\n  DropWithRetriesAsync, driven by new tests with a fake tryDrop.\n  New Db2 tests cover Create/CreateAsync/Delete and the failed-drop catch.\n  Fixes a latent bug the retry test exposed: the pass limit was the\n  shrinking remaining count, so a single table left after pass 1 was never\n  retried and Delete threw. It is now the starting count.\n- MySqlFixture: the Docker-down early return becomes an if (Available)\n  block, same behavior.\n- Schema fixtures: removes ProviderName, which nothing reads.\n- Pin tests for Db2Fixture.ResolveNativeLibrary and the Npgsql\n  integration Customer.CustomerId.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: drop redundant type arguments in TestSupportTests\n\nInspectCode (code-scanning alerts 568, 569) flagged Execute<int, int> and\nExecuteAsync<int, int> as RedundantTypeArgumentsOfMethod; both infer.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-12T08:07:30-04:00",
          "tree_id": "a1336c87b13ce09ebe53a9434c082c21d036e852",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/776d921b4e55d07c3d798ed1620be16a32f37629"
        },
        "date": 1791807394892,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6839690.333333333,
            "unit": "ns",
            "range": "± 75936.08205809235"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 48370911,
            "unit": "ns",
            "range": "± 10307617.017496722"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6483421.833333333,
            "unit": "ns",
            "range": "± 131652.2783750184"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 42358429.666666664,
            "unit": "ns",
            "range": "± 206918.83626517266"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11996000.5,
            "unit": "ns",
            "range": "± 7285583.46930402"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 48187685.333333336,
            "unit": "ns",
            "range": "± 863130.9585470407"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 25290752,
            "unit": "ns",
            "range": "± 363024.30318230763"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 338782230.3333333,
            "unit": "ns",
            "range": "± 360272572.1041243"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6413476,
            "unit": "ns",
            "range": "± 105380.63001804458"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 43174681.333333336,
            "unit": "ns",
            "range": "± 2867713.520057806"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b3fd9b4ea119bc0e21c195835f1292c48fe8c273",
          "message": "fix(deps): pin the crypto packages to releases without the new DoS advisories (#392)\n\nFive .NET advisories published 2026-10-13 cover\nSystem.Security.Cryptography.Pkcs (<= 8.0.1, <= 9.0.20, <= 10.0.12) and\nSystem.Security.Cryptography.Xml (<= 10.0.12): CVE-2026-70162,\nCVE-2026-84008, CVE-2026-96958, CVE-2026-96959 and CVE-2026-96960. Both\npackages arrive transitively here, so every project whose closure reaches\nthem started failing restore on NU1902/NU1903 with warnings as errors --\nStage 1, Verify SourceLink and the Native AOT consumer job all broke\nwithout a single line of our own code changing.\n\nSeven projects needed an override. The pinned version follows the line the\nproject already resolved, so each one is the smallest patched bump rather\nthan a jump across majors:\n\n  Cli, Cli.Tests.Unit, Benchmarks (net10.0)  Pkcs 9.0.11 -> 9.0.21\n  Schema.Tests.Integration                   Pkcs 9.0.18 -> 9.0.21\n  Tests.Integration (net8.0 slot)            Pkcs  8.0.1 -> 8.0.2\n  Tests.Integration (net10.0 slot)           Pkcs  8.0.1 -> 10.0.13\n  AotSmoke, AotSmoke.Setup                   Pkcs/Xml 10.0.12 -> 10.0.13\n\nTests.Integration needs both slots: the net8.0 providers reach Pkcs through\nMicrosoft.Data.SqlClient, and the net10.0 slot reaches it independently\nthrough Oracle.EntityFrameworkCore and IBM.EntityFrameworkCore. The AotSmoke\npair already carried an Xml pin from an earlier advisory; this moves it onto\nthe patched release and adds the matching Pkcs override beside it.\n\nVerified with a forced solution-wide restore: zero NU1902/NU1903, zero\nNU1605 downgrades, and `dotnet build -c Release` reports 0 errors (the 6\nwarnings are the pre-existing out-of-support net6.0 notices).\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-15T10:49:27-04:00",
          "tree_id": "46651cfa9c4d38b59ac08651dedaab97799870a7",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b3fd9b4ea119bc0e21c195835f1292c48fe8c273"
        },
        "date": 1792076341445,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3593170.6666666665,
            "unit": "ns",
            "range": "± 89784.31293568679"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 22524049.5,
            "unit": "ns",
            "range": "± 1866009.5264590692"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4611493.166666667,
            "unit": "ns",
            "range": "± 122527.02139664268"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 29289441.5,
            "unit": "ns",
            "range": "± 3128646.754283871"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8007147.666666667,
            "unit": "ns",
            "range": "± 5491443.371937139"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 28790652,
            "unit": "ns",
            "range": "± 523234.8743375197"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 17175742.333333332,
            "unit": "ns",
            "range": "± 870450.2036626411"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 87192625,
            "unit": "ns",
            "range": "± 7750754.5822339775"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 4897932.833333333,
            "unit": "ns",
            "range": "± 69891.92543730164"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 103449238,
            "unit": "ns",
            "range": "± 126875714.6434624"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ae35bb4c8ad1092c081b463616173b4ebddcd416",
          "message": "chore(deps): bump the github-actions group with 2 updates (#391)\n\nBumps the github-actions group with 2 updates: [actions/upload-artifact](https://github.com/actions/upload-artifact) and [actions/download-artifact](https://github.com/actions/download-artifact).\n\n\nUpdates `actions/upload-artifact` from 7.0.1 to 7.0.2\n- [Release notes](https://github.com/actions/upload-artifact/releases)\n- [Commits](https://github.com/actions/upload-artifact/compare/043fb46d1a93c77aae656e7c1c64a875d1fc6a0a...cf430e030ddbb5b0abf93d22962f4752f3646cd9)\n\nUpdates `actions/download-artifact` from 8.0.1 to 8.0.2\n- [Release notes](https://github.com/actions/download-artifact/releases)\n- [Commits](https://github.com/actions/download-artifact/compare/3e5f45b2cfb9172054b4087a40e8e0b5a5461e7c...9000827ccba6bdab643e8b6fd33ac0654aef8333)\n\n---\nupdated-dependencies:\n- dependency-name: actions/upload-artifact\n  dependency-version: 7.0.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: actions/download-artifact\n  dependency-version: 8.0.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-10-15T11:29:24-04:00",
          "tree_id": "1b756f509c7299a2879e632ef8510bbaa643a36d",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/ae35bb4c8ad1092c081b463616173b4ebddcd416"
        },
        "date": 1792078677857,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 5156517.333333333,
            "unit": "ns",
            "range": "± 53378.203007719676"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 30904357,
            "unit": "ns",
            "range": "± 1619396.0970371023"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6646031.333333333,
            "unit": "ns",
            "range": "± 187860.85662088665"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 34492501.333333336,
            "unit": "ns",
            "range": "± 336621.0563828908"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 10555210,
            "unit": "ns",
            "range": "± 6659263.643964474"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 44001380.666666664,
            "unit": "ns",
            "range": "± 1478103.3056056446"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 26879193,
            "unit": "ns",
            "range": "± 603435.3925508513"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 173777266.16666666,
            "unit": "ns",
            "range": "± 11746126.906068455"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6380762.666666667,
            "unit": "ns",
            "range": "± 249857.84249915657"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 39396276.833333336,
            "unit": "ns",
            "range": "± 5192654.74255995"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e69c91a4afd1c63138342ad39dbd4e5ca24627c5",
          "message": "Bump coverlet.collector from 10.0.1 to 10.1.0 (#390)\n\n---\nupdated-dependencies:\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-10-15T13:35:22-04:00",
          "tree_id": "f59e9aa7005dbbc2367e4c7a1ff041adf792f3c7",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/e69c91a4afd1c63138342ad39dbd4e5ca24627c5"
        },
        "date": 1792086273309,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6740775.5,
            "unit": "ns",
            "range": "± 14174.704476637247"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 54806241.833333336,
            "unit": "ns",
            "range": "± 2588259.1842982676"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6557750.333333333,
            "unit": "ns",
            "range": "± 279711.24658178"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 41565569.833333336,
            "unit": "ns",
            "range": "± 633974.0901427545"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 13259562,
            "unit": "ns",
            "range": "± 6355850.432038737"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 59020181.5,
            "unit": "ns",
            "range": "± 18530375.40385777"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 26644896,
            "unit": "ns",
            "range": "± 313699.4409685806"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 139782277.66666666,
            "unit": "ns",
            "range": "± 17093137.3025137"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6404603.666666667,
            "unit": "ns",
            "range": "± 51177.88961390781"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 41836655.333333336,
            "unit": "ns",
            "range": "± 4696212.648228925"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7814c850459f96e5574efec4187bbe02af3f1c1b",
          "message": "test(integration): run each provider on the newest TFM its provider supports (#393)\n\nSQL Server and PostgreSQL were being exercised only on net8.0 against EF Core\n9, even though both ship EF Core 10 builds. They were grouped with MySQL\nbecause the file's header comment asserted that \"SQL Server / PostgreSQL /\nMySQL (Pomelo) all cap at EF Core 9\" -- true of Pomelo, not of the other two.\nSo the suite was testing a configuration no current consumer would use, and\nthe EF Core 10 code path for the two most-used providers went uncovered here.\n\nRegroup by what each provider actually supports:\n\n  net8.0   MySQL (Pomelo 9.0.0, no EF Core 10 build exists)\n  net10.0  SQL Server, PostgreSQL, Oracle, Db2 (all EF Core 10)\n\nSQL Server moves to 10.0.11 and PostgreSQL to 10.0.1, matching the versions\nSchema.Tests.Integration already uses so the two integration suites stay on\nthe same provider builds. The header comment is rewritten to say which\nprovider holds the matrix back and why, and to tell the next person to put a\nnew provider on the newest slot its package supports -- the old wording is\nwhat let these two drift onto the wrong slot.\n\nMoving the SQL Server provider also moves the Microsoft.Data.SqlClient\ndependency chain, so the Pkcs audit override follows it to the net10.0 slot.\nThe net8.0 slot now needs none at all: Pomelo reaches MySQL through\nMySqlConnector, which has no Pkcs dependency.\n\nVerified locally against real containers, not just a build:\n\n  net8.0   MySqlAuditTests                      3 passed\n  net10.0  SqlServerAuditTests + PostgresAuditTests  6 passed\n\nand `--list-tests` confirms the split is what it claims: net8.0 discovers\nMySqlAuditTests, net10.0 discovers SqlServer/Postgres/Oracle/Db2, with\nDockerContainerStartupTests shared. Restore is clean on both slots.\n\nOnly the csproj changed; no test code was touched.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T07:48:30-04:00",
          "tree_id": "39beac4e089fcea8f29a54f7e64404e345597c79",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/7814c850459f96e5574efec4187bbe02af3f1c1b"
        },
        "date": 1792151920349,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3640324.3333333335,
            "unit": "ns",
            "range": "± 40819.44489251824"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 22483510.166666668,
            "unit": "ns",
            "range": "± 2048015.4129684507"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 24719419.666666668,
            "unit": "ns",
            "range": "± 27096947.709771786"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 27995086.166666668,
            "unit": "ns",
            "range": "± 1093024.5230868945"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 9039633.666666666,
            "unit": "ns",
            "range": "± 5899853.767857499"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 29431499.333333332,
            "unit": "ns",
            "range": "± 454759.9478079983"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 21393003,
            "unit": "ns",
            "range": "± 289730.56810077874"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 313280607.5,
            "unit": "ns",
            "range": "± 235960707.828948"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 35151656.833333336,
            "unit": "ns",
            "range": "± 52205976.89596543"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 36880475,
            "unit": "ns",
            "range": "± 6432266.224831883"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5c31e9171c52cba956669660ee8b5db09155009c",
          "message": "test: mark container-backed integration tests RequiresLinuxContainers (#380)\n\n* test: mark container-backed integration tests RequiresLinuxContainers\n\nThese integration tests start Linux containers through Testcontainers, which\nthe Windows and macOS runners cannot do. The repo-template change\n(Chris-Wolfgang/repo-template#708) makes pr.yaml Stages 2/3 and release.yaml\nskip a test project only when it declares this property, instead of by its\n*.Tests.Integration.* name. Stage 1 (Linux) still runs it.\n\nInert until that pr.yaml/release.yaml change is synced here; merge this first.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: describe RequiresLinuxContainers as a requirement, not current workflow behaviour\n\nNo workflow reads the property yet (pr.yaml and release.yaml here, and\nrepo-template), so the comment claiming Stages 2/3 and release.yaml skip the\nproject was not true. It now states the requirement and that the marker is\ninert until the workflow change is synced.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: describe RequiresLinuxContainers as a requirement, not current workflow behaviour\n\nNo workflow reads the property yet (pr.yaml and release.yaml here, and\nrepo-template), so the comment claiming Stages 2/3 and release.yaml skip the\nproject was not true. It now states the requirement and that the marker is\ninert until the workflow change is synced.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: describe RequiresLinuxContainers as a requirement, not current workflow behaviour\n\nNo workflow reads the property yet (pr.yaml and release.yaml here, and\nrepo-template), so the comment claiming Stages 2/3 and release.yaml skip the\nproject was not true. It now states the requirement and that the marker is\ninert until the workflow change is synced.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T08:27:06-04:00",
          "tree_id": "ae9f1b54ef1e6f09d1d9f9551de0190152ce0967",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/5c31e9171c52cba956669660ee8b5db09155009c"
        },
        "date": 1792154185776,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6946361.666666667,
            "unit": "ns",
            "range": "± 52687.752488916565"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 50439459.5,
            "unit": "ns",
            "range": "± 2189656.462947784"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 7237753.5,
            "unit": "ns",
            "range": "± 157564.91839556163"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 44152838.166666664,
            "unit": "ns",
            "range": "± 795560.9595878454"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12857931.666666666,
            "unit": "ns",
            "range": "± 7369188.412714818"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 57505150.666666664,
            "unit": "ns",
            "range": "± 8863389.872180978"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 108800781.16666667,
            "unit": "ns",
            "range": "± 69625794.96543412"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 308913943.1666667,
            "unit": "ns",
            "range": "± 108054032.41262314"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6679568.333333333,
            "unit": "ns",
            "range": "± 195701.03781618873"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 48024836.333333336,
            "unit": "ns",
            "range": "± 4610477.196127569"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7012e7510a7a81a1f2996804dc840490a172d604",
          "message": "ci: sync Stage 1 coverage gate and build-pr.ps1 local tools from repo-template (#377)\n\n* ci: sync Stage 1 coverage gate and build-pr.ps1 local tools from repo-template\n\nApplies Chris-Wolfgang/repo-template#654 (48c7e2b, pr.yaml Stage 1) and\nChris-Wolfgang/repo-template#656 (2151df4, scripts/build-pr.ps1).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: sync coverlet.runsettings with repo-template #702\n\n<Exclude> is now only [*]AutoGeneratedProgram. The three polyfill\nclass filters (CompilerFeatureRequiredAttribute, RequiredMemberAttribute,\nIsExternalInit) are dropped: measured locally, removing them changes no\nsrc or test assembly's line coverage (EntityFrameworkCore stays 99.2%,\nAbstractions 100%). ExcludeByFile and ExcludeByAttribute are now\ncomma-separated (a ';' list is one pattern that matches nothing), and\nExcludeByFile also covers **/*.g.cs. The stale \"Phase 1 scope is unit\ntests only\" comment is replaced by the template's policy comment.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(ci): list test classes below the active test threshold, not below 100%\n\nThe Stage 1 diagnostic for a failing test assembly compared each class to a\nhard-coded 100, so with CODECOV_TEST_MINIMUM=90 it listed classes at 90-99%\nunder \"Classes below 90%\". awk now receives the applied threshold.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(build-pr): accurate local-tool comments; report a tool-restore failure for DevSkim\n\n- This repo's pr.yaml still installs ReportGenerator and DevSkim as global\n  tools, so the comments no longer say this script uses them \"as pr.yaml does\".\n- When Restore-LocalTools fails, `dotnet devskim` never runs and $devskimExit\n  is never assigned, so the failure line read \"exit code )\". $devskimExit now\n  starts as $null, and a null value is reported as a tool-restore failure.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(coverage): keep excluding the compiler-emitted polyfill types\n\nSyncing coverlet.runsettings from repo-template replaced this repo's\nexclusion list with the template's, which dropped three entries the template\nhas no reason to carry:\n\n  [*]System.Runtime.CompilerServices.CompilerFeatureRequiredAttribute\n  [*]System.Runtime.CompilerServices.RequiredMemberAttribute\n  [*]System.Runtime.CompilerServices.IsExternalInit\n\nUsing `required` members and init-only setters while targeting net6.0 and\nnetstandard makes Roslyn synthesise those three types into the assembly,\nbecause those TFMs' reference assemblies do not declare them. They are type\ndefinitions that never execute, so they report 0% and fail the gate on a repo\nthat has no uncovered code at all. That is exactly what Stage 2 hit:\n\n  Projects below 90% coverage:\n    System.Runtime.CompilerServices.CompilerFeatureRequiredAttribute (0%)\n\nExcludeByAttribute cannot take over the job: Roslyn marks these\n[CompilerGenerated], which is not in that list, and adding it there would also\nhide real source-generator output we do want measured. So the exclusions stay\nby type name, now with a comment explaining why they exist so the next\ntemplate sync does not drop them again.\n\nNo threshold moved. CODECOV_MINIMUM and CODECOV_TEST_MINIMUM are untouched,\nand the template's other improvements -- comma-separated list separators,\n*.g.cs exclusion, GeneratedCode by attribute, IncludeTestAssembly -- are kept\nas synced.\n\nVerified by running the net6.0 slot (the one that needs the polyfills) with\nthis runsettings: 295 tests pass, the report carries 190 classes, none of the\nthree polyfill types or AutoGeneratedProgram appear, and no class reports 0%.\n\nmain merged in to pick up the crypto audit pins from #392.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T09:54:57-04:00",
          "tree_id": "a3d477fe8d618d1328b591b0f7cdf5e4c01d3940",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/7012e7510a7a81a1f2996804dc840490a172d604"
        },
        "date": 1792159447506,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6727650.166666667,
            "unit": "ns",
            "range": "± 1385.088565158681"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 55902060,
            "unit": "ns",
            "range": "± 2352303.7078598076"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6641216.666666667,
            "unit": "ns",
            "range": "± 142183.70185901524"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 44548899.333333336,
            "unit": "ns",
            "range": "± 3861367.418400162"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11868326,
            "unit": "ns",
            "range": "± 7147028.763349774"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 55209865.666666664,
            "unit": "ns",
            "range": "± 10731071.606046123"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 25527945.666666668,
            "unit": "ns",
            "range": "± 398078.1014076676"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 357502167.6666667,
            "unit": "ns",
            "range": "± 392111675.1604035"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6695404,
            "unit": "ns",
            "range": "± 418846.12983887055"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 42778381.333333336,
            "unit": "ns",
            "range": "± 2986647.1354028974"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b73adc086af105b91815705e897e4e11e5063db1",
          "message": "chore: explicit usings on every TFM (re-targeted at main) (#395)\n\n* chore: explicit usings on every TFM (no implicit/global usings in multi-TFM projects) (#367)\n\nRemoves <ImplicitUsings>enable</ImplicitUsings> from the six multi-target\nprojects and adds the explicit using directives each file needs, so every\ntarget framework slice needs the same usings and InspectCode (which analyses\na single modern slice) stops flagging them as RedundantUsingDirective.\n\nNo behaviour or public API change.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>\n(cherry picked from commit 97c1ce0899b255c1b4ce49c00023b370cc50b973)\n\n* chore: explicit usings for the files added since #367\n\nThree files landed on main after the explicit-usings pass was written, so they\ncarry no using directives of their own and stop compiling the moment\nImplicitUsings is switched off for their project:\n\n  Db2AuditTests.cs               System, System.Collections.Generic,\n                                 System.Threading, System.Threading.Tasks\n  DockerContainerStartupTests.cs System, System.Threading.Tasks\n  TestSupportTests.cs            System, System.Threading, System.Threading.Tasks\n\nSystem-first ordering, matching the rest of the pass.\n\nThis is the cost of the rule the pass introduces: a project without implicit\nusings needs every new file to declare its own, and nothing enforces that\nexcept the build. Worth knowing when reviewing.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T12:49:00-04:00",
          "tree_id": "575acd7bb1936104bd792f8c8ea19c5f434469b0",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b73adc086af105b91815705e897e4e11e5063db1"
        },
        "date": 1792169788970,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3859984,
            "unit": "ns",
            "range": "± 34154.79689589736"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 22733107,
            "unit": "ns",
            "range": "± 1803609.961285699"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4876216.666666667,
            "unit": "ns",
            "range": "± 111154.06384983563"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 30898967.666666668,
            "unit": "ns",
            "range": "± 396056.24646801536"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 10110632.666666666,
            "unit": "ns",
            "range": "± 5430390.884413049"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 30319806.833333332,
            "unit": "ns",
            "range": "± 491957.1032359766"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 20465449.833333332,
            "unit": "ns",
            "range": "± 2139136.472786702"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 311155141.3333333,
            "unit": "ns",
            "range": "± 383158433.4954508"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6e2638267cf4b3dfb1439cb4fd61ef3636304fb9",
          "message": "docs(benchmarks): fully qualify CancellationToken in a doc cref (#396)\n\nTwo code-scanning alerts (570, 571) on\nbenchmarks/.../Db2NoSavepointsTransactionFactory.cs:14:\n\n  Cannot resolve symbol 'CancellationToken'\n  Ambiguous reference 'SaveChangesAsync' in documentation. Candidates are:\n      SaveChangesAsync(bool, CancellationToken) (in class AuditingDbContext)\n      SaveChangesAsync(CancellationToken) (in class DbContext)\n\nOne cause, two symptoms. The file has no `using System.Threading;` -- the type\nappears nowhere in its code, only in this cref -- so `CancellationToken` in the\nsignature does not bind, the signature then fails to match either overload, and\nthe cref degrades to an ambiguous name.\n\nFully qualifying the parameter type fixes both and keeps the reference precise.\nAdding a using would also work, but nothing else in the file needs\nSystem.Threading, so it would sit there as an unnecessary import.\n\nThis stopped being cosmetic when #395 landed: that PR turns ImplicitUsings off\nfor this project, and System.Threading was one of the namespaces it had been\nsupplying. #395 added usings where compilation required them, which this file\ndid not -- a cref is not a compile dependency -- so the reference was left\nunresolvable. A fully-qualified cref does not care either way.\n\nVerified with Roslyn rather than only the scanner, building with\nGenerateDocumentationFile=true and CS1591 suppressed so cref diagnostics\nsurface:\n\n  before  CS1574 (cref could not be resolved) + CS1580 (invalid parameter type)\n  after   neither\n\nThe mirrored copy in Tests.Integration/TestSupport carries a shorter comment\nwithout this cref, so it needs no change.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T14:30:58-04:00",
          "tree_id": "e5c0f5c2a20a3bb1e88226d57e9f5f453477ada4",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/6e2638267cf4b3dfb1439cb4fd61ef3636304fb9"
        },
        "date": 1792176005580,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3631849.1666666665,
            "unit": "ns",
            "range": "± 35552.28730100686"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 21938138.833333332,
            "unit": "ns",
            "range": "± 1961835.1727564507"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4827181.5,
            "unit": "ns",
            "range": "± 290992.93667716405"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 30275019.333333332,
            "unit": "ns",
            "range": "± 781140.6743950371"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8309882,
            "unit": "ns",
            "range": "± 6036728.280681598"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 29857660.833333332,
            "unit": "ns",
            "range": "± 401681.2678559125"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 20568890,
            "unit": "ns",
            "range": "± 982900.9396063267"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 371063677.3333333,
            "unit": "ns",
            "range": "± 438051058.5142646"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6040078.666666667,
            "unit": "ns",
            "range": "± 2354383.079955412"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 36827661.833333336,
            "unit": "ns",
            "range": "± 5488389.261011498"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c5ae6e5c57a720117f62546db007beae4839d6a3",
          "message": "ci(scorecard): move SARIF filtering out of the published job (#397)\n\n* ci(scorecard): move SARIF filtering out of the published job\n\nCloses #388.\n\nscorecard.dev verifies the job containing ossf/scorecard-action before it\naccepts publish_results: true, and rejects any such job that has a `run:` step:\n\n  error sending scorecard results to webapp: http response 400 ...\n  workflow verification failed: scorecard job must only have steps with `uses`\n\nThe analysis job ran the jq \"Filter suppressed findings from SARIF\" step, so\nevery publish since has been refused. scorecard-action downgrades the rejection\nto a warning, so the run stays green while nothing publishes -- api.scorecard.dev\nhas served a result dated 2026-08-22 ever since, and the README badge shows that\nstale score.\n\nSplit into two jobs:\n\n  analysis  only `uses:` steps -- checkout, Scorecard, upload-artifact. Keeps\n            id-token: write for the publish, drops security-events: write, and\n            restates contents: read because job-level permissions replace the\n            workflow-level read-all rather than adding to it.\n  upload    needs: analysis, with security-events: write. Checks out, downloads\n            the artifact, runs the filter step unchanged, uploads to\n            code-scanning.\n\nThe checkout in `upload` is first, before the download, for two reasons:\ncheckout cleans the workspace, so downloading ahead of it would delete the\nSARIF; and upload-sarif needs the working tree to compute the same source\nfingerprints it did when this ran in one job, or existing alerts reappear under\nnew IDs.\n\nThe filter step is moved verbatim, not rewritten -- its suppression list is\nspecific to this repo (nugetCommand not pinned), so a template-shaped overwrite\nwould silently change what is suppressed. Only the artifact name changes, from\n\"SARIF file\" to scorecard-sarif, matching the reference implementation.\n\nNot verifiable before merge: this workflow runs on push to main and on a\nschedule, so the fix proves itself on the first run after merge. Check that the\nrun logs no \"error sending scorecard results\" line and that\napi.scorecard.dev/projects/github.com/Chris-Wolfgang/AuditTrail returns a date\nnewer than 2026-08-22.\n\nStructure matches Log-Compressor#297, where the split was confirmed working: the\nfirst post-merge run published and the API returned 200.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* ci(scorecard): pin the analysis key across the job split\n\nCopilot caught a real consequence of moving upload-sarif into the new job.\n\nThe action derives its analysis key from the workflow path and the job it runs\nin -- api-client.ts getAnalysisKey() reads CODEQL_ACTION_ANALYSIS_KEY and, when\nunset, computes `${workflowPath}:${GITHUB_JOB}`. GITHUB_JOB is the job ID, so\nthis split would have changed the key from\n\n  .github/workflows/scorecard.yaml:analysis   to   ...:upload\n\nThe old key would then stop receiving uploads. Findings recorded under it are\nnever reported fixed, so they stay open indefinitely, while a duplicate set\nappears under the new key. Checking out the repo keeps upload-sarif's source\nfingerprints stable, but it does not preserve this identity -- a different\nthing, and the reason the earlier reasoning in this PR was incomplete.\n\nNot hypothetical here: the two open Scorecard alerts, BranchProtectionID (393)\nand CodeReviewID (406), are both recorded under the analysis key. Orphaning them\nwould also have defeated the planned fix for #337, which clears 406 by\nsuppressing CodeReviewID in this very filter -- the suppression would have\napplied to the new key while the old alert sat open forever.\n\nVerified rather than assumed:\n\n  - the env var exists in the pinned action (v4.38.2,\n    2892aa5e...): src/environment.ts declares\n    ANALYSIS_KEY = \"CODEQL_ACTION_ANALYSIS_KEY\", and src/api-client.ts returns\n    it directly when set, before computing the path:job form\n  - the live key is read from the API, not guessed:\n    `code-scanning/analyses?tool_name=Scorecard` reports\n    analysis_key=.github/workflows/scorecard.yaml:analysis on every current\n    analysis, across all three categories (supply-chain/local,\n    supply-chain/online-scm, supply-chain/branch-protection)\n\nCategories come from Scorecard's own SARIF and are unaffected, so pinning the\nanalysis key is both necessary and sufficient.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T18:25:40-04:00",
          "tree_id": "15fc7e5c7ac53359f7de5aaa078628c47699df0a",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/c5ae6e5c57a720117f62546db007beae4839d6a3"
        },
        "date": 1792190148992,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3445588.6666666665,
            "unit": "ns",
            "range": "± 51009.11362034566"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 20998125.333333332,
            "unit": "ns",
            "range": "± 814476.1763626565"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6584481.666666667,
            "unit": "ns",
            "range": "± 85668.48608638612"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 36197289.5,
            "unit": "ns",
            "range": "± 1113031.5335375722"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 9774170.833333334,
            "unit": "ns",
            "range": "± 7030067.906527314"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 34037150.5,
            "unit": "ns",
            "range": "± 594150.0650753141"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 22926885,
            "unit": "ns",
            "range": "± 615095.7885719915"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 126780028.83333333,
            "unit": "ns",
            "range": "± 23726972.864236057"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 7117557.333333333,
            "unit": "ns",
            "range": "± 14849.874387796463"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 39778285.833333336,
            "unit": "ns",
            "range": "± 4062871.06002742"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "420dd6423902fccf1042e0df7b9f8ff1c9f41570",
          "message": "feat(schema): apply per-version upgrade steps, not just create-from-empty (#365)\n\n* feat(schema): apply per-version upgrade steps, not just create-from-empty\n\nAuditSchemaMigrator could only create the audit schema from nothing: it\nalways diffed the current model against null, and the early exit on\n`installedVersion >= CurrentSchemaVersion` was safe only because the\nconstant had never left 1. Bumping it would have emitted CREATE TABLE\nagainst an existing database.\n\nRunAsync now branches on the installed version. Fresh installs keep the\ncreate-from-empty diff; a database behind the current version has the\nexplicit per-version steps in AuditSchemaUpgrades chained onto it; a\ndatabase ahead of this build throws instead of silently doing nothing.\n\nSteps are explicit MigrationOperations handed to the provider's own\nIMigrationsSqlGenerator, not a diff against a checked-in snapshot that\nnothing would keep honest. AuditSchemaUpgradeContext resolves the table\nand schema names from the live model, so a consumer's AuditOptions naming\nis honoured on upgrade. The whole upgrade stays inside the existing\ntransaction, so a failure part-way leaves the version row unchanged.\n\nNo steps ship yet: version 1 is still the only schema this library has\ninstalled, and the first arm arrives with the SequenceNumber column.\n\nTests drive a synthetic version sequence through the internal\nIAuditSchemaUpgrades seam; everything below it is production code.\nSixteen SQLite unit tests cover applying, chaining, row preservation,\ndry-run, custom table names, the ahead-of-build throw and rollback on a\nmid-way failure. The SQL Server and PostgreSQL integration suites gain\nthe case a fresh-database test cannot reach: upgrading a populated v1\ndatabase and asserting both the new column and the surviving rows.\nEvery_version_below_current_has_an_upgrade_step fails if the constant is\nraised without a matching step.\n\nAlso removes an unreachable #else branch in GenerateCommands that\nclaimed EF Core 6 support inside a file gated on NET8_0_OR_GREATER.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* docs(schema): correct the MySQL recovery contract and the #344 step sketch\n\nReview found the documented recovery path for implicit-DDL providers is\nwrong. On MySQL and MariaDB a partially applied upgrade leaves operations\npersisted with the version row unchanged, so re-running replays the whole\nstep from the old version against a shape that has already moved, and a\nreplayed ADD COLUMN fails on the column that now exists. Say so: recovery\nthere is manual, and note the path has no integration coverage because\nPomelo caps at EF Core 9.x while the test project is on EF Core 10.\n\nThe commented-out sketch of the #344 step showed IsNullable = false with\nno DefaultValue, which fails on every row of the populated table the\nupgrade targets. Replaced with prose that states the DefaultValue\nrequirement, which also clears the commented-out-code analyser finding.\n\nRead the loop bound in Every_version_below_current_has_an_upgrade_step\noff AuditSchemaUpgrades.Instance instead of the const, which folds to\n`version < 1` and reads as an always-false expression.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(schema): cover the MySQL upgrade path on its own TFM slot\n\nThe claim that MySQL could not be covered was wrong. Pomelo does cap at\nEF Core 9, but that only rules it out of the net10.0 slot, and\nWolfgang.AuditTrail.EntityFrameworkCore.Tests.Integration already solves\nexactly this by multi-targeting and scoping each provider's files with\nCompile Remove. Apply the same shape here: net8.0 carries MySQL on\nPomelo 9, net10.0 keeps SQL Server and PostgreSQL on EF Core 10.\n\nMySQL has no schema namespace separate from the database, so\nISchemaProviderFixture.CustomSchema is now nullable and the shared\ncustom-naming fact asserts on table names alone where it is null. The\nMySQL fixture scopes every information_schema lookup with DATABASE(),\nsince that view spans the whole server rather than one database.\n\nAlso pins the documented MySQL caveat to observed behaviour. A new\nMySQL-only test drives a step whose second operation fails and asserts\nthat the first operation's column survives and the version row has not\nmoved. That is the non-atomicity the remarks describe, so the doc comment\nno longer has to be taken on trust, and the test fails if MySQL ever\nmakes multi-statement DDL transactional.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(schema): declare CustomSchema non-nullable where the provider has one\n\nInspectCode flagged both fixtures for returning string? from a member\nthat never returns null. The interface stays nullable because MySQL has\nno schema namespace separate from the database, but SQL Server and\nPostgreSQL always have one, so the implementations say so and carry a\nnote explaining why they differ from the interface.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* chore: explicit usings on every TFM (no implicit/global usings in multi-TFM projects) (#367)\n\nRemoves <ImplicitUsings>enable</ImplicitUsings> from the six multi-target\nprojects and adds the explicit using directives each file needs, so every\ntarget framework slice needs the same usings and InspectCode (which analyses\na single modern slice) stops flagging them as RedundantUsingDirective.\n\nNo behaviour or public API change.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs(schema): record what a first upgrade step may not rely on\n\nThe guidance comment on StepFrom described the column shape a first step\nshould use, but not the constraint that makes it the only workable shape. A\nreader could reasonably reach for the obvious alternative -- mark the property\nValueGeneratedOnAdd and let each provider emit its own identity syntax -- and\nthat does not work, which is only discoverable by trying it on four\nproviders.\n\nRecord the measured result instead, so it is not rediscovered:\n\n  MySQL      rejects a non-key AUTO_INCREMENT column outright, on a fresh\n             CREATE TABLE as much as on an ALTER, so it would need an extra\n             index led by that column\n  SQLite     has no identity concept for a non-primary-key column, so EF omits\n             the column from INSERTs expecting generation that never happens\n             and the write fails at runtime\n  PostgreSQL does backfill existing rows, but not in insert order, so historical\n             rows get values that misstate their order rather than merely being\n             absent\n\nThe conclusion is the actionable part: assign such values in AuditCapture,\nbeside where HeaderId is already assigned, and let the column be a plain NOT\nNULL with a default that marks pre-upgrade rows.\n\nAlso drops the issue number the comment leaned on for the rest of its meaning,\nso it stands on its own.\n\nComment only -- no behaviour change. StepFrom still throws for every version,\nas it has to until a second schema version exists.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T18:57:35-04:00",
          "tree_id": "07df047e2060b7e0fdf88b1580ae564867513439",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/420dd6423902fccf1042e0df7b9f8ff1c9f41570"
        },
        "date": 1792192010786,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6678773.166666667,
            "unit": "ns",
            "range": "± 67628.4617401086"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 54970745.666666664,
            "unit": "ns",
            "range": "± 2265578.288672968"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6776874.5,
            "unit": "ns",
            "range": "± 253005.03627200783"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 42756150.833333336,
            "unit": "ns",
            "range": "± 1089011.4041525614"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 15830047.333333334,
            "unit": "ns",
            "range": "± 9473225.106895346"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 57415035.666666664,
            "unit": "ns",
            "range": "± 11230927.415258694"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 25530966.666666668,
            "unit": "ns",
            "range": "± 356562.6184589929"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 537267629,
            "unit": "ns",
            "range": "± 373183882.4554747"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6318716,
            "unit": "ns",
            "range": "± 98344.65465392616"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 41172649.333333336,
            "unit": "ns",
            "range": "± 3816705.070365319"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4328332f0704b99da0d435d084a821d449535e4b",
          "message": "ci(pr): Stage 2's coverage gate must fail when it cannot measure (#398)\n\n* ci(pr): Stage 2's coverage gate must fail when it cannot measure\n\nAddresses #371 items 1 and 3 for Stage 2. Stage 1 already has both guards --\n#377 synced them today -- so this is the same pair on the stage that runs a\ndifferent subset of the suite.\n\nTwo ways Stage 2 could report success without measuring anything:\n\n1. Every coverage step is gated on has-coverage == 'true', and the check set it\n   to false and carried on whenever no coverage file appeared. A dropped\n   coverlet.collector reference therefore skipped the whole coverage gate and\n   the job went green. By the time that check runs the tests have already\n   exited 0, so an absent coverage file means collection broke, not that there\n   was nothing to collect. It now fails -- but only when tests actually ran, so\n   a genuinely test-less repo shape still skips benignly.\n\n2. The gate can only judge modules that APPEAR in the report, so an assembly\n   that ran and recorded nothing simply drops out and the gate passes while\n   measuring less than it did yesterday. Each project that runs a\n   coverage-collecting TFM is now ledgered, and a report row is required for\n   each ledgered assembly.\n\nThe ledger records <AssemblyName> when set and the project's base name\notherwise, because the report keys rows by assembly and the two differ. Only\nprojects that ran a net5.0+ TFM are ledgered: netcoreapp3.1 and net4x are\ntested on this stage without the XPlat collector by design, so requiring a row\nfor them would fail every run.\n\nRows are matched by equality, not prefix. A prefix match would accept\nX.Application.Advisor as the row for X.Application.\n\nNot ported from the template's Stage 2: its zero-tests-ran Tee guard and its\n--no-build/--no-restore switches. Those are separate concerns and #371 does not\nlist them for this repo.\n\nVerified without a CI run, following the method #371 prescribes:\n\n  - pr.yaml still parses; 36 run: steps extracted and syntax-checked -- 28 with\n    `bash -n`, 8 with [Parser]::ParseFile. All clean.\n  - the new row-check step run verbatim against a REAL CoverageReport/Summary.txt\n    (ReportGenerator over an actual cobertura file from this repo, 4 module rows):\n\n      correct ledger                  PASS\n      claimed but absent row          FAIL\n      empty ledger                    FAIL\n      ledger file missing             FAIL\n      Summary.txt missing             FAIL\n      prefix of a real row            FAIL\n\n  - the bash matcher Stage 1 uses agrees with the new pwsh one on all six probe\n    names, including the prefix case\n  - the check-coverage branches: coverage present -> has-coverage=true;\n    no coverage with a non-empty ledger -> exit 1; no coverage with an empty\n    ledger -> has-coverage=false\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* ci(pr): ledger only projects MSBuild calls test projects\n\nThe first cut of the Stage 2 ledger over-claimed, and Stage 2 failed on its own\nPR with:\n\n  These test assemblies ran but produced no coverage row:\n    ...AotSmoke, ...AotSmoke.Setup, ...Npgsql.Tests.Integration,\n    ...Schema.Tests.Integration, ...Tests.Integration\n\nThe guard was right to complain and the ledger was wrong. It recorded any\nproject that ran a coverage-collecting TFM, but `dotnet test` runs nothing for\nthose five: the three *.Tests.Integration projects set IsTestProject=false\nunless integration.yaml sets RunIntegrationTests=true, and the AotSmoke pair are\nconsole apps, not suites. They produce no coverage by design, so requiring a row\nfor them would fail every run.\n\nStage 1 already solved this -- it gates its ledger on MSBuild's IsTestProject,\nwith a comment naming these exact projects. Stage 2 now does the same, so the\ntwo stages agree about which assemblies owe a coverage row.\n\nThe property alone decides it. No Microsoft.NET.Test.Sdk fallback, which the\ntemplate's Stage 2 has: those integration projects DO reference Test.Sdk while\nsetting IsTestProject=false, so the fallback would put them straight back into\nthe ledger and make this stage contradict Stage 1. Worth stating because the\nfallback looks like a safety net and here it is the opposite.\n\nVerified by running the same MSBuild evaluation locally, on Windows, against\nevery project under ./tests and ./benchmarks:\n\n  False  AotSmoke, AotSmoke.Setup, Npgsql.Tests.Integration,\n         Schema.Tests.Integration, Tests.Integration, Benchmarks\n  True   Cli.Tests.Unit, Npgsql.Tests.Unit, Tests.Concurrency,\n         Tests.DocExamples, Tests.Fuzz, Tests.Smoke, Tests.Unit\n\nThe False set is exactly the five the run reported, so the fix lines up 1:1 with\nthe failure rather than merely silencing it. A skipped project now says so\n(\"Not ledgered: MSBuild reports IsTestProject=false\") instead of passing\nsilently.\n\npr.yaml still parses; all 36 run: steps re-checked with `bash -n` (28) and\n[Parser]::ParseFile (8).\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T20:03:53-04:00",
          "tree_id": "a1ecb65c5eb067bca805d9a22eb1206b230ca18e",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/4328332f0704b99da0d435d084a821d449535e4b"
        },
        "date": 1792195991441,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3737304,
            "unit": "ns",
            "range": "± 71656.54333694866"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 22775395.333333332,
            "unit": "ns",
            "range": "± 2083366.4739553945"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6403347,
            "unit": "ns",
            "range": "± 274567.3515897329"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 40140642.333333336,
            "unit": "ns",
            "range": "± 8955634.606983155"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 9041515.333333334,
            "unit": "ns",
            "range": "± 5887558.494409574"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 33366541.666666668,
            "unit": "ns",
            "range": "± 185494.8321041137"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 19850738.333333332,
            "unit": "ns",
            "range": "± 604480.3876804716"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 497186493,
            "unit": "ns",
            "range": "± 391721421.24605757"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6045971,
            "unit": "ns",
            "range": "± 1105736.7922064455"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 36822334.5,
            "unit": "ns",
            "range": "± 2539051.2513096305"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dc15c36083c7c8ab78fbe5a4c92bcb2ef46f9784",
          "message": "ci(scorecard): suppress the CodeReviewID rule as won't-fix (#399)\n\nCloses #337.\n\nAlert 406 reports \"score is 0: Found 0/23 approved changesets\". The check counts\nchangesets approved by someone other than the author, and this is a\nsolo-maintainer repository, so it can only ever score 0. The two ways to satisfy\nit are recruiting a second maintainer, or requiring approvals and then\nadmin-bypassing every PR -- and admin bypass waives every other rule in the\nruleset, not just this one. There is no sub-case of the rule worth keeping live,\nso the whole rule is dropped before the SARIF reaches code-scanning.\n\nFiltering rather than dismissing the alert is deliberate and matches the step's\nexisting rationale: Scorecard emits a fresh SARIF each run and fingerprint drift\nmeans per-alert dismissals do not reliably survive.\n\nBranchProtectionID (#338) is deliberately NOT suppressed, even though its\ncurrent warnings are the same solo-maintainer story -- no required approvers, no\ncodeowners review, last-push approval disabled. It scores 4, not 0, because the\nrest of the protection is in place, so the rule still reports real regressions\nsuch as the ruleset being deleted or force-pushes being allowed. Suppressing it\nwould trade those away for three warnings that are a deliberate choice.\n\nMechanism added alongside the existing partial PinnedDependenciesID filter:\nSUPPRESSED_RULES drops whole rules by ruleId. $r is bound before use because\ninside `$suppressed | index(.ruleId)` the path would apply to the array rather\nthan the result -- jq 1.8 errors and older jq silently keeps everything, which\nfails open. `set -euo pipefail` is added because the new rules_json pipeline\nneeds it: the implicit shell is `bash -e` without pipefail, so a jq failure\nmid-pipe would pass an empty list through and suppress nothing.\n\nOnly CodeReviewID. Not CIIBestPracticesID, which the template suppresses but\nwhich is a live finding here, and not BranchProtectionID per above.\n\nVerified against a real Scorecard SARIF -- the scorecard-sarif artifact from run\n38984600267, 12 results:\n\n  rule                   before  after\n  BranchProtectionID          1      1\n  CIIBestPracticesID          1      1\n  CodeReviewID                1      0\n  PinnedDependenciesID        9      0\n  TOTAL                      12      2\n\nThe 9 PinnedDependenciesID rows all carry \"nugetCommand not pinned by hash\" with\n`dotnet restore` snippets, so the pre-existing partial filter is matching only\nwhat it claims to; there are no `gitHubAction not pinned` rows to keep live at\npresent because every action is SHA-pinned.\n\nNot run locally: the jq program itself, because jq is not installed on this\nmachine. The selection logic above was evaluated against the real SARIF, and the\nScorecard run after merge is the check on the jq. That run should also close\nalert 406, which works only because #397 pinned the analysis key -- without it\nthe suppression would have applied to a new key while 406 stayed open forever.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T20:35:53-04:00",
          "tree_id": "e5852156b8cf45ab7309e6ee1c5dc21d5791379c",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/dc15c36083c7c8ab78fbe5a4c92bcb2ef46f9784"
        },
        "date": 1792197919910,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6839524.333333333,
            "unit": "ns",
            "range": "± 95709.69648543105"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 58258260.833333336,
            "unit": "ns",
            "range": "± 2923023.6125834384"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 7569045.833333333,
            "unit": "ns",
            "range": "± 453061.36230132595"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 41859988.5,
            "unit": "ns",
            "range": "± 422408.13293425116"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12558309.833333334,
            "unit": "ns",
            "range": "± 7297453.3189655505"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 52788175.666666664,
            "unit": "ns",
            "range": "± 418155.05807096645"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 432363774,
            "unit": "ns",
            "range": "± 351260067.65834844"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 535890371,
            "unit": "ns",
            "range": "± 576337052.6096187"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 7033016.666666667,
            "unit": "ns",
            "range": "± 307995.9224703037"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 48372885.333333336,
            "unit": "ns",
            "range": "± 4150954.4111529742"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d18139ac64a42b181444514d7b47fb24e1007081",
          "message": "ci(pr): raise the src coverage gate from 90% to 95% (#400)\n\nPart of #370, whose fleet policy is production code at 95% or more and every\ntest assembly at 100%.\n\nThe src side already clears 95% with headroom, measured on main (dc15c36, run\n38987108561 Stage 1):\n\n  Wolfgang.AuditTrail.Abstractions                100%\n  Wolfgang.AuditTrail.EntityFrameworkCore          99%\n  Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql  100%\n  Wolfgang.AuditTrail.TestKit.Xunit                98%\n  audittrail (CLI)                                100%\n\nLowest is TestKit.Xunit at 98%, so 95% has 3 percentage points of margin. The\ngate was only at 90 because that is what the template default was when #377\nsynced it, not because anything here needed the slack.\n\nRaised in all four places so the env value and every script fallback agree:\nthe workflow-level CODECOV_MINIMUM, Stage 1's bash `${CODECOV_MINIMUM:-95}`,\nStage 2's pwsh `else { 95 }`, and the third job's `THRESHOLD=`. A fallback left\nat 90 would silently apply wherever the env var did not reach.\n\nCODECOV_TEST_MINIMUM is deliberately NOT touched. It stays at 90 until\nWolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit reaches 100% -- it is at 99%,\nthe only test assembly below the policy, and raising the test gate first would\nfail every PR. That is tracked in #370.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T21:31:58-04:00",
          "tree_id": "b0ba107bb89f4d8071f362a80efa93679e4f1309",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/d18139ac64a42b181444514d7b47fb24e1007081"
        },
        "date": 1792201144985,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3784325.6666666665,
            "unit": "ns",
            "range": "± 150801.48632335602"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 22309191.666666668,
            "unit": "ns",
            "range": "± 2065003.3195964438"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4668292.333333333,
            "unit": "ns",
            "range": "± 275477.91944969626"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 26183339.333333332,
            "unit": "ns",
            "range": "± 563331.942916726"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7871920,
            "unit": "ns",
            "range": "± 5403866.929154436"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 30127806.333333332,
            "unit": "ns",
            "range": "± 146024.89029043415"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 19795410,
            "unit": "ns",
            "range": "± 3176208.975675719"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 76200090,
            "unit": "ns",
            "range": "± 6254645.4300087225"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "184e26b4c4b9542fa4f9a94cea3916d252d8ad52",
          "message": "fix(scripts): refresh the summary issue's body, not just its comments (#401)\n\n#389 made the weekly summary update the open issue instead of filing a new one,\nbut it updates by commenting only. The body therefore stays frozen at whatever\nthe first run wrote, which is the first thing anyone opening the issue reads.\n\nAuditTrail#369 shows the cost: its body still claims\n\n  **2 alert(s) open longer than 7 days** as of 2026-09-28\n  > **Incomplete:** the secret-scanning, dependabot listing was unavailable...\n\nwhen the current state is one alert, the second (CodeReviewID/406) is fixed, and\nthe \"Incomplete\" warning stopped applying the moment SECURITY_ALERTS_TOKEN was\nadded. All three wrong facts sit at the top; the truth is several comments down.\n\nNow the body is refreshed first, then the comment is posted. Both carry the same\ntext on purpose: the body is the current state, each comment is a dated snapshot\nand the thing that notifies subscribers when the list changes. A failed body\nedit counts a failure and still lets the comment through, so a partial update\nreports rather than passing silently.\n\nVerified by running the script locally against this repo:\n\n  pwsh ./scripts/security-alerts.ps1 -Repository Chris-Wolfgang/AuditTrail -DryRun -WeeklySummary\n    code-scanning: 1 open alert(s)\n    secret-scanning: 0 open alert(s)\n    dependabot: 0 open alert(s)\n    DRY-RUN refresh summary #369 (body + comment)\n    done: 1 open alert(s), 0 new code-scanning issue(s), 0 kind(s) unavailable, 0 failure(s)\n\nThe new branch is taken and the script parses clean\n([Parser]::ParseFile, 0 errors). #369's body self-corrects on the next real run.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T22:38:52-04:00",
          "tree_id": "4de6d3ba382e037e4dea980e560d3df0bf7a7295",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/184e26b4c4b9542fa4f9a94cea3916d252d8ad52"
        },
        "date": 1792205295586,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 7280813,
            "unit": "ns",
            "range": "± 402274.2024278962"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 56585530.833333336,
            "unit": "ns",
            "range": "± 2497360.286896813"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6764712,
            "unit": "ns",
            "range": "± 27332.685177274478"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 43401784,
            "unit": "ns",
            "range": "± 762439.8359431386"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11703104.5,
            "unit": "ns",
            "range": "± 7024374.244230087"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 55490294.333333336,
            "unit": "ns",
            "range": "± 10219716.76239769"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 27076375,
            "unit": "ns",
            "range": "± 1047199.8305848794"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 489336147.3333333,
            "unit": "ns",
            "range": "± 569507843.9218497"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6511284.666666667,
            "unit": "ns",
            "range": "± 163392.43153014564"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 44352973.166666664,
            "unit": "ns",
            "range": "± 6198638.029140945"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89fec031344208bdbef536b9cfebb9d608b706df",
          "message": "test(schema): exercise the version-coverage guard, reaching 100% (#402)\n\nPart of #370. Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit was the only\ntest assembly below the fleet's 100% policy, at 99% -- and the entire gap was\ntwo lines: the body of the self-arming loop in\nEvery_version_below_current_has_an_upgrade_step.\n\nCurrentVersion is 1, so `for (version = 1; version < currentVersion; ...)` never\nruns. That is deliberate -- the test starts asserting by itself when a second\nschema version lands -- but it leaves the loop both uncovered and, more\nimportantly, UNVERIFIED: a vacuous loop and a broken loop look identical, and\nnothing showed the guard would actually catch a missing arm.\n\nRather than excluding the lines, the loop moved into a helper taking\nIAuditSchemaUpgrades, and the StubUpgrades already in this file now drives it:\n\n  The_version_coverage_guard_accepts_a_complete_set_of_steps\n    currentVersion 3 with a step for each -- runs the loop, and asserts\n    RequestedVersions == [1, 2] so a skipped loop cannot masquerade as a pass.\n\n  The_version_coverage_guard_rejects_a_version_with_no_step\n    currentVersion 3 with version 2 returning no operations -- asserts the\n    guard throws. This is the half that was missing.\n\nThe original test keeps its real-instance call, so it still arms itself on the\nnext schema version; it now delegates to the helper rather than inlining it.\n\nVerified locally on net10.0 with coverlet.runsettings:\n\n  336 tests pass (334 before -- the two new ones)\n  Tests.Unit line-rate 1, zero classes below 100%\n\nAlso dropped a redundant explicit array type the first draft introduced --\nAddNullableLongColumn returns MigrationOperation, so `new[] { ... }` already\ninfers MigrationOperation[] and S3257 fired as an error under Release.\n\nRaising CODECOV_TEST_MINIMUM from 90 to 100 is deliberately NOT in this commit:\nthat is pr.yaml, a protected file, and mixing it here would fail the Protected\nFiles Guard. It follows once this merges.\n\nTEST CODE CHANGE: two tests added, one existing test refactored to call the\nextracted helper. No production code touched.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-17T12:31:39-04:00",
          "tree_id": "32b4b903ad3a3ee1af8090e056941ed7c868ab61",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/89fec031344208bdbef536b9cfebb9d608b706df"
        },
        "date": 1792255250193,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 4768643.833333333,
            "unit": "ns",
            "range": "± 11544.076850633546"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 29890235.333333332,
            "unit": "ns",
            "range": "± 2621655.344385744"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6054969.5,
            "unit": "ns",
            "range": "± 103273.63524636866"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 44693492.666666664,
            "unit": "ns",
            "range": "± 9488577.629067717"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 10440295.666666666,
            "unit": "ns",
            "range": "± 7187147.289896203"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 39199420.833333336,
            "unit": "ns",
            "range": "± 446523.0672488638"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 23172970.166666668,
            "unit": "ns",
            "range": "± 1542473.9400383183"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 248693092.33333334,
            "unit": "ns",
            "range": "± 57579153.22813669"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6081404.166666667,
            "unit": "ns",
            "range": "± 126012.83841868388"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 36969178,
            "unit": "ns",
            "range": "± 4075703.16369372"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c063587d55094aa046fc473a1ff6596720b36d93",
          "message": "ci(pr): raise the test coverage gate from 90% to 100% (#405)\n\nCompletes the gate half of #370. Fleet policy is production code at 95% or more\nand every test assembly at 100%; #400 took src to 95 and #402 closed the last\ntest gap, so this is now assertable.\n\nAll seven test assemblies are at 100% on main, measured in Stage 1 of #402's\nrun (38995756005):\n\n  Cli.Tests.Unit                        100%\n  EntityFrameworkCore.Npgsql.Tests.Unit 100%\n  EntityFrameworkCore.Tests.Concurrency 100%\n  EntityFrameworkCore.Tests.DocExamples 100%\n  EntityFrameworkCore.Tests.Fuzz        100%\n  EntityFrameworkCore.Tests.Smoke       100%\n  EntityFrameworkCore.Tests.Unit        100%\n\nRaised in both places the value is read: the workflow-level\nCODECOV_TEST_MINIMUM and Stage 1's `${CODECOV_TEST_MINIMUM:-100}` fallback.\nLeaving the fallback at 90 would silently apply wherever the env var did not\nreach, which is how a gate ends up lying about what it enforces.\n\nNote this lands with zero headroom, unlike #400's src raise. 100% means any\nuncovered line in any test assembly fails the build, which is the intent of the\npolicy rather than an accident of it: a member no test executes is dead test\ncode to delete or exercise. The documented escape remains\n[ExcludeFromCodeCoverage] on a dedicated infrastructure check whose unavailable\nbranch never runs in CI -- never lowering this number.\n\nStage 2 is untouched and still holds every assembly to CODECOV_MINIMUM, because\nit does not separate src from test modules. Stage 1 gates Stage 2, so the\nstricter check runs first either way and the policy is enforced; the\ninconsistency is worth knowing about and is noted on #370 rather than papered\nover here.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-17T14:00:50-04:00",
          "tree_id": "052ccd38f3a2067234d165e1e2c6afa4477cca28",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/c063587d55094aa046fc473a1ff6596720b36d93"
        },
        "date": 1792260594044,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6796538.666666667,
            "unit": "ns",
            "range": "± 86360.92154055175"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 48561859.666666664,
            "unit": "ns",
            "range": "± 11122678.703884795"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6499384.333333333,
            "unit": "ns",
            "range": "± 65924.99594488674"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 42655994.166666664,
            "unit": "ns",
            "range": "± 700212.6717236224"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11910646.333333334,
            "unit": "ns",
            "range": "± 6795545.779167508"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 52440368,
            "unit": "ns",
            "range": "± 7296052.157735921"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 25453627,
            "unit": "ns",
            "range": "± 564730.2226399787"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 516813239.6666667,
            "unit": "ns",
            "range": "± 675662820.9185407"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 6462284.833333333,
            "unit": "ns",
            "range": "± 62279.58285291684"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Db2, BatchSize: 50, UseBulkInsert: False)",
            "value": 42079703.666666664,
            "unit": "ns",
            "range": "± 3489049.5095238094"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6133c2772d5b7ae6d888540d03f978a7254b2448",
          "message": "fix(security): pin MySqlConnector 2.6.2 (GHSA-473q-m89c-ghf8) (#451)\n\nPomelo.EntityFrameworkCore.MySql 9.0.0 floors MySqlConnector at 2.4.0,\nwhich carries GHSA-473q-m89c-ghf8 (published 2026-10-28: account password\nsent before the TLS certificate is verified in zero-configuration TLS mode;\nfixed in 2.6.1). NuGetAudit turns it into NU1902-as-error, so restore of\nboth integration projects and the benchmarks fails on main today. Pin the\npatched release on the net8.0 (Pomelo) slot of each.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T10:32:06-05:00",
          "tree_id": "a9d1d4f04163b2e7f07cf6b485b0816653fe2c50",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/6133c2772d5b7ae6d888540d03f978a7254b2448"
        },
        "date": 1793636830676,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3730086.1666666665,
            "unit": "ns",
            "range": "± 28243.03288128478"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 22975415,
            "unit": "ns",
            "range": "± 2263168.9189521405"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 5139418.833333333,
            "unit": "ns",
            "range": "± 212504.1390051811"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 39197143.166666664,
            "unit": "ns",
            "range": "± 11687002.237687016"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8654884,
            "unit": "ns",
            "range": "± 5906935.848492262"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 38791356.666666664,
            "unit": "ns",
            "range": "± 10444742.798605446"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 17800982.333333332,
            "unit": "ns",
            "range": "± 1078058.518507383"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 266469659,
            "unit": "ns",
            "range": "± 190972421.79518214"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b5a0dd17b5ddc0a1dc96ae9d03d7582a85e12b0e",
          "message": "ci(pr): run Stage 1 on ubuntu-24.04; netcoreapp3.1 finds no ICU on 26.04 (#455)\n\nubuntu-latest now resolves to ubuntu-26.04, where the netcoreapp3.1 test\nhost aborts with \"Couldn't find a valid ICU package installed on the\nsystem\" (DateTime-Extensions run 40694706624). Pin the Stage 1 job only.\nLong-term fix: Chris-Wolfgang/repo-template#775.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T13:31:03-05:00",
          "tree_id": "c57088e4663aec9577e01419a04b901c3cc9fc4e",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b5a0dd17b5ddc0a1dc96ae9d03d7582a85e12b0e"
        },
        "date": 1793644841161,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6773893,
            "unit": "ns",
            "range": "± 7750.470695383604"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 51452767.5,
            "unit": "ns",
            "range": "± 14238970.481272724"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 7448466.5,
            "unit": "ns",
            "range": "± 286638.4569889393"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 46295412.166666664,
            "unit": "ns",
            "range": "± 922476.8692039563"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12266442.333333334,
            "unit": "ns",
            "range": "± 7147022.292017448"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 52060643.333333336,
            "unit": "ns",
            "range": "± 1346436.4199836296"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 50737891.666666664,
            "unit": "ns",
            "range": "± 3661111.1793271634"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 309991836.1666667,
            "unit": "ns",
            "range": "± 261321202.2631956"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b488e6bedf896e18e68b4bfda9201b377d49802a",
          "message": "fix(security): lift opentelemetry-api to 1.45.1 in the semgrep lock (#430)\n\nDependabot alert 38 (GHSA-xcq7-p3pf-p88h, unbounded tracestate parsing,\nopentelemetry-api <= 1.45.0). semgrep 1.180.0 pins the 1.37.0 family, so\na uv --override file lifts api/sdk/exporter to 1.45.1 and the matching\n0.66b1 instrumentation packages together. semgrep.yaml installs with\n--no-deps, so the override is what gets installed.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T14:29:41-05:00",
          "tree_id": "f21cbf06e3237a5331b5d4beda399652f289774e",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b488e6bedf896e18e68b4bfda9201b377d49802a"
        },
        "date": 1793649139243,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 7779938.333333333,
            "unit": "ns",
            "range": "± 1633897.8391601886"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 49823926.833333336,
            "unit": "ns",
            "range": "± 15474716.674092658"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6456110.666666667,
            "unit": "ns",
            "range": "± 156134.79014727412"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 48772692.333333336,
            "unit": "ns",
            "range": "± 9284238.705787854"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11810983,
            "unit": "ns",
            "range": "± 7006849.68509151"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 56177788,
            "unit": "ns",
            "range": "± 10504929.722764974"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 24167431.666666668,
            "unit": "ns",
            "range": "± 358306.7713933597"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 591659225,
            "unit": "ns",
            "range": "± 760471445.3408002"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2f4a367c8aa2c68be2bcc12fe58c9f3ded0c94dc",
          "message": "ci(integration): pin the integration job to ubuntu-24.04 (#458)\n\nOn ubuntu-latest (now ubuntu-26.04) the IBM DB2 driver cannot load\nlibdb2.so, so every Db2AuditTests case fails with DllNotFoundException.\nThe last green Integration Tests run (39049997075, 2026-10-17) ran on\nubuntu-latest when that was still 24.04.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T16:33:30-05:00",
          "tree_id": "39c77ab6492108176c310593d9d78fd67de1298c",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/2f4a367c8aa2c68be2bcc12fe58c9f3ded0c94dc"
        },
        "date": 1793655743410,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6695827.333333333,
            "unit": "ns",
            "range": "± 43089.02900197837"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 39568483.833333336,
            "unit": "ns",
            "range": "± 2194883.8813862875"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 7423325.666666667,
            "unit": "ns",
            "range": "± 63847.146093880605"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 48556634.833333336,
            "unit": "ns",
            "range": "± 87292.79520288792"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12151125.666666666,
            "unit": "ns",
            "range": "± 7135130.908380471"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 62786587.666666664,
            "unit": "ns",
            "range": "± 2254382.92826071"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 340627445.3333333,
            "unit": "ns",
            "range": "± 301680566.4355014"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 556882182.6666666,
            "unit": "ns",
            "range": "± 435725619.9156445"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c756416c1044665e2b298df0c73dcc08c11610c5",
          "message": "ci(semgrep): run on Python 3.14; semgrep-core crashes on 3.15 (semgrep/semgrep#11979) (#460)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T21:10:51-05:00",
          "tree_id": "5de6bc47c929de2f76e26ec114ecfa772fba64c4",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/c756416c1044665e2b298df0c73dcc08c11610c5"
        },
        "date": 1793672323873,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 1893853.8333333333,
            "unit": "ns",
            "range": "± 64157.77725524266"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 11563062.5,
            "unit": "ns",
            "range": "± 984913.1106026561"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4147571.6666666665,
            "unit": "ns",
            "range": "± 157295.53918129188"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 28840806.666666668,
            "unit": "ns",
            "range": "± 9747221.080783246"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8286712.333333333,
            "unit": "ns",
            "range": "± 5685313.141668217"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 23343220,
            "unit": "ns",
            "range": "± 1712923.406687818"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 15702220.166666666,
            "unit": "ns",
            "range": "± 1030521.5960960418"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 56302899.166666664,
            "unit": "ns",
            "range": "± 1134146.4375451405"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "933caa08db83a819d94e5c6c7db9a0efd04fcf33",
          "message": "chore(deps): Bump the github-actions group with 5 updates (#467)\n\nBumps the github-actions group with 5 updates:\n\n| Package | From | To |\n| --- | --- | --- |\n| [actions/setup-python](https://github.com/actions/setup-python) | `7.0.0` | `7.1.0` |\n| [github/codeql-action/upload-sarif](https://github.com/github/codeql-action) | `4.38.3` | `4.39.1` |\n| [github/codeql-action/init](https://github.com/github/codeql-action) | `4.38.3` | `4.39.1` |\n| [github/codeql-action/analyze](https://github.com/github/codeql-action) | `4.38.3` | `4.39.1` |\n| [danielpalme/ReportGenerator-GitHub-Action](https://github.com/danielpalme/reportgenerator-github-action) | `5.5.11` | `5.5.12` |\n\n\nUpdates `actions/setup-python` from 7.0.0 to 7.1.0\n- [Release notes](https://github.com/actions/setup-python/releases)\n- [Commits](https://github.com/actions/setup-python/compare/5fda3b95a4ea91299a34e894583c3862153e4b97...6d4fd22b20465ccc0f7354476588e8df7c9ca0e0)\n\nUpdates `github/codeql-action/upload-sarif` from 4.38.3 to 4.39.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/24c54180a607b1449ed407dd24f251e4e9147c8d...9b3254085494b55a0f7c4c2b3d2d52cc712ce370)\n\nUpdates `github/codeql-action/init` from 4.38.3 to 4.39.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/24c54180a607b1449ed407dd24f251e4e9147c8d...9b3254085494b55a0f7c4c2b3d2d52cc712ce370)\n\nUpdates `github/codeql-action/analyze` from 4.38.3 to 4.39.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/24c54180a607b1449ed407dd24f251e4e9147c8d...9b3254085494b55a0f7c4c2b3d2d52cc712ce370)\n\nUpdates `danielpalme/ReportGenerator-GitHub-Action` from 5.5.11 to 5.5.12\n- [Release notes](https://github.com/danielpalme/reportgenerator-github-action/releases)\n- [Commits](https://github.com/danielpalme/reportgenerator-github-action/compare/d3ebf1f760f7d8ab92cc44d9bcfee7ad73722a31...861674232075b2c6bd1405a04c4bb9b150653e81)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-python\n  dependency-version: 7.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: danielpalme/ReportGenerator-GitHub-Action\n  dependency-version: 5.5.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-03T21:08:39-05:00",
          "tree_id": "33822301cf1afe6ef33df36b36aa776f28951193",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/933caa08db83a819d94e5c6c7db9a0efd04fcf33"
        },
        "date": 1793758608516,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 1770272,
            "unit": "ns",
            "range": "± 23207.44830867883"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 10859903.833333334,
            "unit": "ns",
            "range": "± 764990.3899097905"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4053701.6666666665,
            "unit": "ns",
            "range": "± 240892.4613293935"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 24135732.5,
            "unit": "ns",
            "range": "± 951090.1770510513"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 6362796.666666667,
            "unit": "ns",
            "range": "± 4680571.071068607"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 21908969.666666668,
            "unit": "ns",
            "range": "± 425323.5334710899"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 10373707.333333334,
            "unit": "ns",
            "range": "± 192348.9613705604"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 46242821.166666664,
            "unit": "ns",
            "range": "± 2952780.8504266506"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "be944173fea5014a2787854c1f7bd99bc0982ae2",
          "message": "ci(differential): run the macos-arm64 leg on macos-latest (#470)\n\nmacos-14 is rejected for this repo ('macos-14-arm64-us-default' is not\nsupported), so the job was cancelled in ~1s with no runner. macos-latest\n(macos-26-arm64) is what pr.yaml's macOS job already runs on.\n\nCloses #469\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T08:38:38-05:00",
          "tree_id": "20012f42158353c7f7d39a3a527d2af1ef3ebf4f",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/be944173fea5014a2787854c1f7bd99bc0982ae2"
        },
        "date": 1793972852236,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 4687136,
            "unit": "ns",
            "range": "± 138608.00734445322"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 29194576.833333332,
            "unit": "ns",
            "range": "± 2467636.003349427"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6697621.5,
            "unit": "ns",
            "range": "± 428790.15730191383"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 40064793.333333336,
            "unit": "ns",
            "range": "± 969070.9725465588"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 10533124.5,
            "unit": "ns",
            "range": "± 7137415.207181028"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 39916854.5,
            "unit": "ns",
            "range": "± 245320.06270992188"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 229651247,
            "unit": "ns",
            "range": "± 169624323.96327698"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 176003683.33333334,
            "unit": "ns",
            "range": "± 71190432.8280306"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ce87e45e65127b674a25ced71a0868b1bfb2762a",
          "message": "ci(pr): Stage 3 requires a coverage row for every test assembly it ran (#443)\n\nStages 1 and 2 record the assemblies that ran tests and fail the gate when\none of them has no row in the coverage report; Stage 3 (macOS) only\nchecked the modules that did appear, so an assembly that ran but\nrecorded nothing dropped out of its gate. Stage 3 now keeps the same\nledger (same IsTestProject / AssemblyName rule as Stage 1), fails when\nthe ledger is missing or empty, and fails on any ledgered assembly\nwithout a row (exact module-name match).\n\nRefs #371\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T10:45:05-05:00",
          "tree_id": "20c03306d11f5ecb0cb5ca19e58e675be78a5360",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/ce87e45e65127b674a25ced71a0868b1bfb2762a"
        },
        "date": 1793980414709,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 1846733.5,
            "unit": "ns",
            "range": "± 28327.848700527895"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 11096598.5,
            "unit": "ns",
            "range": "± 869622.5445622946"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 3632518.1666666665,
            "unit": "ns",
            "range": "± 103046.21381367359"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 21744233.333333332,
            "unit": "ns",
            "range": "± 181941.28291933454"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 5997688,
            "unit": "ns",
            "range": "± 4590489.678834274"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 21636665.666666668,
            "unit": "ns",
            "range": "± 373451.9078279469"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 17659701.5,
            "unit": "ns",
            "range": "± 2113778.108607429"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 91222151.16666667,
            "unit": "ns",
            "range": "± 16638901.992365552"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8cff75f89b8cd2c49dc69cc8ac5cfacf54f3e850",
          "message": "perf(capture): cache [NotAudited] reflection lookups (#479)\n\nAuditCapture called GetCustomAttribute<NotAuditedAttribute> once per\ntracked entry and once per property of every changed entity on every\nsave. Both results are constant per CLR type / IProperty, so they are\nnow cached in ConcurrentDictionaries next to ColumnNameCache, which also\ngains a comment on its (and their) lack of eviction (#412 nit).\n\nRefs #414\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T16:56:45-05:00",
          "tree_id": "233eee411abc0a8d4af35288d669d6d99eae82bb",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/8cff75f89b8cd2c49dc69cc8ac5cfacf54f3e850"
        },
        "date": 1794002699058,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 1954846,
            "unit": "ns",
            "range": "± 19467.490310771955"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 11390354.333333334,
            "unit": "ns",
            "range": "± 756995.8153578745"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4947786.666666667,
            "unit": "ns",
            "range": "± 124171.03823490135"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 31011816.166666668,
            "unit": "ns",
            "range": "± 8862342.503606614"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7080875.333333333,
            "unit": "ns",
            "range": "± 5096860.451304247"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 21326365.833333332,
            "unit": "ns",
            "range": "± 148975.30659251328"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 12209197.833333334,
            "unit": "ns",
            "range": "± 265182.5307110808"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 184558103,
            "unit": "ns",
            "range": "± 211466810.93995297"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9449e52f660bf2a0ebaf4a79be23b828cd68c717",
          "message": "test: drop duplicate tests and a stale TODO, make the smoke test deterministic (#497)\n\nContent of the former #485, rebuilt on chore/420-cli-hygiene-v2-v3 without the draft #480 underneath.\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T22:07:50-05:00",
          "tree_id": "1b824eec9523cc764a869a8620152328ebb86868",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/9449e52f660bf2a0ebaf4a79be23b828cd68c717"
        },
        "date": 1794021416622,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 7240957.833333333,
            "unit": "ns",
            "range": "± 724038.6881550828"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 47381036,
            "unit": "ns",
            "range": "± 9692042.779704235"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6692522.333333333,
            "unit": "ns",
            "range": "± 122033.57524195271"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 37525692.666666664,
            "unit": "ns",
            "range": "± 801897.5794491048"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12133354,
            "unit": "ns",
            "range": "± 7421871.070246168"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 51873163.333333336,
            "unit": "ns",
            "range": "± 3496064.8788448325"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 35020880.833333336,
            "unit": "ns",
            "range": "± 9141552.601831833"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 624482690.5,
            "unit": "ns",
            "range": "± 676835125.1319543"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f02bfa00affebc7580cde98dc558a50ad0566ffc",
          "message": "fix(security): lift mcp to 1.30.0 in the semgrep lock (#505)\n\nDependabot alerts 41-43 and 45-47 (GHSA-w4fh-qvv9-3v23,\nGHSA-5h93-6whr-6q8j, GHSA-rwrf-2pqf-9j8j; mcp < 1.30.0). semgrep pins\nmcp==1.29.0 through its latest release (1.184.0), so the uv --override\nfile lifts it, the same way it already lifts opentelemetry-api.\nsemgrep.yaml installs with --no-deps, so the override is what CI installs.\n\nCloses #461, #462, #463, #464, #465, #466.\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T09:03:53-05:00",
          "tree_id": "2710b0d1cce7973ed1daf326f523a0c1ac0c1796",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/f02bfa00affebc7580cde98dc558a50ad0566ffc"
        },
        "date": 1794061038848,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3570544.3333333335,
            "unit": "ns",
            "range": "± 80546.52543923502"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 22398224.333333332,
            "unit": "ns",
            "range": "± 2119547.140859182"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 5397472.333333333,
            "unit": "ns",
            "range": "± 454149.8022154511"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 27179309.5,
            "unit": "ns",
            "range": "± 477390.88638871186"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8375455.5,
            "unit": "ns",
            "range": "± 5572115.265316844"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 33393242,
            "unit": "ns",
            "range": "± 963082.6590708608"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 21792152.666666668,
            "unit": "ns",
            "range": "± 1391751.3458841466"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 119579312.66666667,
            "unit": "ns",
            "range": "± 39738899.01551035"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c1a5e345ef50ec727ef5ec6cbc2676bfc3cde5cd",
          "message": "docs: describe shipped work as shipped, drop hard-coded 90% gates (#499)\n\n* test(schema): freeze the version-1 install DDL per provider\n\nContent of the former #486, rebuilt on test/422-test-suite-cleanup-v2-v3 without the draft #480 underneath.\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* test(schema): cover DatabaseSchemaText's unique-constraint rendering\n\nThe audit schema declares no unique constraint, so no shared fact reached the\nline that renders one and Stage 1's 100% test-assembly gate failed at 98% for\nSchema.Tests.Integration (line 97 of DatabaseSchemaText.cs). Add a SQLite fact\nthat describes a table with a UNIQUE constraint and asserts it is rendered.\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* docs: describe shipped work as shipped, drop hard-coded 90% gates\n\nContent of the former #487, rebuilt on test/freeze-v1-install-scripts-v2-v3 without the draft #480 underneath.\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T10:05:30-05:00",
          "tree_id": "b367215de0eefd3a6134015706318301e04a3b6c",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/c1a5e345ef50ec727ef5ec6cbc2676bfc3cde5cd"
        },
        "date": 1794064405501,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 2440433.6666666665,
            "unit": "ns",
            "range": "± 8271.79861537582"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 14555863.333333334,
            "unit": "ns",
            "range": "± 903386.8884682427"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 5231699.5,
            "unit": "ns",
            "range": "± 189591.4816546355"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 33320043.166666668,
            "unit": "ns",
            "range": "± 413806.37815448584"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7035546.166666667,
            "unit": "ns",
            "range": "± 4707105.46176101"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 27298061.333333332,
            "unit": "ns",
            "range": "± 979482.7781611749"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 16981136.333333332,
            "unit": "ns",
            "range": "± 568533.664409007"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 72647039.5,
            "unit": "ns",
            "range": "± 2738193.596576217"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fe44cd1db4ecd65ba5b3e3cefe1b30e811f25669",
          "message": "chore(templates): drop issue-template labels that do not exist (#503)\n\nContent of the former #491, rebuilt on examples/423-examples-current-api-v2-v3 without the draft #480 underneath.\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T20:05:26-05:00",
          "tree_id": "6f9d7866c5032a75874fd405ca1638dffcccbe5d",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/fe44cd1db4ecd65ba5b3e3cefe1b30e811f25669"
        },
        "date": 1794100478620,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6865456.166666667,
            "unit": "ns",
            "range": "± 210872.47120080263"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 46998184.833333336,
            "unit": "ns",
            "range": "± 10096495.038141917"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6657352.333333333,
            "unit": "ns",
            "range": "± 224602.76324287136"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 49349763.166666664,
            "unit": "ns",
            "range": "± 9290481.029206848"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12010003.166666666,
            "unit": "ns",
            "range": "± 7070510.590491774"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 49580835.833333336,
            "unit": "ns",
            "range": "± 759302.8069382684"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 282754383.3333333,
            "unit": "ns",
            "range": "± 209512428.8771028"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 139342321.33333334,
            "unit": "ns",
            "range": "± 14508055.268479725"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eda8492f5f80d29c27fc9ca7ce8978d019b9d1d6",
          "message": "ci(pr): install the pinned libssl1.1 .deb directly instead of through apt (#516)\n\n* ci(pr): install the pinned libssl1.1 .deb directly instead of through apt\n\nStage 1 failed fleet-wide when the runners could not resolve the Ubuntu\nmirrors. Fetch the SHA-256-pinned focal-security .deb from four mirrors in\ndifferent DNS zones and install it with dpkg; no apt-get update runs.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: re-trigger checks after the GitHub Actions outage\n\nThe pull_request and pull_request_target runs created when this PR was\nopened (during the 2026-11-11 Actions outage) stayed queued and never\nstarted. This commit changes no files.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-11T19:58:13-05:00",
          "tree_id": "3b8ef65fdbb4c3125445d827f699b28957a5ff3e",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/eda8492f5f80d29c27fc9ca7ce8978d019b9d1d6"
        },
        "date": 1794445631631,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6682614.333333333,
            "unit": "ns",
            "range": "± 32837.31265395105"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 51701342,
            "unit": "ns",
            "range": "± 17790186.2891056"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6782047,
            "unit": "ns",
            "range": "± 512542.9995317466"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 41406683,
            "unit": "ns",
            "range": "± 396281.70736106404"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11703711.833333334,
            "unit": "ns",
            "range": "± 6860369.408807978"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 55564432,
            "unit": "ns",
            "range": "± 11784066.778865308"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 23723300,
            "unit": "ns",
            "range": "± 893636.4242694005"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 120011507.66666667,
            "unit": "ns",
            "range": "± 4186528.9646837907"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cc3c8b4bb61e041ff3aa99bd7dcc874b2d4e8b9b",
          "message": "build: run Stryker from the unit-test project, not the solution root (#515)\n\ndotnet-stryker 5.1.0 treats a run from a directory holding AuditTrail.slnx as a\nsolution context and aborts when the config names a project or test projects.\nThe config moves next to the unit-test project and drops test-projects; run from\nthere, Stryker is in project mode and `project` picks the source project by\nfile name. Thresholds unchanged (break 70).\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T07:54:40-05:00",
          "tree_id": "add6168421bdc7ccb9c47758a114315b918cf08d",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/cc3c8b4bb61e041ff3aa99bd7dcc874b2d4e8b9b"
        },
        "date": 1794489188197,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6704703.666666667,
            "unit": "ns",
            "range": "± 61962.67499336462"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 49950772.833333336,
            "unit": "ns",
            "range": "± 2390589.758244884"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 7010743.5,
            "unit": "ns",
            "range": "± 567745.5054361945"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 49612848.5,
            "unit": "ns",
            "range": "± 12895301.136522403"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11998044.333333334,
            "unit": "ns",
            "range": "± 7120041.742882294"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 55277234.666666664,
            "unit": "ns",
            "range": "± 6744127.81288999"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 125552776.83333333,
            "unit": "ns",
            "range": "± 48146954.643015444"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 344891983.1666667,
            "unit": "ns",
            "range": "± 241817238.35705864"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "453f679050b3b497e156e84c2881b999ee334263",
          "message": "ci(stryker): adopt the template workflow and pin dotnet-stryker 5.1.0 in the tool manifest (#514)\n\nThe old workflow installed the latest global dotnet-stryker and, with no root\nstryker-config.json, ran Stryker with defaults in every tests/**/*Test*.csproj\nfolder. The template workflow restores the pinned tool from\n.config/dotnet-tools.json, runs the root config and every\ntests/**/stryker-config.json from its own directory, gates pull requests that\ntouch src/ or tests/, and picks ubuntu-latest when every config pins a modern\ntarget framework and no project targets .NET Framework.\n\nProtected files only (Protected Files Guard); the config move that this\nworkflow needs is a separate pull request.\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T09:09:32-05:00",
          "tree_id": "a456e3659fc1a6f54f5cc3aee8907c4bc21e0e88",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/453f679050b3b497e156e84c2881b999ee334263"
        },
        "date": 1794493123101,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3593944,
            "unit": "ns",
            "range": "± 84183.88259637351"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 21948196.666666668,
            "unit": "ns",
            "range": "± 2035129.1064923457"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 5045336.5,
            "unit": "ns",
            "range": "± 596180.1254285487"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 28449905,
            "unit": "ns",
            "range": "± 549236.0515543385"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8746859.166666666,
            "unit": "ns",
            "range": "± 6060170.329859577"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 28885466.333333332,
            "unit": "ns",
            "range": "± 239906.72367679348"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 54991934.166666664,
            "unit": "ns",
            "range": "± 66775231.58675396"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 149498285.33333334,
            "unit": "ns",
            "range": "± 54682422.1856104"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ed3e0db1a65630e794bc8c96bd3685b3060b7b01",
          "message": "Bump the dotnet-dependencies group with 17 updates (#512)\n\nBumps dotnet-reportgenerator-globaltool from 5.5.11 to 5.5.12\nBumps FsCheck.Xunit from 3.5.0 to 3.6.0\nBumps Meziantou.Analyzer from 3.0.315 to 3.0.320\nBumps Microsoft.AspNetCore.Identity.EntityFrameworkCore from 10.0.13 to 10.0.14\nBumps Microsoft.Bcl.TimeProvider from 10.0.13 to 10.0.14\nBumps Microsoft.EntityFrameworkCore.Design from 10.0.13 to 10.0.14\nBumps Microsoft.EntityFrameworkCore.Tasks from 10.0.13 to 10.0.14\nBumps Microsoft.Extensions.DependencyInjection.Abstractions from 10.0.13 to 10.0.14\nBumps Microsoft.Extensions.Hosting from 10.0.13 to 10.0.14\nBumps Microsoft.Extensions.Logging.Abstractions from 10.0.13 to 10.0.14\nBumps Microsoft.SourceLink.GitHub from 10.0.402 to 10.0.403\nBumps System.Security.Cryptography.Pkcs to 10.0.14\nBumps System.Security.Cryptography.Xml from 10.0.13 to 10.0.14\nBumps Testcontainers.Db2 from 4.15.0 to 4.16.0\nBumps Testcontainers.MsSql from 4.15.0 to 4.16.0\nBumps Testcontainers.Oracle from 4.15.0 to 4.16.0\nBumps Testcontainers.PostgreSql from 4.15.0 to 4.16.0\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.5.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: FsCheck.Xunit\n  dependency-version: 3.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: FsCheck.Xunit\n  dependency-version: 3.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.320\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.AspNetCore.Identity.EntityFrameworkCore\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Bcl.TimeProvider\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.EntityFrameworkCore.Design\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.EntityFrameworkCore.Tasks\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection.Abstractions\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Hosting\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 10.0.403\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Xml\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.Db2\n  dependency-version: 4.16.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.MsSql\n  dependency-version: 4.16.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.MsSql\n  dependency-version: 4.16.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.Oracle\n  dependency-version: 4.16.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.PostgreSql\n  dependency-version: 4.16.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-12T09:50:23-05:00",
          "tree_id": "8b88d0f77190f8fdab93a97c54b68af139bf37e7",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/ed3e0db1a65630e794bc8c96bd3685b3060b7b01"
        },
        "date": 1794496237729,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3850521.5,
            "unit": "ns",
            "range": "± 152524.88309452985"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 23412642.333333332,
            "unit": "ns",
            "range": "± 1948335.3211396476"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 5218871.166666667,
            "unit": "ns",
            "range": "± 326118.9241033604"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 33915716.333333336,
            "unit": "ns",
            "range": "± 1097750.5333710082"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8676733.666666666,
            "unit": "ns",
            "range": "± 5796847.456907619"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 32476275,
            "unit": "ns",
            "range": "± 279342.8651800507"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 34769276.166666664,
            "unit": "ns",
            "range": "± 19328231.05981715"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 379147093.1666667,
            "unit": "ns",
            "range": "± 244945073.8670149"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5ff1764193f00073891b3f8c65cb811d4c669c10",
          "message": "chore(deps): Bump the github-actions group across 1 directory with 4 updates (#511)\n\nBumps the github-actions group with 4 updates in the / directory: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [actions/setup-dotnet](https://github.com/actions/setup-dotnet), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `actions/setup-dotnet` from 6.0.0 to 6.1.0\n- [Release notes](https://github.com/actions/setup-dotnet/releases)\n- [Commits](https://github.com/actions/setup-dotnet/compare/v6...0f4a354dd5547a28c70b7853dbd95d5b67886e73)\n\nUpdates `github/codeql-action/init` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `github/codeql-action/analyze` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-dotnet\n  dependency-version: 6.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-12T11:30:14-05:00",
          "tree_id": "145f1a83d54d920e3fef461d85d8d250f9cb747e",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/5ff1764193f00073891b3f8c65cb811d4c669c10"
        },
        "date": 1794502310476,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 2021748.3333333333,
            "unit": "ns",
            "range": "± 21042.728490700378"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 11633503.333333334,
            "unit": "ns",
            "range": "± 982429.5124131468"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4327716.666666667,
            "unit": "ns",
            "range": "± 98907.76249280605"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 22911551,
            "unit": "ns",
            "range": "± 656571.7902857234"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 6594510.333333333,
            "unit": "ns",
            "range": "± 4950708.328660893"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 21746200.166666668,
            "unit": "ns",
            "range": "± 601347.3501873383"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 24213624.666666668,
            "unit": "ns",
            "range": "± 1630499.8547029477"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 57669491.333333336,
            "unit": "ns",
            "range": "± 4433349.122399942"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "48992e6b8cacd10eb3f1e70e630e06d5de0f155d",
          "message": "build: pin the .NET SDK to the 10.0 major in global.json (#517)\n\nUbuntu runner image 20261111.196 preinstalls SDK 11.0.100. Without a\nglobal.json the build takes the newest installed SDK, so Linux and Windows\ncan compile with different SDKs (cross-OS reproducible-build mismatch seen on\nEtl-DbClient main 07871c1). Pin the 10.0 major with latestFeature roll-forward,\nas the fleet reproducible-builds standard specifies.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T13:52:27-05:00",
          "tree_id": "6d8d9d0f205e7a69f0c9fca30a0e81fa14fe7364",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/48992e6b8cacd10eb3f1e70e630e06d5de0f155d"
        },
        "date": 1794511244759,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 1990770,
            "unit": "ns",
            "range": "± 31590.831090681993"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 11795036,
            "unit": "ns",
            "range": "± 1042540.1286454158"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 5107440,
            "unit": "ns",
            "range": "± 312782.40447154315"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 23153384.333333332,
            "unit": "ns",
            "range": "± 447493.90361247753"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7737620.333333333,
            "unit": "ns",
            "range": "± 5385396.002607824"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 25408404.166666668,
            "unit": "ns",
            "range": "± 865886.2338046109"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 14606223.5,
            "unit": "ns",
            "range": "± 850985.6784787861"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 349734372,
            "unit": "ns",
            "range": "± 386034493.1485838"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c2a66af548dbefca0bec579e6dcb1a8c6520d60d",
          "message": "ci: drop the retired vNext trigger from aot-smoke and cross-platform-differential (#520)\n\nBoth now run on pull requests into main and on manual dispatch only.\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-13T22:32:58-05:00",
          "tree_id": "b991ad6659269f3417876e0b1b3b0d52a7ec38ff",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/c2a66af548dbefca0bec579e6dcb1a8c6520d60d"
        },
        "date": 1794627665068,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 1802992.3333333333,
            "unit": "ns",
            "range": "± 14775.28802877742"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 10622717.5,
            "unit": "ns",
            "range": "± 973595.8473160205"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4160876,
            "unit": "ns",
            "range": "± 269404.60023355205"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 21795488.333333332,
            "unit": "ns",
            "range": "± 433831.1664764685"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 6038730.166666667,
            "unit": "ns",
            "range": "± 4598865.72859573"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 21771533.166666668,
            "unit": "ns",
            "range": "± 493188.0034675756"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 10947473.333333334,
            "unit": "ns",
            "range": "± 165075.37224653873"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 49886198.166666664,
            "unit": "ns",
            "range": "± 2921840.855259289"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "685938e3f8cd0b9dc81ecbd0351c0c548bd459ca",
          "message": "ci(shadow): re-measure once before failing on a regression (#519)\n\nThe nightly shadow run fails on a single measurement. Run 43414275799\n(2026-11-13) flagged ConcurrentSaves20 +48% with allocations flat, and\nthree manual dispatches afterwards all passed. On a first alert, re-measure\nbaseline then current once and fail only if the re-run alerts as well.\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-13T23:07:03-05:00",
          "tree_id": "a9befecbd49b4a37e116a81f7d4f850154b51ec9",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/685938e3f8cd0b9dc81ecbd0351c0c548bd459ca"
        },
        "date": 1794629772510,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 7169063.166666667,
            "unit": "ns",
            "range": "± 144956.0258227761"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 51209355.5,
            "unit": "ns",
            "range": "± 2266669.8595393198"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 7434246.833333333,
            "unit": "ns",
            "range": "± 192829.74498332286"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 41913178.833333336,
            "unit": "ns",
            "range": "± 338660.95465278154"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12787511.333333334,
            "unit": "ns",
            "range": "± 7479469.622394447"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 60822982,
            "unit": "ns",
            "range": "± 4153077.309222524"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 75463638.83333333,
            "unit": "ns",
            "range": "± 22539710.667709056"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 341279313,
            "unit": "ns",
            "range": "± 216247384.37816447"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "38f6b76210ec807d4170a179ecebdd08659cd80e",
          "message": "fix(deps): lift OpenTelemetry to 1.45.2 / 0.66b2 in the semgrep lock (#527)\n\nopentelemetry-api 1.45.1 has GHSA-mf5v-w3w3-f6cg (Dependabot alerts 48\nand 49, fixed in 1.45.2). Raise the override floor for the family and\nrecompile semgrep.txt with the uv command in its header, upgrading only\nthe opentelemetry-* packages.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T07:36:06-05:00",
          "tree_id": "76c279bc821241503553c024de0fac7bd1af45a3",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/38f6b76210ec807d4170a179ecebdd08659cd80e"
        },
        "date": 1794660200844,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 2710928.5,
            "unit": "ns",
            "range": "± 57493.33710091979"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 15789554.833333334,
            "unit": "ns",
            "range": "± 877285.3264299667"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4705644.833333333,
            "unit": "ns",
            "range": "± 66853.49138476863"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 28354581.5,
            "unit": "ns",
            "range": "± 727818.4624726141"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7382342.333333333,
            "unit": "ns",
            "range": "± 5348174.816388703"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 25649739,
            "unit": "ns",
            "range": "± 653231.2450610427"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 12798982.833333334,
            "unit": "ns",
            "range": "± 430819.65154381405"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 66546943.333333336,
            "unit": "ns",
            "range": "± 8908131.50953225"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d0cf118da1be7657ae19456883017a4c949481cd",
          "message": "docs: refresh the reproducible-build verifier for the SDK pin and copyright (#530)\n\nThe verifier said there was no global.json; #517 added one. Say what it\npins, that tags up to v0.4.1 predate it, how the copyright year behaves,\nand add the gh attestation verify step for the provenance attestation.\n\nRefs #507\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T08:11:39-05:00",
          "tree_id": "047d218f8bb9eb7deb69535c16a3fa9c3c257824",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/d0cf118da1be7657ae19456883017a4c949481cd"
        },
        "date": 1794663167709,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3405330.6666666665,
            "unit": "ns",
            "range": "± 20123.13649343296"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 20250353.833333332,
            "unit": "ns",
            "range": "± 1168480.6324609465"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 7025310.5,
            "unit": "ns",
            "range": "± 173624.75932884688"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 34048686.166666664,
            "unit": "ns",
            "range": "± 918001.3112988092"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 9412805.833333334,
            "unit": "ns",
            "range": "± 6692657.399300097"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 33947278.333333336,
            "unit": "ns",
            "range": "± 1383517.6327428333"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 22529573.333333332,
            "unit": "ns",
            "range": "± 888463.1028468956"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 145922162,
            "unit": "ns",
            "range": "± 40979410.7434559"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3ecad13eb2dbce96630946bb7f45e83a84325272",
          "message": "ci: pre-pull the Db2 image with retries before the Docker test suites (#508)\n\nDb2AuditTests failed on the last two push runs of Integration Tests (c1a5e34 and\nfe44cd1): Testcontainers' own pull of icr.io/db2_community/db2 retries three\ntimes a couple of seconds apart and then gives up on 'Get https://icr.io/v2/:\nClient.Timeout exceeded'. Pull the image in a step of its own, five attempts\nwith a growing back-off, in integration.yaml and in the Stage 1 job of pr.yaml,\nthe two jobs that run the Docker suites. The image name is read from\nDb2Fixture.cs so the workflow cannot drift from the tests. A pull that still\nfails fails the job; nothing is skipped.\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T19:37:49-05:00",
          "tree_id": "25cde59133e665208523b62b0ad6ade73e5ae7a9",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/3ecad13eb2dbce96630946bb7f45e83a84325272"
        },
        "date": 1794703569500,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3650966.5,
            "unit": "ns",
            "range": "± 87950.79584062898"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 21965443.5,
            "unit": "ns",
            "range": "± 1963073.460401062"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4709397.833333333,
            "unit": "ns",
            "range": "± 107722.44614904237"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 30570721.833333332,
            "unit": "ns",
            "range": "± 2600967.2682679677"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7908539,
            "unit": "ns",
            "range": "± 5273395.2431928525"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 29966888.333333332,
            "unit": "ns",
            "range": "± 139776.27643607242"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 15746343,
            "unit": "ns",
            "range": "± 380542.2672069425"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 230372796.33333334,
            "unit": "ns",
            "range": "± 190262707.97972187"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "08fb302ff602b7defca3bffb3e414a643b5be4e9",
          "message": "ci(benchmarks): retry the SQLite trend check once before failing the run (#509)\n\nThe push-to-main SQLite trend gate failed 4 of 13 runs this week (11-02, 11-06,\n11-07, 11-08). The unaudited baselines slowed as much as the audited benchmarks\nand the commits in between only touched docs, examples and templates, which\npoints at shared-runner noise (#404 records the same pattern twice before).\n\nThe action stores its data point before it evaluates the alert, so a plain\nrerun would compare against the noisy point and pass on a real regression.\nCheck attempt 1 with auto-push off, discard the local gh-pages commit, re-run\nthe benchmark only if it alerted, and store the run that decides the outcome.\nTwo alerts in a row still fail the run and file the tracking issue.\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T20:09:59-05:00",
          "tree_id": "f0aac5dbace3e00bfb06925cdf5e53e2d3746ba1",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/08fb302ff602b7defca3bffb3e414a643b5be4e9"
        },
        "date": 1794705563487,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3849876.1666666665,
            "unit": "ns",
            "range": "± 72267.27518270863"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 22880069,
            "unit": "ns",
            "range": "± 1761243.8752146165"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 5670689,
            "unit": "ns",
            "range": "± 697732.2024222474"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 48364519.666666664,
            "unit": "ns",
            "range": "± 14847386.406703785"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11440781.333333334,
            "unit": "ns",
            "range": "± 8487294.433677986"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 34331218.333333336,
            "unit": "ns",
            "range": "± 1531019.6994664483"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 18638585.666666668,
            "unit": "ns",
            "range": "± 162748.59030521073"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 369285885.8333333,
            "unit": "ns",
            "range": "± 376053187.75050676"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9e5db5373fa90dd2b6e52f84e98e7245e325a2b2",
          "message": "Bump the dotnet-dependencies group with 11 updates (#535)\n\nBumps Meziantou.Analyzer from 3.0.320 to 3.0.322\nBumps Microsoft.AspNetCore.Identity.EntityFrameworkCore from 10.0.14 to 10.0.15\nBumps Microsoft.Bcl.TimeProvider from 10.0.14 to 11.0.0\nBumps Microsoft.EntityFrameworkCore.Design from 10.0.14 to 10.0.15\nBumps Microsoft.EntityFrameworkCore.Tasks from 10.0.14 to 11.0.0\nBumps Microsoft.Extensions.DependencyInjection.Abstractions from 10.0.14 to 11.0.0\nBumps Microsoft.Extensions.Hosting from 10.0.14 to 11.0.0\nBumps Microsoft.Extensions.Logging.Abstractions from 10.0.14 to 11.0.0\nBumps Microsoft.SourceLink.GitHub from 10.0.403 to 11.0.100\nBumps System.Security.Cryptography.Pkcs from 10.0.14 to 11.0.0\nBumps System.Security.Cryptography.Xml from 10.0.14 to 11.0.0\n\n---\nupdated-dependencies:\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.322\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.AspNetCore.Identity.EntityFrameworkCore\n  dependency-version: 10.0.15\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Bcl.TimeProvider\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.EntityFrameworkCore.Design\n  dependency-version: 10.0.15\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.EntityFrameworkCore.Tasks\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection.Abstractions\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Hosting\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 11.0.100\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Xml\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-18T21:25:54-05:00",
          "tree_id": "be8118712d88bd753e6547a6b7d3ec88404eb079",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/9e5db5373fa90dd2b6e52f84e98e7245e325a2b2"
        },
        "date": 1795055587168,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 1740901.5,
            "unit": "ns",
            "range": "± 29766.230211432554"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 10386326,
            "unit": "ns",
            "range": "± 809376.673222672"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 3505933.3333333335,
            "unit": "ns",
            "range": "± 133938.2056036788"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 20261333.333333332,
            "unit": "ns",
            "range": "± 216987.5070282465"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 5649269.666666667,
            "unit": "ns",
            "range": "± 4182943.637900747"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 20314152,
            "unit": "ns",
            "range": "± 59263.44326817334"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 10286254.833333334,
            "unit": "ns",
            "range": "± 141390.13255646"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 45506551.666666664,
            "unit": "ns",
            "range": "± 2983631.761662342"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1eea8c8c494411595215fb8489d550825eaecd0c",
          "message": "ci: install the .NET 11.0.x SDK and keep net11.0 in every test stage (#536)\n\nSync of repo-template#831 for #513: 11.0.x beside 10.0.x in every\nactions/setup-dotnet step (26 steps in 20 workflows, including this\nrepository's own coverage, coyote, fuzz, integration, shadow and\nsourcelink-stepinto workflows), and 11\\.0 in the 7 pr.yaml TFM filters\nand the scripts/build-pr.ps1 Stage 2 mirror, so a net11.0 TFM is not\nfiltered out silently. Job names unchanged (they are required checks).\nglobal.json still pins the 10.0 SDK, so builds keep using SDK 10 until\nthe net11.0 PR stacked on this one moves the pin.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-20T18:53:34-05:00",
          "tree_id": "f5835eb9c48c6f1c47ab761453aaa6744a1dab9c",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/1eea8c8c494411595215fb8489d550825eaecd0c"
        },
        "date": 1795219242585,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 1775197.5,
            "unit": "ns",
            "range": "± 45179.56959733016"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 10440929.666666666,
            "unit": "ns",
            "range": "± 830661.2893937777"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 3588680.3333333335,
            "unit": "ns",
            "range": "± 97740.4993865559"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 23730757.666666668,
            "unit": "ns",
            "range": "± 4779303.260114003"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 5583681.666666667,
            "unit": "ns",
            "range": "± 4068249.9592173947"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 20439571.333333332,
            "unit": "ns",
            "range": "± 234325.28831804162"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 10407217.5,
            "unit": "ns",
            "range": "± 260186.34721483753"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 42364719.333333336,
            "unit": "ns",
            "range": "± 478719.7544183166"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b2f45cc1431c56cc3a57538b403b26d643fc599a",
          "message": "build: add net11.0 to the packages, Tests.Unit and Tests.Smoke (#537)\n\n* ci: install the .NET 11.0.x SDK and keep net11.0 in every test stage\n\nSync of repo-template#831 for #513: 11.0.x beside 10.0.x in every\nactions/setup-dotnet step (26 steps in 20 workflows, including this\nrepository's own coverage, coyote, fuzz, integration, shadow and\nsourcelink-stepinto workflows), and 11\\.0 in the 7 pr.yaml TFM filters\nand the scripts/build-pr.ps1 Stage 2 mirror, so a net11.0 TFM is not\nfiltered out silently. Job names unchanged (they are required checks).\nglobal.json still pins the 10.0 SDK, so builds keep using SDK 10 until\nthe net11.0 PR stacked on this one moves the pin.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* build: add net11.0 to the packages, Tests.Unit and Tests.Smoke\n\n#513: net11.0 after net10.0 in the four src projects and in Tests.Unit\nand Tests.Smoke (TargetFrameworks kept on one line). The net11.0 slot\ntakes the same package group as net10.0 (EF Core 10.x, Npgsql EF 10.x,\nxunit runner 3.x): EF Core 11.0.0 is out, but Npgsql's EF Core 11\nprovider is still rc.3 and Pomelo has no 11.x, so EF 10 keeps every\nprovider on one EF major. global.json moves to the 11.0.100 SDK\n(latestFeature), which net11.0 needs. Feature changelog fragment added;\nthe version bump happens at release cut.\n\nNeeds the CI SDK change below it (merge that first).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs(readme): list net11.0 in the per-package target frameworks\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T15:04:09-05:00",
          "tree_id": "18e5cee2b2e19bd6367b0f2b3d451f8d5b01572c",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b2f45cc1431c56cc3a57538b403b26d643fc599a"
        },
        "date": 1795291974205,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6680193.666666667,
            "unit": "ns",
            "range": "± 31892.467548518933"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 44110565.333333336,
            "unit": "ns",
            "range": "± 5730926.681183622"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6401149.166666667,
            "unit": "ns",
            "range": "± 194129.11367008643"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 44602990.666666664,
            "unit": "ns",
            "range": "± 11177161.781853404"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11376152.666666666,
            "unit": "ns",
            "range": "± 6773478.241756176"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 48257278.333333336,
            "unit": "ns",
            "range": "± 1241050.2534709596"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 24325566,
            "unit": "ns",
            "range": "± 948575.6713979122"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 561263578,
            "unit": "ns",
            "range": "± 778033080.0060377"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cb92b98bdc576e931531fab43c8ab0ee18c91e5e",
          "message": "docs: describe the canonical reproducible-build gate in the verifier doc (#543)\n\n#507: docs/REPRODUCIBLE-BUILD.md described the old hand-edited workflow\n(build on Ubuntu and Windows, gate on cross-OS identity). State what the\ncanonical workflow does: same-commit double pack on Ubuntu gates\n(.dll/.pdb byte-identical, packages entry by entry), Windows reports.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T15:46:46-05:00",
          "tree_id": "cf1c3f0973a17c030bf15414d48f479018d1956d",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/cb92b98bdc576e931531fab43c8ab0ee18c91e5e"
        },
        "date": 1795294596568,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3519753.8333333335,
            "unit": "ns",
            "range": "± 74117.67209197367"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 20943555.166666668,
            "unit": "ns",
            "range": "± 1060179.139884545"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6739255,
            "unit": "ns",
            "range": "± 152583.02537635044"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 47877953.333333336,
            "unit": "ns",
            "range": "± 14331270.339565378"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 9689768.833333334,
            "unit": "ns",
            "range": "± 7031824.545884043"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 35166630.166666664,
            "unit": "ns",
            "range": "± 459294.8442845111"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 24975276,
            "unit": "ns",
            "range": "± 1017722.1765142981"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 145362774.33333334,
            "unit": "ns",
            "range": "± 40949443.88015005"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "25f06fcf8100787cff9b8030f52acee137225c3c",
          "message": "docs(readme): state the five-leg test matrix and per-leg TFM rule (#541)\n\n#510: the README test-matrix line from the fleet standard, adapted to\nthis repository (Docker-backed integration suites run on linux-x64 only;\nno .NET Framework TFM here).\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-22T18:52:49-05:00",
          "tree_id": "f10ae4b5411b21d4247301db6fd4000416d3748a",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/25f06fcf8100787cff9b8030f52acee137225c3c"
        },
        "date": 1795392518415,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 2654893,
            "unit": "ns",
            "range": "± 31272.683863077695"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 15871100.666666666,
            "unit": "ns",
            "range": "± 781580.8205658154"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4994828,
            "unit": "ns",
            "range": "± 663603.3307903148"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 28553625,
            "unit": "ns",
            "range": "± 216439.61306332072"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7285945.166666667,
            "unit": "ns",
            "range": "± 5205021.790047601"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 25819997.666666668,
            "unit": "ns",
            "range": "± 521903.3810412932"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 12536423.666666666,
            "unit": "ns",
            "range": "± 811456.6009654079"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 67773693.5,
            "unit": "ns",
            "range": "± 9579223.256339941"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b160d0828cc2f6ea6f1c9b3621e9724f1302858e",
          "message": "docs(adr): put the process record at 0000 (#548)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-23T18:49:55-05:00",
          "tree_id": "038a93ce2b10a98f6299c5ef5ac938c4e7f3c520",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b160d0828cc2f6ea6f1c9b3621e9724f1302858e"
        },
        "date": 1795478340361,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3721666.3333333335,
            "unit": "ns",
            "range": "± 47923.947847953146"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 22062356,
            "unit": "ns",
            "range": "± 1890782.5840460875"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4697592.666666667,
            "unit": "ns",
            "range": "± 120433.06453932547"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 31654119,
            "unit": "ns",
            "range": "± 658356.0555087194"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8174431,
            "unit": "ns",
            "range": "± 5520042.87231612"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 30272222.833333332,
            "unit": "ns",
            "range": "± 290707.4285434298"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 20677079,
            "unit": "ns",
            "range": "± 2021891.295384596"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 254355617.5,
            "unit": "ns",
            "range": "± 200618047.41176578"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "573d6f6d791bdd73ccd494c9c9fbb997e196bec7",
          "message": "test: match doc-example type declarations without a wall-clock regex timeout (#551)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-25T08:16:29-05:00",
          "tree_id": "c5531b4156d9173c6f1a9c34f1053784b360c1e1",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/573d6f6d791bdd73ccd494c9c9fbb997e196bec7"
        },
        "date": 1795613090262,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 5142589.5,
            "unit": "ns",
            "range": "± 121242.07667307583"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 30482730.5,
            "unit": "ns",
            "range": "± 1552302.576561348"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6217687.666666667,
            "unit": "ns",
            "range": "± 86465.56607883473"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 38061380.166666664,
            "unit": "ns",
            "range": "± 960266.9077773811"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 10264692,
            "unit": "ns",
            "range": "± 6556772.155192522"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 46356080.333333336,
            "unit": "ns",
            "range": "± 3258199.9671845394"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 23797492.666666668,
            "unit": "ns",
            "range": "± 1294908.6715244954"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 234067709.16666666,
            "unit": "ns",
            "range": "± 88631176.02483496"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "30b212eed33daf241d8b21758b45a796d6411c3a",
          "message": "fix(deps): override wcmatch to >=11.2 (GHSA-53pm-wgxf-c6qf) (#552)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-25T09:02:48-05:00",
          "tree_id": "9b1b54127c2ff11e468fe79bdd15aca15d9eba08",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/30b212eed33daf241d8b21758b45a796d6411c3a"
        },
        "date": 1795615891435,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 2966225.8333333335,
            "unit": "ns",
            "range": "± 123598.0377123089"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 17653704.666666668,
            "unit": "ns",
            "range": "± 1203131.5545576606"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 5617205,
            "unit": "ns",
            "range": "± 119114.09711700794"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 32446207.666666668,
            "unit": "ns",
            "range": "± 685926.2276982368"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8138563.166666667,
            "unit": "ns",
            "range": "± 5870711.073993536"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 31608707.666666668,
            "unit": "ns",
            "range": "± 1207873.3243839494"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 20138627.333333332,
            "unit": "ns",
            "range": "± 243802.34276219195"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 79919464,
            "unit": "ns",
            "range": "± 4939879.05990005"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0c5632ac36d9a96326532a1e3066bebb8fa08aaa",
          "message": "build(deps): Bump the github-actions group with 2 updates (#549)\n\nBumps the github-actions group with 2 updates: [actions/setup-go](https://github.com/actions/setup-go) and [danielpalme/ReportGenerator-GitHub-Action](https://github.com/danielpalme/reportgenerator-github-action).\n\n\nUpdates `actions/setup-go` from 7.0.0 to 7.1.0\n- [Release notes](https://github.com/actions/setup-go/releases)\n- [Commits](https://github.com/actions/setup-go/compare/b7ad1dad31e06c5925ef5d2fc7ad053ef454303e...d8cbb8045d7f43706b9177cceb36c1f91a6644d5)\n\nUpdates `danielpalme/ReportGenerator-GitHub-Action` from 5.5.12 to 5.6.0\n- [Release notes](https://github.com/danielpalme/reportgenerator-github-action/releases)\n- [Commits](https://github.com/danielpalme/reportgenerator-github-action/compare/861674232075b2c6bd1405a04c4bb9b150653e81...5f3701a41d14548c9b8e575a5c235230e515cbc0)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-go\n  dependency-version: 7.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: danielpalme/ReportGenerator-GitHub-Action\n  dependency-version: 5.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-27T08:13:30-05:00",
          "tree_id": "44af3e2942ff6c66b91e1ba09788bae8b15e2289",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/0c5632ac36d9a96326532a1e3066bebb8fa08aaa"
        },
        "date": 1795785826609,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3751467.5,
            "unit": "ns",
            "range": "± 77933.0571452192"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 24876360.666666668,
            "unit": "ns",
            "range": "± 1307772.8402724739"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6143407.833333333,
            "unit": "ns",
            "range": "± 334872.67823657"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 37417018.333333336,
            "unit": "ns",
            "range": "± 12303786.510226732"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 9087692.5,
            "unit": "ns",
            "range": "± 6540179.086687076"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 39186483,
            "unit": "ns",
            "range": "± 12825209.598729644"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 122292770.16666667,
            "unit": "ns",
            "range": "± 48429087.85672439"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 79358398.33333333,
            "unit": "ns",
            "range": "± 7913847.039318256"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1b495c5be33062516650f27182afb840768e0e0a",
          "message": "Bump the dotnet-dependencies group with 15 updates (#550)\n\nBumps coverlet.collector from 10.1.0 to 10.1.1\nBumps dotnet-reportgenerator-globaltool from 5.5.12 to 5.6.0\nBumps Meziantou.Analyzer from 3.0.322 to 3.0.341\nBumps Microsoft.CodeAnalysis.CSharp from 5.9.0 to 5.12.0\nBumps Microsoft.CodeAnalysis.CSharp.Workspaces from 5.9.0 to 5.12.0\nBumps Microsoft.CodeAnalysis.Workspaces.MSBuild from 5.9.0 to 5.12.0\nBumps microsoft.cst.devskim.cli from 1.0.100 to 1.0.103\nBumps Microsoft.Data.SqlClient from 7.1.1 to 7.1.2\nBumps MySqlConnector from 2.6.2 to 3.0.0\nBumps SonarAnalyzer.CSharp from 10.35.0.4138 to 10.36.0.15337\nBumps Testcontainers.Db2 from 4.16.0 to 4.17.0\nBumps Testcontainers.MsSql from 4.16.0 to 4.17.0\nBumps Testcontainers.MySql from 4.16.0 to 4.17.0\nBumps Testcontainers.Oracle from 4.16.0 to 4.17.0\nBumps Testcontainers.PostgreSql from 4.16.0 to 4.17.0\n\n---\nupdated-dependencies:\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.341\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.CodeAnalysis.CSharp\n  dependency-version: 5.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.CodeAnalysis.CSharp.Workspaces\n  dependency-version: 5.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.CodeAnalysis.Workspaces.MSBuild\n  dependency-version: 5.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: microsoft.cst.devskim.cli\n  dependency-version: 1.0.103\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Data.SqlClient\n  dependency-version: 7.1.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: MySqlConnector\n  dependency-version: 3.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: MySqlConnector\n  dependency-version: 3.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: MySqlConnector\n  dependency-version: 3.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.36.0.15337\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.Db2\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.Db2\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.MsSql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.MsSql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.MsSql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.MsSql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.MySql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.MySql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.MySql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.Oracle\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.Oracle\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.PostgreSql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.PostgreSql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.PostgreSql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.PostgreSql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-27T09:55:21-05:00",
          "tree_id": "b6f2b081fdc8f62b824a585b6c14646859fcf5a4",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/1b495c5be33062516650f27182afb840768e0e0a"
        },
        "date": 1795791921284,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3545924,
            "unit": "ns",
            "range": "± 78572.65557431542"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 22375985.333333332,
            "unit": "ns",
            "range": "± 2000146.1457729365"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4858006.666666667,
            "unit": "ns",
            "range": "± 108301.73651577953"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 29722383.666666668,
            "unit": "ns",
            "range": "± 2559104.1600068435"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8830631.666666666,
            "unit": "ns",
            "range": "± 6059750.464718026"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 30634694,
            "unit": "ns",
            "range": "± 390799.61231684964"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 17980937.666666668,
            "unit": "ns",
            "range": "± 908658.0731971369"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 97200666.33333333,
            "unit": "ns",
            "range": "± 12254135.809890974"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1d7c0984fa11de84531f725bbbfd0c76b05455d4",
          "message": "ci: skip projects whose IsTestProject is explicitly false (release.yaml, pr.yaml Stages 1-3) (#554)\n\n* ci(release): skip projects whose IsTestProject is explicitly false\n\nThe release test loop ran `dotnet test` on every project under tests/. That\nis a no-op for the AotSmoke console apps, but a *.Tests.Aot project on\nxunit.v3.aot is a Microsoft.Testing.Platform app, and on the .NET 10 SDK the\nVSTest target fails it (\"Testing with VSTest target is no longer\nsupported\"). Skip a project when MSBuild evaluates IsTestProject to false,\nlike pr.yaml and build-pr.ps1 already do. An empty value still runs.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(pr): skip test projects whose IsTestProject is explicitly false in Stages 1-3\n\nStages 4 and 5 already skip a project under ./tests that sets\n<IsTestProject>false</IsTestProject> and fail one with neither that\nopt-out nor Microsoft.NET.Test.Sdk. Stages 1-3 did neither, so\n`dotnet test` ran on the Tests.Aot console app (#555), which\nMicrosoft.Testing.Platform refuses on the .NET 10 SDK. Stages 1 and 3\nget the Stage 4 bash block and Stage 2 gets repo-template's pwsh block.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-28T09:52:34-05:00",
          "tree_id": "57f0173ad10b9e3fbaf8cca5013f50bc77b6f364",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/1d7c0984fa11de84531f725bbbfd0c76b05455d4"
        },
        "date": 1795878001674,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 1786680.6666666667,
            "unit": "ns",
            "range": "± 26005.536186230296"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 10764541.166666666,
            "unit": "ns",
            "range": "± 1047040.5169010096"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 3460633.8333333335,
            "unit": "ns",
            "range": "± 150634.75087885043"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 20795494,
            "unit": "ns",
            "range": "± 836945.5534244746"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 5829170.5,
            "unit": "ns",
            "range": "± 4392800.129603099"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 20562361.833333332,
            "unit": "ns",
            "range": "± 483693.9595863621"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 10577612,
            "unit": "ns",
            "range": "± 412408.0308614273"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 46028475.833333336,
            "unit": "ns",
            "range": "± 1187077.4791905258"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "941816748e5a39e68f8c5642898eb47db3a103c8",
          "message": "test(aot): add Tests.Aot, a Native AOT run of the serializer unit suites (#555)\n\ntests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Aot is a net10.0 Exe on\nxunit.v3.aot that links five Tests.Unit suites (ColumnValueWriter,\nPipeDelimitedEntityKeySerializer, StringAuditValueSerializer exact format,\nserializer edge cases, globalization invariance) plus TestKit's\nInMemoryAuditValueBuffer. PublishAot=true in the project, so the canonical\naot-smoke.yaml discovers, publishes and runs it on linux-x64 and linux-arm64.\nSuites that build an EF Core model, or derive from TestKit.Xunit (xUnit v2 +\nFsCheck), are not linked; the csproj records each exclusion and why.\n\nThe EF Core library gains InternalsVisibleTo for the new assembly because\nColumnValueWriter is internal.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-28T15:18:49-05:00",
          "tree_id": "caa620bb77592d9e4af76dc3d40ac52277d57561",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/941816748e5a39e68f8c5642898eb47db3a103c8"
        },
        "date": 1795897867813,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 2760689.8333333335,
            "unit": "ns",
            "range": "± 23496.66308932682"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 15664060.666666666,
            "unit": "ns",
            "range": "± 803199.3968631533"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4785348.833333333,
            "unit": "ns",
            "range": "± 234832.2125291446"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 28765963.166666668,
            "unit": "ns",
            "range": "± 310353.88454203913"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7327062.666666667,
            "unit": "ns",
            "range": "± 5273474.768158973"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 26030536,
            "unit": "ns",
            "range": "± 658072.6799883125"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 14401907.333333334,
            "unit": "ns",
            "range": "± 232234.52036536974"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 58115639.333333336,
            "unit": "ns",
            "range": "± 763525.4815213002"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "61a225189df8b94e5657a053dad028148828785b",
          "message": "build: add net11.0 to the integration suites and the benchmarks (#556)\n\nTests.Integration, Schema.Tests.Integration and the Benchmarks project were\nthe last multi-TFM lists without net11.0 (#513). The net11.0 slot reuses the\nnet10.0 slot's EF Core 10 provider packages and Compile Remove items (the\nproviders ship net10.0 builds, which net11.0 consumes). The benchmark\nsources' `#if NET10_0` provider blocks become `#if NET10_0_OR_GREATER` so\nthe net11.0 build compiles the same providers.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-28T16:39:54-05:00",
          "tree_id": "e7a4aced581d77445f4551e1470eb07d298725c7",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/61a225189df8b94e5657a053dad028148828785b"
        },
        "date": 1795902498825,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 1797865,
            "unit": "ns",
            "range": "± 4767.585657332231"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 10838427.333333334,
            "unit": "ns",
            "range": "± 898107.352134105"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4151708.3333333335,
            "unit": "ns",
            "range": "± 356228.6057594664"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 23587098.833333332,
            "unit": "ns",
            "range": "± 2544120.8287973143"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 6570326.166666667,
            "unit": "ns",
            "range": "± 5272857.099976855"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 22082695.666666668,
            "unit": "ns",
            "range": "± 918058.5703038415"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 11036401,
            "unit": "ns",
            "range": "± 72983.05904112269"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 54185785.666666664,
            "unit": "ns",
            "range": "± 3309233.343117607"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b582bb99553bdda930e4870e869271ae3165e26",
          "message": "ci(aot): delete the EF Core AOT consumer workflow (#557)\n\nLast bridge step of the Tests.Aot conversion. The canonical aot-smoke.yaml\n(AOT smoke (linux-x64) / (linux-arm64)) now publishes and runs Tests.Aot.\nMerge only after the owner has swapped the main ruleset's required check\nfrom \"Publish & run Native AOT consumer\" to the canonical AOT smoke names;\notherwise every open PR waits on a check that never reports.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-01T11:27:39-05:00",
          "tree_id": "1a062ada44a94c15ba43d6e05f438ab8e5f43062",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/7b582bb99553bdda930e4870e869271ae3165e26"
        },
        "date": 1796143089841,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 2359706.8333333335,
            "unit": "ns",
            "range": "± 46238.46295383675"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 12226261.833333334,
            "unit": "ns",
            "range": "± 952688.3208596258"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 5578102.833333333,
            "unit": "ns",
            "range": "± 302050.27065264044"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 38908783.333333336,
            "unit": "ns",
            "range": "± 9629638.823242351"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7430612.5,
            "unit": "ns",
            "range": "± 5623132.290680791"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 22066892.833333332,
            "unit": "ns",
            "range": "± 533319.7111567631"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 11988567.5,
            "unit": "ns",
            "range": "± 539346.673459659"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 59429334.166666664,
            "unit": "ns",
            "range": "± 7718834.119887169"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5d5b47d4edb4dcc3e81952769b13dcc3378893d9",
          "message": "test(aot): delete the AotSmoke and AotSmoke.Setup harness (#558)\n\n* ci(aot): add the canonical aot-smoke.yaml beside the EF Core AOT consumer\n\nBridge step of the approved Tests.Aot conversion plan. The repository's\noriginal AOT workflow moves to aot-consumer.yaml and keeps its required\nlinux-x64 job name \"Publish & run Native AOT consumer\". Its arm64 job is\nrenamed so it no longer shares \"AOT smoke (linux-arm64)\" with the canonical\njob. aot-smoke.yaml is now repo-template's canonical copy, byte for byte.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(release): skip projects whose IsTestProject is explicitly false\n\nThe release test loop ran `dotnet test` on every project under tests/. That\nis a no-op for the AotSmoke console apps, but a *.Tests.Aot project on\nxunit.v3.aot is a Microsoft.Testing.Platform app, and on the .NET 10 SDK the\nVSTest target fails it (\"Testing with VSTest target is no longer\nsupported\"). Skip a project when MSBuild evaluates IsTestProject to false,\nlike pr.yaml and build-pr.ps1 already do. An empty value still runs.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(aot): add Tests.Aot, a Native AOT run of the serializer unit suites\n\ntests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Aot is a net10.0 Exe on\nxunit.v3.aot that links five Tests.Unit suites (ColumnValueWriter,\nPipeDelimitedEntityKeySerializer, StringAuditValueSerializer exact format,\nserializer edge cases, globalization invariance) plus TestKit's\nInMemoryAuditValueBuffer. PublishAot=true in the project, so the canonical\naot-smoke.yaml discovers, publishes and runs it on linux-x64 and linux-arm64.\nSuites that build an EF Core model, or derive from TestKit.Xunit (xUnit v2 +\nFsCheck), are not linked; the csproj records each exclusion and why.\n\nThe EF Core library gains InternalsVisibleTo for the new assembly because\nColumnValueWriter is internal.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(aot): delete the EF Core AOT consumer workflow\n\nLast bridge step of the Tests.Aot conversion. The canonical aot-smoke.yaml\n(AOT smoke (linux-x64) / (linux-arm64)) now publishes and runs Tests.Aot.\nMerge only after the owner has swapped the main ruleset's required check\nfrom \"Publish & run Native AOT consumer\" to the canonical AOT smoke names;\notherwise every open PR waits on a check that never reports.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(aot): delete the AotSmoke and AotSmoke.Setup harness\n\nTests.Aot replaces the hand-written EF Core AOT consumer (fleet standard\naot-smoke.md: no *.AotSmoke kind). Nothing references the two projects\nonce aot-consumer.yaml is gone: they leave the solution, and README,\ncopilot-instructions and build-pr.ps1's comment now name Tests.Aot.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(aot): add the canonical aot-smoke.yaml beside the EF Core AOT consumer\n\nBridge step of the approved Tests.Aot conversion plan. The repository's\noriginal AOT workflow moves to aot-consumer.yaml and keeps its required\nlinux-x64 job name \"Publish & run Native AOT consumer\". Its arm64 job is\nrenamed so it no longer shares \"AOT smoke (linux-arm64)\" with the canonical\njob. aot-smoke.yaml is now repo-template's canonical copy, byte for byte.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(release): skip projects whose IsTestProject is explicitly false\n\nThe release test loop ran `dotnet test` on every project under tests/. That\nis a no-op for the AotSmoke console apps, but a *.Tests.Aot project on\nxunit.v3.aot is a Microsoft.Testing.Platform app, and on the .NET 10 SDK the\nVSTest target fails it (\"Testing with VSTest target is no longer\nsupported\"). Skip a project when MSBuild evaluates IsTestProject to false,\nlike pr.yaml and build-pr.ps1 already do. An empty value still runs.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(aot): add Tests.Aot, a Native AOT run of the serializer unit suites\n\ntests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Aot is a net10.0 Exe on\nxunit.v3.aot that links five Tests.Unit suites (ColumnValueWriter,\nPipeDelimitedEntityKeySerializer, StringAuditValueSerializer exact format,\nserializer edge cases, globalization invariance) plus TestKit's\nInMemoryAuditValueBuffer. PublishAot=true in the project, so the canonical\naot-smoke.yaml discovers, publishes and runs it on linux-x64 and linux-arm64.\nSuites that build an EF Core model, or derive from TestKit.Xunit (xUnit v2 +\nFsCheck), are not linked; the csproj records each exclusion and why.\n\nThe EF Core library gains InternalsVisibleTo for the new assembly because\nColumnValueWriter is internal.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(aot): delete the EF Core AOT consumer workflow\n\nLast bridge step of the Tests.Aot conversion. The canonical aot-smoke.yaml\n(AOT smoke (linux-x64) / (linux-arm64)) now publishes and runs Tests.Aot.\nMerge only after the owner has swapped the main ruleset's required check\nfrom \"Publish & run Native AOT consumer\" to the canonical AOT smoke names;\notherwise every open PR waits on a check that never reports.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(aot): delete the EF Core AOT consumer workflow\n\nLast bridge step of the Tests.Aot conversion. The canonical aot-smoke.yaml\n(AOT smoke (linux-x64) / (linux-arm64)) now publishes and runs Tests.Aot.\nMerge only after the owner has swapped the main ruleset's required check\nfrom \"Publish & run Native AOT consumer\" to the canonical AOT smoke names;\notherwise every open PR waits on a check that never reports.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(build-pr): keep main's build-pr.ps1; the comment update moved to #562\n\nscripts/build-pr.ps1 is protected, so changing it here alongside the harness\ndeletion failed the Protected Files Guard. The one-line comment change is in\nits own protected-only PR, #562.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-01T13:23:58-05:00",
          "tree_id": "81fd77508d7fe9e7e73c653121bd38ec651c5a0f",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/5d5b47d4edb4dcc3e81952769b13dcc3378893d9"
        },
        "date": 1796150007858,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6633636.833333333,
            "unit": "ns",
            "range": "± 35634.381800914314"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 49895403.833333336,
            "unit": "ns",
            "range": "± 2385048.72679246"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6955956.166666667,
            "unit": "ns",
            "range": "± 212917.506566119"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 41852491.5,
            "unit": "ns",
            "range": "± 711907.1382287159"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12036844.166666666,
            "unit": "ns",
            "range": "± 7239857.148397496"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 50408752.333333336,
            "unit": "ns",
            "range": "± 1060206.598656287"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 26528832.333333332,
            "unit": "ns",
            "range": "± 2476599.793509709"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 298770813.8333333,
            "unit": "ns",
            "range": "± 142423959.7201516"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "71a72ba2e6134d4c7772313dc5b519334c3ae5e4",
          "message": "build(deps): Bump the github-actions group across 1 directory with 5 updates (#560)\n\nBumps the github-actions group with 5 updates in the / directory:\n\n| Package | From | To |\n| --- | --- | --- |\n| [github/codeql-action/upload-sarif](https://github.com/github/codeql-action) | `4.39.3` | `4.39.5` |\n| [github/codeql-action/init](https://github.com/github/codeql-action) | `4.39.3` | `4.39.5` |\n| [github/codeql-action/analyze](https://github.com/github/codeql-action) | `4.39.3` | `4.39.5` |\n| [danielpalme/ReportGenerator-GitHub-Action](https://github.com/danielpalme/reportgenerator-github-action) | `5.6.0` | `5.6.1` |\n| [ossf/scorecard-action](https://github.com/ossf/scorecard-action) | `2.5.0` | `2.6.0` |\n\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.39.3 to 4.39.5\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/33d7b85da1a04171e211befe2c739303b9a4c066...915412ff23e8b7659517e607487dbeae018f2934)\n\nUpdates `github/codeql-action/init` from 4.39.3 to 4.39.5\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/33d7b85da1a04171e211befe2c739303b9a4c066...915412ff23e8b7659517e607487dbeae018f2934)\n\nUpdates `github/codeql-action/analyze` from 4.39.3 to 4.39.5\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/33d7b85da1a04171e211befe2c739303b9a4c066...915412ff23e8b7659517e607487dbeae018f2934)\n\nUpdates `danielpalme/ReportGenerator-GitHub-Action` from 5.6.0 to 5.6.1\n- [Release notes](https://github.com/danielpalme/reportgenerator-github-action/releases)\n- [Commits](https://github.com/danielpalme/reportgenerator-github-action/compare/5f3701a41d14548c9b8e575a5c235230e515cbc0...70c37c4d588cff5bf9cf190830c6f01dfcfb884b)\n\nUpdates `ossf/scorecard-action` from 2.5.0 to 2.6.0\n- [Release notes](https://github.com/ossf/scorecard-action/releases)\n- [Changelog](https://github.com/ossf/scorecard-action/blob/main/RELEASE.md)\n- [Commits](https://github.com/ossf/scorecard-action/compare/fa7117db83c52d787ae5a89f350999701505d78e...23f22cd43608bae7a1f1fa2603d7314dee9538a5)\n\n---\nupdated-dependencies:\n- dependency-name: danielpalme/ReportGenerator-GitHub-Action\n  dependency-version: 5.6.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.5\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.5\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.5\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: ossf/scorecard-action\n  dependency-version: 2.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-12-01T14:28:09-05:00",
          "tree_id": "c2c2e342eca905c522165721bcd2893aaf07e876",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/71a72ba2e6134d4c7772313dc5b519334c3ae5e4"
        },
        "date": 1796153989798,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 7611736.5,
            "unit": "ns",
            "range": "± 519799.3985558275"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 52195121.666666664,
            "unit": "ns",
            "range": "± 775991.9478199071"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 7557304.5,
            "unit": "ns",
            "range": "± 565687.317820543"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 59748685.5,
            "unit": "ns",
            "range": "± 10515046.279395493"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 14258901,
            "unit": "ns",
            "range": "± 8114814.692225633"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 58288595.5,
            "unit": "ns",
            "range": "± 7595142.604138779"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 91311439.16666667,
            "unit": "ns",
            "range": "± 29639044.500522558"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 376197673.5,
            "unit": "ns",
            "range": "± 279374456.00920373"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1e14423ac2de1c3119d2ba70798365c5f70ebeaf",
          "message": "ci(build-pr): name Tests.Aot as the IsTestProject=false executable (#562)\n\nThe AotSmoke console apps are being deleted (#558); the comment now names the\nTests.Aot executable, which is what IsTestProject=false skips. Comment only.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-01T15:29:08-05:00",
          "tree_id": "d3ee9f1da46d045565636d8d43124c930ee7567f",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/1e14423ac2de1c3119d2ba70798365c5f70ebeaf"
        },
        "date": 1796158149005,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 2935634,
            "unit": "ns",
            "range": "± 50318.11709513781"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 16999530.833333332,
            "unit": "ns",
            "range": "± 943522.5657727182"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 5474077.333333333,
            "unit": "ns",
            "range": "± 136374.2146900701"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 33210068.166666668,
            "unit": "ns",
            "range": "± 2786837.828150453"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8188401.333333333,
            "unit": "ns",
            "range": "± 5796780.210901939"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 31630604.666666668,
            "unit": "ns",
            "range": "± 501100.8321539023"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 16975989.833333332,
            "unit": "ns",
            "range": "± 1891102.0597369496"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 79310902,
            "unit": "ns",
            "range": "± 6888296.457090316"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "00d9a0749c9d382187ba8d2acb9fa51aaa7db479",
          "message": "feat(schema): record a header's ordinal within its transaction (#480)\n\n* feat(schema): record a header's ordinal within its transaction\n\nCloses #344 once the test pass lands (see the PR; this commit is production\ncode only and 15 existing tests still pin the v1 shape).\n\nEvery header from one SaveChanges shares a TransactionId, but nothing recorded\nthe order the entities were changed in: AuditedAtUtc is captured once per save\nand is identical across the group, and HeaderId is a random Guid. A consumer\ngrouping by transaction could not show what happened first.\n\nAuditHeader.Ordinal is an int, zero-based, assigned in AuditCapture from the\norder ChangeTracker.Entries() reported the entities -- beside HeaderId, in the\nsame loop that already builds the headers.\n\nSchema version goes 1 -> 2, so this is also the first real exercise of the\nupgrade machinery from #364. The v1 -> v2 step is two operations:\n\n  AddColumnOperation    int, NOT NULL, DefaultValue 0 -- which also backfills\n                        every pre-existing row\n  CreateIndexOperation  (TransactionId, Ordinal), matching the model so an\n                        upgraded database can replay a save in order without a\n                        sort, exactly as a fresh install can\n\nThe column is deliberately NOT database-generated. A probe across SQL Server,\nPostgreSQL, MySQL and SQLite showed that marking it ValueGeneratedOnAdd is not\nportable: MySQL rejects a non-key AUTO_INCREMENT column even on a fresh CREATE\nTABLE, SQLite has no identity concept for a non-PK column so EF omits it from\nINSERTs expecting generation that never happens, and PostgreSQL backfills\nexisting rows out of insert order -- which would make history misstate the\nordering rather than merely lack it. Full matrix on #344.\n\nThe TransactionId-only index is kept rather than widened: dropping it on\nupgrade would mean reconstructing the name EF gave it at v1-install time, which\nderives from whichever header table name was configured then and is not\nrecoverable from the model now. Keeping both also means a fresh install and an\nupgrade agree.\n\nTwo things the analysers forced, both genuine:\n\n  - AuditCapture.BuildHeaders went over MA0051's 60-line limit, so the detail\n    loop moved into AddDetails. One logical step of the same loop, not a\n    reusable operation.\n  - CurrentSchemaVersion is a public const, so changing its value is an API\n    change: RS0016 + RS0017 until PublicAPI.Unshipped records the removal of\n    `= 1` and the addition of `= 2`. Worth noting that a const in a public\n    surface is inlined by downstream assemblies, so a consumer that compiled\n    against version 1 keeps seeing 1 until it recompiles. Arguably this should\n    be static readonly; not changing that here, since that is itself a binary\n    break.\n\n`dotnet build -c Release` is clean: 0 errors, 6 warnings (the pre-existing\nout-of-support net6.0 notices).\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(schema): bring the tests up to the version-2 schema\n\nThe v1 -> v2 step landed with CurrentSchemaVersion = 2, but the tests still\nassumed a fresh install is version 1, so they ran their synthetic upgrade steps\nagainst a database already at the current version.\n\n- Upgrade tests (unit and integration) now install version 1 through the real\n  migrator with the version pinned by the stub, instead of through the\n  shipping migrator.\n- Add a test pinning what the real v1 step emits (AddColumn + CreateIndex).\n- Header index test expects the fourth index (TransactionId, Ordinal).\n- Accept the two migration-script snapshots, whose only change is the Ordinal\n  column and its index.\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* test(npgsql): shift the COPY header column indexes for Ordinal\n\nNpgsqlCopyAuditBulkWriter now writes Ordinal after TransactionId, so the\nheader row indexes after it move up by one. Also asserts Ordinal at\nindex 2.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(schema): take the v2 Ordinal index name from the model\n\nThe upgrade step rebuilt EF's conventional index name, which EF truncates to\nthe provider identifier limit on a fresh install. A 40-character header table\ngave a 65-character name that MySQL rejects after the column is committed,\nleaving the database on version 1 with retries failing on the column. Read the\nprovider-normalized name from the model instead, as a fresh install does.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(schema): run the shipping v1-to-v2 upgrade against each provider\n\nInstalls, seeds, strips the database back to the version-1 shape (no Ordinal\ncolumn or index) with the provider's own generator, then runs the shipping\nmigrator. Asserts the column, the preserved rows with Ordinal 0, version 2, and\nthat the index exists under the model's name. The custom-names case uses a\n40-character header table and the provider's custom schema.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(capture): pin the header ordinal sequence on every save path\n\nContiguous 0-based ordinals in change-tracker order with a NotAudited entity\ninterleaved, a restart at 0 on the next save, and the same sequence handed to\nthe bulk writer; each for SaveChanges and SaveChangesAsync. All six fail if\nevery header is given ordinal 0.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: rename the async parameter to useAsync in AuditCaptureOrdinalTests\n\nResolves code-scanning alerts 577-580 (contextual keyword used as an identifier).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-12-01T16:57:32-05:00",
          "tree_id": "866f555d5e7f42b74729da45b3b57ba6c0c21c90",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/00d9a0749c9d382187ba8d2acb9fa51aaa7db479"
        },
        "date": 1796162763540,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 2898180.6666666665,
            "unit": "ns",
            "range": "± 33509.95428724625"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 17483102.666666668,
            "unit": "ns",
            "range": "± 906990.5746436031"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 5467119.166666667,
            "unit": "ns",
            "range": "± 80736.47208253115"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 50899511.166666664,
            "unit": "ns",
            "range": "± 7043067.014605379"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8420287.5,
            "unit": "ns",
            "range": "± 6096656.4812757"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 35785590.333333336,
            "unit": "ns",
            "range": "± 5243681.72379487"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 19989802.666666668,
            "unit": "ns",
            "range": "± 572795.4483690782"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 466224446.1666667,
            "unit": "ns",
            "range": "± 124515040.94072185"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1740ae668b0b29de5ec810001c6450f845f2d207",
          "message": "build(deps): bump reportgenerator 5.6.1, Meziantou 3.0.342, Sonar 10.37 (protected files from #561) (#565)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-01T19:49:25-05:00",
          "tree_id": "719f683d551347234cf1f18e1b7636b88300288f",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/1740ae668b0b29de5ec810001c6450f845f2d207"
        },
        "date": 1796173104441,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3883900.6666666665,
            "unit": "ns",
            "range": "± 542417.5517673938"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 22448185.166666668,
            "unit": "ns",
            "range": "± 2285381.281385741"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4958683.666666667,
            "unit": "ns",
            "range": "± 166525.51575159086"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 45109762.5,
            "unit": "ns",
            "range": "± 9899429.99834632"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7997124.833333333,
            "unit": "ns",
            "range": "± 5615653.402386612"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 30731960.833333332,
            "unit": "ns",
            "range": "± 671644.0518416979"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 19818512,
            "unit": "ns",
            "range": "± 447502.20863812504"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 344251352.3333333,
            "unit": "ns",
            "range": "± 223383841.24271083"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f3bae4d6c1c3bbeaf16e8832defbc5dd92316fe5",
          "message": "build(deps): bump test packages, Npgsql and Serilog from #561; pin the net6.0 test slot (#564)\n\nTakes the non-protected half of Dependabot PR #561: Microsoft.NET.Test.Sdk\n17.13.0 -> 18.12.0, xunit.runner.visualstudio 3.0.2 -> 4.0.1, Npgsql 10.0.4,\nSerilog.Extensions.Hosting / Serilog.Settings.Configuration 11.0.0.\n\nTest.Sdk 18.x and runner 4.x drop net6.0, which failed every #561 test job\non Tests.Unit's net6.0 slot. That slot now keeps exact [17.13.0] / [3.0.2] pins.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-01T21:24:35-05:00",
          "tree_id": "3494942fc24be22bd4a55b281359214e0616a8c9",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/f3bae4d6c1c3bbeaf16e8832defbc5dd92316fe5"
        },
        "date": 1796178828322,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3675703.3333333335,
            "unit": "ns",
            "range": "± 147721.6923959827"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 22320056,
            "unit": "ns",
            "range": "± 1494251.087253076"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4987138,
            "unit": "ns",
            "range": "± 631354.5287894908"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 44515617.333333336,
            "unit": "ns",
            "range": "± 6939389.713295927"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8050967,
            "unit": "ns",
            "range": "± 5542417.708908"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 30404159.166666668,
            "unit": "ns",
            "range": "± 119169.20515524693"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 16654821.666666666,
            "unit": "ns",
            "range": "± 458938.5030244611"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 160530579.33333334,
            "unit": "ns",
            "range": "± 63130118.795163386"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b3e56327f00397e1a2df170263bada621f008fc4",
          "message": "test(schema): freeze the version-1 install DDL per provider (#498)\n\n* test(schema): freeze the version-1 install DDL per provider\n\nContent of the former #486, rebuilt on test/422-test-suite-cleanup-v2-v3 without the draft #480 underneath.\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* test(schema): cover DatabaseSchemaText's unique-constraint rendering\n\nThe audit schema declares no unique constraint, so no shared fact reached the\nline that renders one and Stage 1's 100% test-assembly gate failed at 98% for\nSchema.Tests.Integration (line 97 of DatabaseSchemaText.cs). Add a SQLite fact\nthat describes a table with a UNIQUE constraint and asserts it is rendered.\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* test(schema): compare column collations in the schema text\n\nThe canonical text rendered only the store type, so SQLite columns declared\nTEXT and TEXT COLLATE NOCASE compared equal. Render DatabaseColumn.Collation\nand pin it with a regression case.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(schema): revert to the v1 shape on SQLite with a direct DROP COLUMN\n\n#480's RevertToVersionOneShapeAsync drops AuditHeader.Ordinal through EF's\nmigrations SQL generator. On SQLite that generator rebuilds the table from the\nmodel, which still has Ordinal, so the column survived and the shared upgrade\ntest failed once this branch added the SQLite fixture. SQLite 3.35+ drops a\ncolumn in place, so issue that statement directly there; other providers are\nunchanged.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-03T15:16:44-05:00",
          "tree_id": "e04d86a48f31660b8767d4e7f12c5855a8636659",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b3e56327f00397e1a2df170263bada621f008fc4"
        },
        "date": 1796329505767,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 2712116.6666666665,
            "unit": "ns",
            "range": "± 20009.3409270104"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 15882796.166666666,
            "unit": "ns",
            "range": "± 797780.1945976932"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4639342,
            "unit": "ns",
            "range": "± 145182.23781165518"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 38340590.166666664,
            "unit": "ns",
            "range": "± 529431.0347017195"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7429464.333333333,
            "unit": "ns",
            "range": "± 5494390.723814728"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 26794472.833333332,
            "unit": "ns",
            "range": "± 572751.859911719"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 11913563,
            "unit": "ns",
            "range": "± 619864.8419357239"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 79533129.33333333,
            "unit": "ns",
            "range": "± 4681816.146036635"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "22166e6c5126087d3debec350ec51660e18c6f2d",
          "message": "build(deps): bump xunit.runner.visualstudio 4.0.1 -> 4.0.2 on the net8.0+ test slots (#572)\n\nDependabot can't offer this bump because the same projects also target\nolder frameworks. The net6.0 [3.0.2] pin is unchanged.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-05T11:08:03-05:00",
          "tree_id": "f3e34cc2834e8b54f3ba9a313d2ea4a6b019d616",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/22166e6c5126087d3debec350ec51660e18c6f2d"
        },
        "date": 1796487465944,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 7218583.333333333,
            "unit": "ns",
            "range": "± 144078.38971314655"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 53484527.166666664,
            "unit": "ns",
            "range": "± 17337688.830906425"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 8036299.166666667,
            "unit": "ns",
            "range": "± 646504.9096351345"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 63928498.333333336,
            "unit": "ns",
            "range": "± 9118547.119952846"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 13009170.666666666,
            "unit": "ns",
            "range": "± 7470882.207079853"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 53273929,
            "unit": "ns",
            "range": "± 1063429.1826920116"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 101300274.66666667,
            "unit": "ns",
            "range": "± 42936296.96955445"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 381614601.3333333,
            "unit": "ns",
            "range": "± 293873841.7846343"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bf799e807e11fe6a8b5fbb75039199a8b3bf7c69",
          "message": "docs: add a page on importing audit rows from another store (#573)\n\nCovers the non-auditing import context, one-save atomicity, idempotent\nretries on HeaderId, DetailId reassignment, trust checks and schema\nownership. The OccurredAtUtc part waits for #566.\n\nRefs #570\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-05T12:28:44-05:00",
          "tree_id": "8b0032f3615294d7c516a0b2d2cf4887f6b7d6f9",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/bf799e807e11fe6a8b5fbb75039199a8b3bf7c69"
        },
        "date": 1796492208914,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 1858880.6666666667,
            "unit": "ns",
            "range": "± 26651.729481092465"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 11124065,
            "unit": "ns",
            "range": "± 927290.9246034925"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 3741659.6666666665,
            "unit": "ns",
            "range": "± 34759.50517963875"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 29179897.333333332,
            "unit": "ns",
            "range": "± 5284557.121243021"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 6454911,
            "unit": "ns",
            "range": "± 5025271.488210662"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 22150987.333333332,
            "unit": "ns",
            "range": "± 320224.6978987307"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 10048363.333333334,
            "unit": "ns",
            "range": "± 250100.0370438464"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 83149529.5,
            "unit": "ns",
            "range": "± 19894944.25758778"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "085101bb46879253cff16197759cb1677d413272",
          "message": "Release v0.5.0 — header ordinal, schema v2, net11.0, versioned schema upgrades (#574)\n\n* release: v0.5.0\n\nMinor bump per the 0.x policy (every 0.x release is a minor bump); the\ncycle also carries new surface (AuditHeader.Ordinal, schema v2, net11.0)\nand a serializer decode-type change.\n\n- Abstractions, EntityFrameworkCore, TestKit.Xunit, Cli: 0.4.1 -> 0.5.0\n  (lockstep family)\n- EntityFrameworkCore.Npgsql (versioned independently): 0.1.0 -> 0.2.0\n  (src changed since v0.4.1: net11.0, Ordinal in the COPY writer, deps)\n- PublicAPI.Unshipped folded into PublicAPI.Shipped\n- CHANGELOG assembled from 24 fragments\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: re-run checks with the no-changelog label\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: re-run checks with the perf-impact-acknowledged label\n\nThe benchmark gate flagged different benchmarks on each run (4 on the first,\n1 other on the re-run) for a PR that changes only versions, PublicAPI text\nand the changelog: runner noise.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T18:29:12-05:00",
          "tree_id": "b3c6a8b27a020ad9baa9f348cc37f708c82d990f",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/085101bb46879253cff16197759cb1677d413272"
        },
        "date": 1796686604144,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 1786641.3333333333,
            "unit": "ns",
            "range": "± 14151.636736905499"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 10731869.833333334,
            "unit": "ns",
            "range": "± 844767.0629003793"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 3549045.6666666665,
            "unit": "ns",
            "range": "± 116955.75204466573"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 30746800.166666668,
            "unit": "ns",
            "range": "± 381487.13151865726"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 6284342,
            "unit": "ns",
            "range": "± 4979941.607167698"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 22627848.5,
            "unit": "ns",
            "range": "± 766239.2981001431"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 10756380.666666666,
            "unit": "ns",
            "range": "± 113470.70609780011"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 93932129.16666667,
            "unit": "ns",
            "range": "± 43816613.4018989"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "024c54d9309fad74f866155f7faa580a444130e3",
          "message": "build(props): use the SDK's built-in SourceLink, drop Microsoft.SourceLink.GitHub (#575)\n\nThe 11.x package pulls in System.IO.Hashing 11.0.0, which warns on every\nnet8.0 build. The SDK pinned in global.json already provides SourceLink for\nGitHub. Same change as repo-template #860.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T20:33:43-05:00",
          "tree_id": "41a0240f35fcb113f687b51e85be57cd78112064",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/024c54d9309fad74f866155f7faa580a444130e3"
        },
        "date": 1796694921324,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6528673.166666667,
            "unit": "ns",
            "range": "± 52822.97712485859"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 53557425.333333336,
            "unit": "ns",
            "range": "± 2241171.2168784277"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6500184,
            "unit": "ns",
            "range": "± 152835.43650279538"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 58727262.666666664,
            "unit": "ns",
            "range": "± 11929839.861250289"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12156173.666666666,
            "unit": "ns",
            "range": "± 7622417.738116452"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 48593719.166666664,
            "unit": "ns",
            "range": "± 906570.7689625412"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 383981002.3333333,
            "unit": "ns",
            "range": "± 145179565.810888"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 375969169.1666667,
            "unit": "ns",
            "range": "± 179308489.3099057"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e6107fc7b60d4ba5a7789301cff119692c796116",
          "message": "chore(pack): advance PackageValidation baseline to 0.2.0/0.5.0 (#576)\n\n* chore(pack): advance PackageValidation baseline to 0.2.0/0.5.0\n\nThe release is on nuget.org, so the next release validates its API surface\nagainst what actually shipped.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* chore: re-run checks after perf-impact-acknowledged label\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T22:21:14-05:00",
          "tree_id": "bb1d8b3deb57440c42fe630af941e2f5a32afc62",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/e6107fc7b60d4ba5a7789301cff119692c796116"
        },
        "date": 1796700627183,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 7042522.833333333,
            "unit": "ns",
            "range": "± 199995.52213570516"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 41651171.666666664,
            "unit": "ns",
            "range": "± 2402782.4680491434"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 7020338.333333333,
            "unit": "ns",
            "range": "± 214454.91474278067"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 59263198.333333336,
            "unit": "ns",
            "range": "± 7845252.519176444"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12964996,
            "unit": "ns",
            "range": "± 7753150.965884064"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 56558816.666666664,
            "unit": "ns",
            "range": "± 984246.936152881"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 50036662.666666664,
            "unit": "ns",
            "range": "± 6817804.304740151"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 594196883.3333334,
            "unit": "ns",
            "range": "± 255783651.8431022"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b7609ee63c71e469583513ef704f541ff0793fed",
          "message": "Bump the dotnet-dependencies group with 5 updates (#577)\n\nBumps dotnet-stryker from 5.1.0 to 5.2.0\nBumps Meziantou.Analyzer from 3.0.342 to 3.0.344\nBumps Microsoft.Data.SqlClient from 7.1.2 to 8.0.0\nBumps Microsoft.EntityFrameworkCore.Design from 9.0.20 to 9.0.23\nBumps Serilog from 4.4.0 to 4.4.1\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-stryker\n  dependency-version: 5.2.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.344\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Data.SqlClient\n  dependency-version: 8.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.EntityFrameworkCore.Design\n  dependency-version: 9.0.23\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog\n  dependency-version: 4.4.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-08T15:42:18-05:00",
          "tree_id": "c71cdbcaf3f71bb6dcbe9aa51e06d71d3b9a277f",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b7609ee63c71e469583513ef704f541ff0793fed"
        },
        "date": 1796763056560,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 1944450.3333333333,
            "unit": "ns",
            "range": "± 10881.537774291524"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 11956630,
            "unit": "ns",
            "range": "± 901099.2251195203"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 5677362.666666667,
            "unit": "ns",
            "range": "± 958579.0265890097"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 40743942.166666664,
            "unit": "ns",
            "range": "± 3842807.927595697"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7630851.666666667,
            "unit": "ns",
            "range": "± 5681401.371830047"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 33268787.166666668,
            "unit": "ns",
            "range": "± 12806934.971354088"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 15358180.666666666,
            "unit": "ns",
            "range": "± 1704332.7284366551"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 82437516.66666667,
            "unit": "ns",
            "range": "± 6612697.765000025"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8560d2910f480c633765ef533d7ad0f2c5d5b2c5",
          "message": "docs: say the .NET 11 SDK is a build requirement, not a consumer TFM limit (#579)\n\nSame rewording as ETL-SqlBulkCopy#745 (d6b4714).\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T20:49:11-05:00",
          "tree_id": "ef613cbdf32d3002d658a0c134dbc627e691dcca",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/8560d2910f480c633765ef533d7ad0f2c5d5b2c5"
        },
        "date": 1796867875850,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3576714.3333333335,
            "unit": "ns",
            "range": "± 69080.23077793916"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 22307333.833333332,
            "unit": "ns",
            "range": "± 2116810.1461116755"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4603542.5,
            "unit": "ns",
            "range": "± 116857.51008386239"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 41847868.666666664,
            "unit": "ns",
            "range": "± 13053939.37028345"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8038715,
            "unit": "ns",
            "range": "± 5535440.661723238"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 30670007.333333332,
            "unit": "ns",
            "range": "± 559277.5004381397"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 16295511,
            "unit": "ns",
            "range": "± 1006165.6279077516"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 227609265.5,
            "unit": "ns",
            "range": "± 178806183.35797584"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "680aba4c8fc1a050f06beba3d056500110619c45",
          "message": "fix(deps): bump Identity.EntityFrameworkCore to 10.0.16 (GHSA-47j5-f64q-w7xc) (#581)\n\n* fix(deps): bump Microsoft.AspNetCore.Identity.EntityFrameworkCore to 10.0.16 (GHSA-47j5-f64q-w7xc)\n\nResolves Dependabot alert 52 (medium) on the DocExamples test project.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(deps): bump CLI Microsoft.Extensions.Hosting to 11.0.1 (System.Text.Json advisories)\n\nHosting 11.0.0 pulls System.Text.Json 11.0.0, which now has two high-severity\nadvisories (GHSA-jhxf-6qff-p2jg, GHSA-mr7c-36pq-2g89). With warnings as\nerrors, NU1903 fails restore of the CLI and its tests, failing Stage 1 and\nVerify SourceLink. The CLI unit tests' Logging.Abstractions pin moves to\n11.0.1 too, otherwise restore reports an NU1605 downgrade.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs(changelog): add fragment for the CLI Hosting 11.0.1 bump\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(deps): pin Microsoft.Bcl.Cryptography 10.0.16 in Schema.Tests.Integration\n\nMicrosoft.Data.SqlClient 8.0.0 pulls Microsoft.Bcl.Cryptography 10.0.15 on\nnet10.0/net11.0, which carries GHSA-jhxf-6qff-p2jg. Stage 1 restores that\nproject with warnings as errors, so NU1903 failed the run. 10.0.16 is the\npatched release.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-12T12:19:56-05:00",
          "tree_id": "75dfc137d3a96ddf938616255859dab3c3f91b5b",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/680aba4c8fc1a050f06beba3d056500110619c45"
        },
        "date": 1797096561487,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6885548.333333333,
            "unit": "ns",
            "range": "± 71455.88458156076"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 49246780.833333336,
            "unit": "ns",
            "range": "± 9910512.550267838"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 7841201,
            "unit": "ns",
            "range": "± 137652.3085422108"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 65780174.666666664,
            "unit": "ns",
            "range": "± 16516363.81787881"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12886430,
            "unit": "ns",
            "range": "± 7398622.924021537"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 54585178.666666664,
            "unit": "ns",
            "range": "± 1526546.1396061154"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 370212178.3333333,
            "unit": "ns",
            "range": "± 519950074.8856768"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 197586664.5,
            "unit": "ns",
            "range": "± 87313937.5445589"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "197a9080f34866a1bf3758f5e6af41124d686b47",
          "message": "build(deps): Bump danielpalme/ReportGenerator-GitHub-Action (#582)\n\nBumps the github-actions group with 1 update: [danielpalme/ReportGenerator-GitHub-Action](https://github.com/danielpalme/reportgenerator-github-action).\n\n\nUpdates `danielpalme/ReportGenerator-GitHub-Action` from 5.6.1 to 5.6.3\n- [Release notes](https://github.com/danielpalme/reportgenerator-github-action/releases)\n- [Commits](https://github.com/danielpalme/reportgenerator-github-action/compare/70c37c4d588cff5bf9cf190830c6f01dfcfb884b...fd404d06b34ea07a99ad9bf691bfc0b2cb9fcdb4)\n\n---\nupdated-dependencies:\n- dependency-name: danielpalme/ReportGenerator-GitHub-Action\n  dependency-version: 5.6.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-15T21:33:17-05:00",
          "tree_id": "5dcabd2a56a10fba6a04e686aefea68010e3a72b",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/197a9080f34866a1bf3758f5e6af41124d686b47"
        },
        "date": 1797388986233,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3775842.1666666665,
            "unit": "ns",
            "range": "± 79545.40595995053"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 22295085.666666668,
            "unit": "ns",
            "range": "± 2170197.2236279203"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 5163903.5,
            "unit": "ns",
            "range": "± 488447.4042115487"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 39442899,
            "unit": "ns",
            "range": "± 657333.7484101969"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 9847319.666666666,
            "unit": "ns",
            "range": "± 6832943.880268177"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 30178204.833333332,
            "unit": "ns",
            "range": "± 232027.70454480933"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 19643061,
            "unit": "ns",
            "range": "± 1120550.8683103146"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 380237187,
            "unit": "ns",
            "range": "± 384834370.3663126"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "95d7df75b5806b8341d7043dde55f99c64796187",
          "message": "docs(review): add the review flow map (#584)\n\nAreas, invariants and end-to-end flows that the thorough code review traces in this repo.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-15T22:50:01-05:00",
          "tree_id": "7f8fba5b9a08a229c6713281776262d22e2bb88a",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/95d7df75b5806b8341d7043dde55f99c64796187"
        },
        "date": 1797394275421,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6663786.666666667,
            "unit": "ns",
            "range": "± 87398.4899888627"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 50082074.166666664,
            "unit": "ns",
            "range": "± 14871457.927598165"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6406748.666666667,
            "unit": "ns",
            "range": "± 160120.96163942225"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 51933590.333333336,
            "unit": "ns",
            "range": "± 2671470.1522244886"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11779744.333333334,
            "unit": "ns",
            "range": "± 6939322.827353281"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 49274588.666666664,
            "unit": "ns",
            "range": "± 856481.1522995315"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 25084359,
            "unit": "ns",
            "range": "± 1262927.4831501609"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 578170321.8333334,
            "unit": "ns",
            "range": "± 440098840.03937936"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "95d7df75b5806b8341d7043dde55f99c64796187",
          "message": "docs(review): add the review flow map (#584)\n\nAreas, invariants and end-to-end flows that the thorough code review traces in this repo.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-15T22:50:01-05:00",
          "tree_id": "7f8fba5b9a08a229c6713281776262d22e2bb88a",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/95d7df75b5806b8341d7043dde55f99c64796187"
        },
        "date": 1797395920229,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 2682174,
            "unit": "ns",
            "range": "± 22933.039637169775"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 16180865.333333334,
            "unit": "ns",
            "range": "± 839104.6565848227"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4708779.833333333,
            "unit": "ns",
            "range": "± 150224.60149500592"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 38848764.833333336,
            "unit": "ns",
            "range": "± 365720.8957037229"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7436009.333333333,
            "unit": "ns",
            "range": "± 5629714.423210323"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 26609549.333333332,
            "unit": "ns",
            "range": "± 386154.3956687963"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 12647801.666666666,
            "unit": "ns",
            "range": "± 584956.6355383391"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 77043031.5,
            "unit": "ns",
            "range": "± 13609540.361603584"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1b105c5a941f8c10b55a15654358c5fc6913a32a",
          "message": "fix(efcore): roll back an owned transaction a previous save leaked (#653)\n\n* fix(efcore): roll back an owned transaction a previous save leaked\n\nAuditSaveChangesInterceptor opens its owned transaction in SavingChanges. When\nthe save then ends through a path none of its hooks sees (an interceptor\nregistered after it throws from SavingChanges; or, on the net6.0 asset running\nEF Core 7, a cancelled save, since SaveChangesCanceledAsync is compiled only for\nnet8+), the transaction stayed current on the context and the next save joined\nit and committed it in FinishAudit. BeginAudit / BeginAuditCoreAsync now roll\nback and dispose a leftover owned transaction before starting, and the class\ndocs describe the interceptor-ordering rule.\n\nCloses #598\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: drop the redundant onBehalfOfUserId argument (InspectCode)\n\nPassing null repeats the parameter's default value; code scanning flagged it\non the PR.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-18T10:26:42-05:00",
          "tree_id": "8f5195607b235458ee6dec1211e841f71d9a483d",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/1b105c5a941f8c10b55a15654358c5fc6913a32a"
        },
        "date": 1797608109342,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 2255881.1666666665,
            "unit": "ns",
            "range": "± 51414.90726757497"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 13813292.666666666,
            "unit": "ns",
            "range": "± 1938689.7593762476"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 5066899,
            "unit": "ns",
            "range": "± 149525.2685367928"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 30664206.166666668,
            "unit": "ns",
            "range": "± 4787859.576289214"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7763288.333333333,
            "unit": "ns",
            "range": "± 6091690.737509114"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 26646649.5,
            "unit": "ns",
            "range": "± 429415.91039107996"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 17776535,
            "unit": "ns",
            "range": "± 1405348.4028211653"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 67060930,
            "unit": "ns",
            "range": "± 8112823.437969977"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "958ef0322bb043fcf9207de8c14d533383d82c35",
          "message": "ci(pr): anchor the Stage 2 coverage parser on assembly rows (#659)\n\nStage 2's regex started with `^\\s*`, so ReportGenerator's indented\nper-class rows matched and a single class below 95% failed Windows while\nStage 1 and build-pr.ps1 passed the same commit. Anchor at column 1 as\nthey do, and fail when no row matches, as Stage 1 does.\n\nCloses #631\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-18T11:45:22-05:00",
          "tree_id": "795d43a02b82cad01edc0e2305d00d6ad94d4f2b",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/958ef0322bb043fcf9207de8c14d533383d82c35"
        },
        "date": 1797612898993,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6967045.666666667,
            "unit": "ns",
            "range": "± 219046.50692566027"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 50711996.333333336,
            "unit": "ns",
            "range": "± 12326927.66856447"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6980047,
            "unit": "ns",
            "range": "± 53685.929450834694"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 72008050.16666667,
            "unit": "ns",
            "range": "± 23932538.941165276"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 13025268.833333334,
            "unit": "ns",
            "range": "± 7328577.651051351"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 53868624,
            "unit": "ns",
            "range": "± 872633.0747891694"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 49150744.333333336,
            "unit": "ns",
            "range": "± 17870291.09982253"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 368237532.5,
            "unit": "ns",
            "range": "± 325316852.96485907"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "38a7b426fbf123e45c37bf3830a277c79e217d7e",
          "message": "ci(release): deploy versioned docs only after the NuGet publish (#670)\n\ntrigger-docs needed only validate-release, so a failed pack or NuGet\npush still added the version to the docs site and pointed \"latest\" at\na version that is not on NuGet. Wait for pack-and-validate and\npublish-nuget; a skipped publish (nothing to pack) still deploys.\n\nCloses #642\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-18T14:34:44-05:00",
          "tree_id": "3b2eabba73658d3ed151e02b652b27d5b0fe4105",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/38a7b426fbf123e45c37bf3830a277c79e217d7e"
        },
        "date": 1797623031538,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3681108.1666666665,
            "unit": "ns",
            "range": "± 86158.53645654232"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 23013339.833333332,
            "unit": "ns",
            "range": "± 2182163.0792047447"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 5279026.166666667,
            "unit": "ns",
            "range": "± 78350.77368688413"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 43792124.833333336,
            "unit": "ns",
            "range": "± 6564923.493150879"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8777494.5,
            "unit": "ns",
            "range": "± 6156605.975265186"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 32322983.666666668,
            "unit": "ns",
            "range": "± 644910.1648713046"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 18245763.166666668,
            "unit": "ns",
            "range": "± 696770.7005696589"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 367684117,
            "unit": "ns",
            "range": "± 435627428.3630578"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "82efb9c074e77591ac702130eedf14b55619874e",
          "message": "build: drop the leftover ImplicitUsings in Abstractions and TestKit.Xunit (#681)\n\n#395 removed implicit usings from the multi-target projects, but these\ntwo still enabled them on every TFM except netstandard2.0. The code\nalready carries explicit usings for the netstandard2.0 slot, so remove\nthe property.\n\nVerified: Release build of Abstractions, TestKit.Xunit and\nEntityFrameworkCore on every TFM, 0 warnings.\n\nRefs #608 (the decimal key scale and enum ValueType format change\nstored data; AuditUser validation needs a choice of where and which\nexception; left for the owner).\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-18T16:49:42-05:00",
          "tree_id": "07ba68ebb5e67fdf22b923529a2b881eff92c3dd",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/82efb9c074e77591ac702130eedf14b55619874e"
        },
        "date": 1797631200000,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3733170.6666666665,
            "unit": "ns",
            "range": "± 57311.64707398779"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 22831048.5,
            "unit": "ns",
            "range": "± 2124025.9440089236"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 5611684.833333333,
            "unit": "ns",
            "range": "± 406103.53269866214"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 79411822.33333333,
            "unit": "ns",
            "range": "± 42275121.30355035"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12693198.833333334,
            "unit": "ns",
            "range": "± 8683109.685195986"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 30488287.5,
            "unit": "ns",
            "range": "± 498970.5379368606"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 22368064,
            "unit": "ns",
            "range": "± 905784.5509463054"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 531409778.1666667,
            "unit": "ns",
            "range": "± 668467025.1105908"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f9b2ebe0deaf435fb586ce0b14aa189ee4f4ce8d",
          "message": "ci(scorecard): sync scorecard.yaml with repo-template (#685)\n\nAuditTrail's copy had drifted from the fleet's. The material difference is the\nSARIF filter: the template drops CodeReviewID, BranchProtectionID and\nCIIBestPracticesID (solo-maintainer / external-registration findings) and the\nrestore-only PinnedDependenciesID/nugetCommand rows before upload; this repo's\ncopy dropped only CodeReviewID, so the BranchProtectionID finding (alert #393,\ntracked in #338 and #369) stayed open here while D20-Dice and others suppress\nit. Also picks up the template's job timeouts, its push-safe concurrency, and\nits workflow_dispatch trigger.\n\nThe file is now byte-identical to repo-template's .github/workflows/scorecard.yaml.\nVerified: actionlint passes.\n\nRefs #338\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-18T18:19:29-05:00",
          "tree_id": "180be9f7834f4ac69a5d5cb43dd43689711e1185",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/f9b2ebe0deaf435fb586ce0b14aa189ee4f4ce8d"
        },
        "date": 1797636529802,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6806992,
            "unit": "ns",
            "range": "± 164893.43204930876"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 46950759.833333336,
            "unit": "ns",
            "range": "± 8974875.794987712"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6700041,
            "unit": "ns",
            "range": "± 374514.3675334766"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 62682274,
            "unit": "ns",
            "range": "± 7237999.253895236"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12065683.666666666,
            "unit": "ns",
            "range": "± 7541337.07816819"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 49718529.333333336,
            "unit": "ns",
            "range": "± 1579486.016805889"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 48942204.666666664,
            "unit": "ns",
            "range": "± 7982674.566146007"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 556716415.3333334,
            "unit": "ns",
            "range": "± 687052547.2440305"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d5f0239071bcb47d11d83788e98dc0ef6de97fa9",
          "message": "ci(pr): compare the Stage 4/5 test-assembly ledgers and record every TFM (#697)\n\nThe decision on #643: compare the Stage 4/5 ledgers and fail when an\nexpected test assembly did not run, as Stages 1 and 3 check theirs;\ncorrect the comments that point at a Stage 1 fix. Protected-only branch\n(.github/workflows/pr.yaml is the only file).\n\nStages 4 and 5 (Linux/Windows ARM64) wrote stage{4,5}-test-assembly-names\nand stage{4,5}-ran-test-assemblies, and nothing read either file.\n\n- The ledgers now hold \"<tfm> <assembly name>\" lines, plus a third,\n  stage{4,5}-skipped-test-assemblies, for TFMs skipped by a stated rule:\n  no ARM64-compatible TFM, an explicit IsTestProject=false opt-out, or a\n  TFM the stage does not run (.NET Framework, netcoreapp3.1, net5.0).\n  After the loop, an expected line that is neither ran nor skipped fails\n  the step, and so does a stage where nothing ran (Stage 3 refuses the\n  same). RequiresLinuxContainers projects are skipped before evaluation,\n  so they are not expected.\n- A tested TFM with no evaluated assembly name now fails the step\n  instead of recording nothing.\n- Bug found while simulating: the AssemblyName loop read\n  `printf '%s' \"$tfm_raw\" | tr ';' '\\n'`, which has no trailing newline,\n  so `read` dropped the last TFM. Single-TFM projects (Cli.Tests.Unit,\n  Fuzz, Concurrency, DocExamples, Npgsql.Tests.Unit, Aot) were never\n  recorded and multi-TFM projects lost net11.0. It now prints a trailing\n  newline. stryker.yaml:248 has the same pattern; it is not changed here.\n- Comments: \"see Stage 1 for why a raw <AssemblyName> grep is not\n  enough\" pointed at a fix Stage 1 does not have (it still greps); the\n  comment now gives the reason itself. \"the row check de-duplicates\"\n  referred to a check that did not exist.\n\nVerified locally (Windows, Git Bash):\n- actionlint -shellcheck= .github/workflows/pr.yaml: exit 0.\n  actionlint with its shellcheck pass did not finish locally on this\n  file within several minutes, and hung the same way on the unmodified pr.yaml,\n  so the shellcheck half was run directly on the changed steps (below).\n- shellcheck -s bash on the extracted Stage 4 and Stage 5 run: steps:\n  exit 0, no findings. The two extracted steps differ only in the stage\n  number and three stage-specific message/comment lines.\n- Ran the extracted Stage 4 step under `bash -eo pipefail` against this\n  tree, with real `dotnet msbuild` evaluation and `dotnet test` shimmed\n  to report 7 tests: exit 0; the 12 expected <tfm, assembly> pairs of\n  the 7 test projects that run (net6.0/net8.0/net10.0/net11.0) all\n  ran, the Aot project's net10.0 is skipped (opt-out), and the 3\n  container suites are not expected. Before the newline fix the same\n  run recorded only 5 pairs.\n- Same step with one injected `continue` that skips net10.0 in the test\n  loop: exit 1, listing the 7 net10.0 pairs that did not run.\n- Compare block alone against hand-made ledgers: all ran -> 0; one TFM\n  dropped -> 1; one project dropped -> 1; project skipped by rule -> 0;\n  nothing ran -> 1.\n- Not run on a real GitHub ARM64 runner.\n\nCloses #643\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-19T12:29:59-05:00",
          "tree_id": "362247e91a7198a9c975c8e3181ebd5bdb4a0c5b",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/d5f0239071bcb47d11d83788e98dc0ef6de97fa9"
        },
        "date": 1797701907769,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 2490547.5,
            "unit": "ns",
            "range": "± 38485.5764800269"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 14783877.166666666,
            "unit": "ns",
            "range": "± 491671.53060181683"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4857106.666666667,
            "unit": "ns",
            "range": "± 151457.5678080608"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 40946593.5,
            "unit": "ns",
            "range": "± 4900044.296061312"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7150948.5,
            "unit": "ns",
            "range": "± 4945254.674049356"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 32136704,
            "unit": "ns",
            "range": "± 284817.7594129271"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 15441337.666666666,
            "unit": "ns",
            "range": "± 1706036.9051085422"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 112933974,
            "unit": "ns",
            "range": "± 18056859.550559808"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "651ef1bf7e4ccbc580de743a45bd3f7d2ce2d415",
          "message": "test: correct comments left stale by dependency and TFM changes (#703)\n\n- Pkcs override comments in the Schema, Tests.Integration and Cli.Tests.Unit\n  projects named a \"patched 9.0.x/10.0.x release\" while the pin is 11.0.0;\n  they now state the real pin and the real removal condition.\n- The Schema project's TFM-scoping comment now names net11.0.\n- The migrator integration base no longer says the library installs v1.\n- The snapshot test doc names the real .verified.sql extension.\n\nCloses #616\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-19T14:02:01-05:00",
          "tree_id": "e477301881ec1fb7161c103221847c803f50d296",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/651ef1bf7e4ccbc580de743a45bd3f7d2ce2d415"
        },
        "date": 1797707477429,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6630354.666666667,
            "unit": "ns",
            "range": "± 106250.16579908632"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 49004266,
            "unit": "ns",
            "range": "± 11768994.644315928"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6638778.666666667,
            "unit": "ns",
            "range": "± 160693.4283109715"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 59478748.333333336,
            "unit": "ns",
            "range": "± 6519613.909020406"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12244985.666666666,
            "unit": "ns",
            "range": "± 7664160.431512661"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 55535255.5,
            "unit": "ns",
            "range": "± 7952991.606629357"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 25802734.333333332,
            "unit": "ns",
            "range": "± 1243895.8531261103"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 631284969,
            "unit": "ns",
            "range": "± 599620635.7683198"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d79e4dd0721eca59d432e34ecbc03d6f013a9fe",
          "message": "ci(release): say what the release .nupkg hash manifest can and cannot confirm (#714)\n\nThe comment above \"Generate reproducible-build manifest\" said the published\n.nupkg SHA-256 values let a third party rebuild from the tag and confirm\nbyte-for-byte reproducibility. They cannot: NuGet stamps the pack time into\nevery zip entry, so a rebuilt .nupkg never matches (reproducible-build.yaml\nsays the same and compares the .dll/.pdb entries instead), and\ndocs/REPRODUCIBLE-BUILD.md already tells readers to use the manifest only to\nconfirm a download. Correct the comment. Comment only; no step changes.\n\nRefs #634. Done earlier: #649 builds the shipped packages with\nContinuousIntegrationBuild=true and corrected the Directory.Build.props\ncomment. Left for the owner: whether the manifest should also publish the\nper-entry .dll/.pdb hashes a rebuild can be compared with (an addition to a\npublished artifact's format, with a docs/REPRODUCIBLE-BUILD.md update); the\nreproducible-build.yaml line 44 comment (\"Turns on ContinuousIntegrationBuild\nin Directory.Build.props\") is in the fleet-synced copy, so it belongs in\nrepo-template.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-19T15:45:34-05:00",
          "tree_id": "3414bc2903c19d96e9205acd95163310f55acd68",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/0d79e4dd0721eca59d432e34ecbc03d6f013a9fe"
        },
        "date": 1797713729944,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3622432.5,
            "unit": "ns",
            "range": "± 125949.65469186488"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 22522162.333333332,
            "unit": "ns",
            "range": "± 1906636.9476482233"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 5892622.833333333,
            "unit": "ns",
            "range": "± 2273690.8845114224"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 46027082,
            "unit": "ns",
            "range": "± 11837266.084951753"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8390108.5,
            "unit": "ns",
            "range": "± 6047716.182367357"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 30607788.5,
            "unit": "ns",
            "range": "± 589646.7124109147"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 19518189.666666668,
            "unit": "ns",
            "range": "± 1742341.8666468223"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 112804659.5,
            "unit": "ns",
            "range": "± 26042128.318060413"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5958525e73dba20f6f1eb33c6c8af61e4b8a5a3c",
          "message": "test(efcore): reference Verify.Xunit on net10.0 only; stop binding options to a disposed connection (#705)\n\n- Verify.Xunit sat in the net10.0/net11.0 item group while the only snapshot\n  tests are #if NET10_0, so net11.0 restored an unused dependency. It now has\n  its own net10.0-only item group; the comment names .verified.sql.\n- AuditingDbContextConstructorTests.BuildOptions returned options bound to a\n  SqliteConnection disposed on return; it now uses a connection string.\n\nCloses #619\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-19T18:38:42-05:00",
          "tree_id": "233e96f70ee2a8228665984aa16e910e03c9da2d",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/5958525e73dba20f6f1eb33c6c8af61e4b8a5a3c"
        },
        "date": 1797723973055,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 2571155.8333333335,
            "unit": "ns",
            "range": "± 26089.829902345726"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 15919729.833333334,
            "unit": "ns",
            "range": "± 779442.9299559612"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4604472.666666667,
            "unit": "ns",
            "range": "± 101975.19503454422"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 39801194,
            "unit": "ns",
            "range": "± 11678500.69891555"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7242923.833333333,
            "unit": "ns",
            "range": "± 5278802.804954579"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 29106641.333333332,
            "unit": "ns",
            "range": "± 226307.96148684944"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 12185941.666666666,
            "unit": "ns",
            "range": "± 527265.8528127279"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 80161669.66666667,
            "unit": "ns",
            "range": "± 6823807.604510867"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f60c485bc6d98f3a659a9f69437f378576bfa493",
          "message": "build(deps): Bump the github-actions group with 4 updates (#716)\n\nBumps the github-actions group with 4 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [github/codeql-action/init](https://github.com/github/codeql-action), [github/codeql-action/analyze](https://github.com/github/codeql-action) and [marocchino/sticky-pull-request-comment](https://github.com/marocchino/sticky-pull-request-comment).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.39.5 to 4.39.6\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/v4.39.5...819595899d1cfe1cc8699600736abce75d59edb3)\n\nUpdates `github/codeql-action/init` from 4.39.5 to 4.39.6\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/915412ff23e8b7659517e607487dbeae018f2934...819595899d1cfe1cc8699600736abce75d59edb3)\n\nUpdates `github/codeql-action/analyze` from 4.39.5 to 4.39.6\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/915412ff23e8b7659517e607487dbeae018f2934...819595899d1cfe1cc8699600736abce75d59edb3)\n\nUpdates `marocchino/sticky-pull-request-comment` from 3.0.5 to 4.0.0\n- [Release notes](https://github.com/marocchino/sticky-pull-request-comment/releases)\n- [Commits](https://github.com/marocchino/sticky-pull-request-comment/compare/5770ad5eb8f42dd2c4f34da00c94c5381e49af88...ce9fea08e4be7d9049893dc16adce10d344b6b2c)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.6\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.6\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.6\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: marocchino/sticky-pull-request-comment\n  dependency-version: 4.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-12-19T19:23:00-05:00",
          "tree_id": "c228ac8b4a5ca39f046a7c0422ee119951586791",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/f60c485bc6d98f3a659a9f69437f378576bfa493"
        },
        "date": 1797726744977,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3728521.8333333335,
            "unit": "ns",
            "range": "± 118878.6152398039"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 23093390.833333332,
            "unit": "ns",
            "range": "± 2028704.2184129094"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 5175057.833333333,
            "unit": "ns",
            "range": "± 201494.50719643285"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 45139444.333333336,
            "unit": "ns",
            "range": "± 987777.9978215415"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8734872.333333334,
            "unit": "ns",
            "range": "± 5888752.036489933"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 31975756,
            "unit": "ns",
            "range": "± 166092.2409626651"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 21192181.666666668,
            "unit": "ns",
            "range": "± 305653.0123887761"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 168426822.5,
            "unit": "ns",
            "range": "± 16675680.254166665"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d1190dd65addec074dbc7ae09e99c65833364de2",
          "message": "Bump dotnet-reportgenerator-globaltool and 12 others (#717)\n\nBumps dotnet-reportgenerator-globaltool from 5.6.1 to 5.6.3\nBumps Meziantou.Analyzer from 3.0.344 to 3.0.354\nBumps Microsoft.Bcl.Cryptography from 10.0.16 to 11.0.1\nBumps Microsoft.NET.Test.Sdk from 18.12.0 to 18.13.0\nBumps Microsoft.VisualStudio.Threading.Analyzers from 18.12.1 to 18.13.4\nBumps Serilog from 4.4.1 to 4.4.2\nBumps Serilog.Extensions.Hosting from 11.0.0 to 11.0.1\nBumps Serilog.Settings.Configuration from 11.0.0 to 11.0.1\nBumps Serilog.Sinks.Console from 6.1.1 to 6.1.2\nBumps Serilog.Sinks.File from 7.0.0 to 8.0.0\nBumps SonarAnalyzer.CSharp from 10.37.0.15768 to 10.38.0.16364\nBumps System.Security.Cryptography.Pkcs from 11.0.0 to 11.0.1\nBumps xunit.v3.aot from 4.0.3 to 4.0.4\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.354\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Bcl.Cryptography\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.VisualStudio.Threading.Analyzers\n  dependency-version: 18.13.4\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog\n  dependency-version: 4.4.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog.Extensions.Hosting\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog.Settings.Configuration\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog.Sinks.Console\n  dependency-version: 6.1.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog.Sinks.File\n  dependency-version: 8.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.38.0.16364\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: xunit.v3.aot\n  dependency-version: 4.0.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-12-19T21:48:51-05:00",
          "tree_id": "ecc200afdecd87b279fb4d6799067e0c547727f7",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/d1190dd65addec074dbc7ae09e99c65833364de2"
        },
        "date": 1797735535981,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3652082,
            "unit": "ns",
            "range": "± 100657.21703385207"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 22844413.333333332,
            "unit": "ns",
            "range": "± 2036817.7342141669"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 5107984,
            "unit": "ns",
            "range": "± 184163.2403955795"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 39750217.333333336,
            "unit": "ns",
            "range": "± 6759627.172798832"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 9188843.5,
            "unit": "ns",
            "range": "± 7051733.76024627"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 34224753.833333336,
            "unit": "ns",
            "range": "± 3750623.1331487214"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 205006093.16666666,
            "unit": "ns",
            "range": "± 281098365.97838813"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 139652169,
            "unit": "ns",
            "range": "± 45892682.44817678"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fc75b33f151018e4a0462e996638427d2ed96fe2",
          "message": "fix(schema): widen AuditDetail.ValueType to 1024 (schema version 3) (#721)\n\nStringAuditValueSerializer writes \"Enum:\" + the enum's assembly-qualified\nname into ValueType, limited to 256. An enum nested in a generic type\ncarries the qualified name of every type argument, passes 256, and fails\nthe save on a provider that enforces the length.\n\nValueType is now 1024 (AuditSchemaConstants.ValueTypeMaxLength, internal).\nCurrentSchemaVersion moves to 3 and AuditSchemaUpgrades gains the 2 -> 3\nstep: one AlterColumnOperation with OldColumn describing version 2, so each\nprovider emits its own ALTER (SQLite rebuilds the detail table). StepFrom\nnow dispatches to one method per version to stay under MA0051.\n\nApproved test changes: ModelBuilderConfigurationTests pins 1024, and the two\nSQLite migration-script snapshots record version 3. New tests cover the\nstep's operation and a real SQLite 2 -> 3 upgrade that keeps detail rows.\n\nRefs #608\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-21T09:57:08-05:00",
          "tree_id": "5dce6a2cd4ce44a449fa6eeaafa69d01c19259c4",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/fc75b33f151018e4a0462e996638427d2ed96fe2"
        },
        "date": 1797865577427,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 2261884.8333333335,
            "unit": "ns",
            "range": "± 36380.953386811256"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 14762318.666666666,
            "unit": "ns",
            "range": "± 1067876.5767757683"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4858060.5,
            "unit": "ns",
            "range": "± 107935.29980038968"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 43742535.5,
            "unit": "ns",
            "range": "± 6935067.409287166"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7425380.666666667,
            "unit": "ns",
            "range": "± 5796506.943262497"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 26836345.333333332,
            "unit": "ns",
            "range": "± 532513.497534413"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 23902181.166666668,
            "unit": "ns",
            "range": "± 6597103.388198288"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 95748835.33333333,
            "unit": "ns",
            "range": "± 7412723.153437226"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "463b57ac689d7be98c8d85af6550d8a4c552b7fe",
          "message": "ci(license-audit): fail when THIRD-PARTY-NOTICES.md is out of date (#724)\n\nThe job already regenerates the notices over the committed file, then only\nuploaded the result, so a dependency bump could ship packages whose notices\nlist other versions. Compare after the upload and fail with the diff; the\nartifact holds the corrected file.\n\nCloses #606\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-21T12:17:32-05:00",
          "tree_id": "2e592c24b0435d0e7be5bfa4afe9308bd32c00b8",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/463b57ac689d7be98c8d85af6550d8a4c552b7fe"
        },
        "date": 1797874009598,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3689925.6666666665,
            "unit": "ns",
            "range": "± 36163.59307830644"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 23817041.5,
            "unit": "ns",
            "range": "± 2139075.413170139"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 7149219.666666667,
            "unit": "ns",
            "range": "± 969898.9344495297"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 53140860.5,
            "unit": "ns",
            "range": "± 3867455.841685591"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8375679,
            "unit": "ns",
            "range": "± 5788640.070793571"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 33466066.666666668,
            "unit": "ns",
            "range": "± 1901802.3818347512"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 25000767.666666668,
            "unit": "ns",
            "range": "± 4898151.55107642"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 129809830.33333333,
            "unit": "ns",
            "range": "± 35723763.63635459"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4747447b8e23594606c1634d7362556504eacdde",
          "message": "fix(devskim): clear the findings in the CLI tests and AdventureWorks example (#731)\n\n- The CLI tests no longer turn off encryption or trust any certificate in\n  their connection strings (DS114352). Neither test depended on it.\n- The AdventureWorks example lets sqlcmd use its default server, the one in\n  its own container, instead of naming localhost (DS162092).\n\nRefs #629\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-21T17:55:09-05:00",
          "tree_id": "b8a162d4186cab1c3e5ba12d1d2851f8b7cc2f65",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/4747447b8e23594606c1634d7362556504eacdde"
        },
        "date": 1797894263030,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3621076,
            "unit": "ns",
            "range": "± 56055.16364261191"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 23115055.5,
            "unit": "ns",
            "range": "± 1979874.7433125663"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4720437.5,
            "unit": "ns",
            "range": "± 143586.09995748196"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 46898689.166666664,
            "unit": "ns",
            "range": "± 7123878.472328141"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8381166.166666667,
            "unit": "ns",
            "range": "± 5878969.572386502"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 31724957.166666668,
            "unit": "ns",
            "range": "± 863648.0020154816"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 30197698,
            "unit": "ns",
            "range": "± 11151747.855911601"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 125456069,
            "unit": "ns",
            "range": "± 39764382.50405043"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2915e2f485aee18abab566155535e7ef30894cee",
          "message": "test(npgsql): prove a bulk save uses COPY and rolls back with the data (#736)\n\nThe COPY integration tests counted rows after a successful save, which the EF\ninsert fallback would pass as well, and never rolled back. New tests wrap the\nreal writer in a counting decorator:\n\n- a save at the threshold writes through COPY once; one below it does not;\n- after the caller's transaction rolls back, no customer, header or detail\n  row is left (async and sync), with the COPY write counted inside it.\n\nCloses #612\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-23T20:09:56-05:00",
          "tree_id": "2790c707501030a031883618f46b0918924d0bf9",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/2915e2f485aee18abab566155535e7ef30894cee"
        },
        "date": 1798075156550,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 6803248.166666667,
            "unit": "ns",
            "range": "± 75444.48402854468"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 40633428.5,
            "unit": "ns",
            "range": "± 2287777.0395479975"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6764924.333333333,
            "unit": "ns",
            "range": "± 186311.61356537422"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 58115075.166666664,
            "unit": "ns",
            "range": "± 4922856.170198083"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11856617.833333334,
            "unit": "ns",
            "range": "± 7317660.133861462"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 54578865.166666664,
            "unit": "ns",
            "range": "± 947584.9789313533"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 24519020,
            "unit": "ns",
            "range": "± 128336.16095629477"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 141151698.16666666,
            "unit": "ns",
            "range": "± 15579812.460420096"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4e20d7bb9082c54b2f58803592514fbc281125d7",
          "message": "build(deps): Bump the github-actions group with 4 updates (#739)\n\nBumps the github-actions group with 4 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [github/codeql-action/init](https://github.com/github/codeql-action), [github/codeql-action/analyze](https://github.com/github/codeql-action) and [marocchino/sticky-pull-request-comment](https://github.com/marocchino/sticky-pull-request-comment).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.39.6 to 4.39.7\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/819595899d1cfe1cc8699600736abce75d59edb3...536ab0cf61cdc964bbc218ac93b5274e7c297b2c)\n\nUpdates `github/codeql-action/init` from 4.39.6 to 4.39.7\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/819595899d1cfe1cc8699600736abce75d59edb3...536ab0cf61cdc964bbc218ac93b5274e7c297b2c)\n\nUpdates `github/codeql-action/analyze` from 4.39.6 to 4.39.7\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/819595899d1cfe1cc8699600736abce75d59edb3...536ab0cf61cdc964bbc218ac93b5274e7c297b2c)\n\nUpdates `marocchino/sticky-pull-request-comment` from 4.0.0 to 4.0.2\n- [Release notes](https://github.com/marocchino/sticky-pull-request-comment/releases)\n- [Commits](https://github.com/marocchino/sticky-pull-request-comment/compare/ce9fea08e4be7d9049893dc16adce10d344b6b2c...c3e6139e1aa911ef0265c0fbefdcf036f68acdfe)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.7\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.7\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.7\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: marocchino/sticky-pull-request-comment\n  dependency-version: 4.0.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-12-23T21:08:29-05:00",
          "tree_id": "19f3a8064b1771542bb20cef9250276f29a4434b",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/4e20d7bb9082c54b2f58803592514fbc281125d7"
        },
        "date": 1798079754541,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 3561662.1666666665,
            "unit": "ns",
            "range": "± 39742.736950710045"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 21197206.5,
            "unit": "ns",
            "range": "± 1250750.3998172458"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6372275.5,
            "unit": "ns",
            "range": "± 124130.11432766829"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 53996908.333333336,
            "unit": "ns",
            "range": "± 222415.58265178572"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 10490473,
            "unit": "ns",
            "range": "± 7023870.321873262"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 36763959.166666664,
            "unit": "ns",
            "range": "± 1200567.0909804807"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 20885418,
            "unit": "ns",
            "range": "± 649478.8325519162"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 166055980.5,
            "unit": "ns",
            "range": "± 69115538.43877725"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b721f066e4e366a4d67a0d9da75a13c2d8390329",
          "message": "Bump the dotnet-dependencies group with 3 updates (#740)\n\nBumps Meziantou.Analyzer from 3.0.354 to 3.0.357\nBumps Microsoft.CodeAnalysis.CSharp from 5.12.0 to 5.13.0\nBumps Roslynator.Analyzers from 5.0.1 to 5.1.0\n\n---\nupdated-dependencies:\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.357\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.CodeAnalysis.CSharp\n  dependency-version: 5.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Roslynator.Analyzers\n  dependency-version: 5.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-12-24T13:34:21-05:00",
          "tree_id": "41a7b865e30c6db0f34bfb1536417eadb8e130d4",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b721f066e4e366a4d67a0d9da75a13c2d8390329"
        },
        "date": 1798137743918,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 2707199.3333333335,
            "unit": "ns",
            "range": "± 18944.786626756537"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 15874833.5,
            "unit": "ns",
            "range": "± 809599.9598820396"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4926935.666666667,
            "unit": "ns",
            "range": "± 378178.0719467131"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 39015294.666666664,
            "unit": "ns",
            "range": "± 382754.8804814033"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7327279.666666667,
            "unit": "ns",
            "range": "± 5383749.435584957"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 26374910,
            "unit": "ns",
            "range": "± 635344.3167063037"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 12774994.666666666,
            "unit": "ns",
            "range": "± 82639.23162961606"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 71403450,
            "unit": "ns",
            "range": "± 2091988.1244684444"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a8596886765ffea10cf9f24be9ef72239fffeebd",
          "message": "ci(benchmarks): steady the per-PR benchmark timings (#758)\n\nThe \"Benchmark delta vs base\" check compared runs in which .NET was still\nswapping quick code for optimised code, so it often failed on PRs that\nchanged nothing it measures. Turn tiered compilation off for both runs.\n\nNoise measured on one commit compared with itself (18 benchmarks, 2 runners,\n3 passes each, 216 ordered pairs per setting):\n\n| Setting                        | Pairs over threshold | Largest difference |\n|--------------------------------|----------------------|--------------------|\n| default                        | 12                   | 191%               |\n| DOTNET_TieredPGO=0             | 4                    | 36%                |\n| DOTNET_TieredCompilation=0     | 0                    | 7%                 |\n\nThe benchmarks also finish faster this way, so the 500us floor would hide\nreal slowdowns in the small ones. Lower it to 100us.\n\nCo-authored-by: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-26T16:16:31-05:00",
          "tree_id": "a7acbc4d765a567dca956403d6bdf8b2ea06d09e",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/a8596886765ffea10cf9f24be9ef72239fffeebd"
        },
        "date": 1798320277669,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 2629085,
            "unit": "ns",
            "range": "± 63257.37051126928"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 15797293.833333334,
            "unit": "ns",
            "range": "± 769378.2966813745"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4524163.666666667,
            "unit": "ns",
            "range": "± 169242.08773627598"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 37394425,
            "unit": "ns",
            "range": "± 640498.4888998568"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7031514.666666667,
            "unit": "ns",
            "range": "± 5192289.132552648"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 25655772.5,
            "unit": "ns",
            "range": "± 149186.4349765085"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 12859451.5,
            "unit": "ns",
            "range": "± 358162.6040822799"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 73987493,
            "unit": "ns",
            "range": "± 5686176.492288645"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7fe0e0068a3b3d92a7ece1087938d0064a62e4de",
          "message": "feat: IAuditRowsWrittenHook, called after the audit rows are written and before commit (#752)\n\n* feat: IAuditRowsWrittenHook, called after the audit rows are written and before commit\n\nA hook for work that must commit with the data and its history, such as an\noutbox entry carrying copies of the audit rows (n-tier-architecture#131).\n\n- IAuditRowsWrittenHook: OnAuditRowsWritten (SaveChanges) and\n  OnAuditRowsWrittenAsync (SaveChangesAsync), given AuditRowsWrittenEventData:\n  the DbContext, the save's audit TransactionId and the headers with their\n  details.\n- Both paths: AuditSaveChangesInterceptor and AuditingDbContext each gain a\n  constructor that takes the hooks; UseAuditing resolves every registered\n  hook from DI, in registration order.\n- Runs inside AuditTrail's own transaction, or the caller's when one is\n  open. Entities a hook adds are saved in that transaction as part of the\n  audit pass, so they are not audited.\n- A throwing hook rolls back the data, the audit rows and its own writes.\n  Changing, adding or removing an audit row fails the save\n  (InvalidOperationException) and rolls it back.\n- Not called when a save produced no audit rows.\n- AuditingDbContext under a retrying strategy: the audit rows are accepted\n  before the hooks run, so their own save cannot insert them twice. A failed\n  attempt detaches its audit rows by TransactionId and undoes what the hooks\n  left pending, even when a hook threw part-way, and the retry runs the\n  hooks again. ChangeTrackerSnapshot.DetachAuditRows replaces\n  DetachAddedAuditEntities.\n\nTests (AuditRowsWrittenHookTests, 39): both paths, sync and async: the hook\nsees the transaction id and rows inside the open transaction; its entities\nare saved without audit rows; a throwing hook and a changed audit row roll\neverything back; no audit rows means no call; a hook saving its own\nentities is not audited or called again; a caller's rollback takes the\nhook's writes; registration order; a retried save discards the failed\nattempt's adds, edits and deletes; a commit that fails for good leaves\nnothing tracked; UseAuditing passes DI hooks; null hooks and null event\ndata arguments are rejected. Removing the undo fails 6 of them.\n\nDocExampleCompilationTests' exact list gains IAuditRowsWrittenHook.cs.\n\nLocally: unit net6.0 435, net8.0 520, net10.0 523, net11.0 521; doc\nexamples 28; Npgsql unit 41; provider integration net10.0 34 and net8.0 9; solution build 0 warnings; test assembly 100%\nline coverage, src uncovered lines unchanged.\n\nCloses #687\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* refactor: clear the InspectCode findings on the post-write hook\n\nCollect the save's header ids with LINQ, compare the full entity type name\ninstead of splitting it, pass the null hook without an array, and make the\ntest exception public.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-26T17:30:56-05:00",
          "tree_id": "fa1e2549220fa389e2ddd1d25fad33aa1350b311",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/7fe0e0068a3b3d92a7ece1087938d0064a62e4de"
        },
        "date": 1798324934527,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 4807754.5,
            "unit": "ns",
            "range": "± 98748.0456768639"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 30199151.333333332,
            "unit": "ns",
            "range": "± 1876187.6185190897"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 6142303,
            "unit": "ns",
            "range": "± 147035.814069226"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 46394814.666666664,
            "unit": "ns",
            "range": "± 7893137.237107457"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 10702898.666666666,
            "unit": "ns",
            "range": "± 7517752.561740599"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 46359382.5,
            "unit": "ns",
            "range": "± 9837170.125554046"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 51555718.833333336,
            "unit": "ns",
            "range": "± 4520325.130147756"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 157390314,
            "unit": "ns",
            "range": "± 57229538.70496351"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4c53321b4c60c96f6f9dee1fa4a690981c574cd4",
          "message": "feat: AuditOptions.SaveMode, audit rows in the same save as the data (#757)\n\n* feat: AuditOptions.SaveMode, audit rows in the same save as the data (#688)\n\nAuditSaveMode.TwoPass (default, unchanged), Automatic and SinglePass. In\none-save mode the header and detail rows are added to the change tracker\nbefore the save, so one SaveChanges writes data and history atomically,\nwith no transaction of AuditTrail's own and under EF Core's own execution\nstrategy (its retries reuse the same tracked rows).\n\n- Decision per entity type, from the finished model, stored on the\n  AuditEntityPlan (part 1): a key or audited property needs the database\n  when it is generated and is not a Guid EF Core generates in the app (a\n  key generated on add, or a property with a value generator, with no\n  default or computed SQL and no default value), or is a foreign key to\n  such a key. Found while testing: EF Core leaves a non-key Guid marked\n  ValueGeneratedOnAdd() with no generator to the database, so the issue's\n  \"Guid OnAdd with no default SQL\" rule is narrowed to that. HiLo and\n  sequences count as two passes.\n- Automatic: one save unless a type in the save needs two or the bulk\n  writer applies. SinglePass: never the bulk writer; the first save on a\n  model with offending members throws once per save with every\n  Type.Property listed (computed once per model, runtime annotation).\n- Both paths. AuditingDbContext: SaveSinglePass(Async). Interceptor:\n  SavingChanges adds the rows; failure hooks detach them; a later save\n  also drops rows a save left behind when an interceptor after ours threw.\n- #687 hooks in one-save mode run just before the save with the rows\n  final but Added; what they add joins the save; the read-only check\n  compares the rows with a copy taken first (count, state, values); a hook\n  that calls SaveChanges fails the save; a failed save undoes only what\n  the hooks did and the audit rows, leaving the user's entries pending.\n- acceptAllChangesOnSuccess: false works in one-save mode (the rows are\n  part of that save and are accepted with it).\n- Caveat (documented on SaveMode): in one-save mode AuditingDbContext\n  captures before SavingChanges interceptors run, as the interceptor\n  always has.\n\nTests (AuditSaveModeTests, both paths, sync and async): TwoPass saves\ntwice; Automatic once for app-generated values (insert/update/delete) and\ntwice for identity, default SQL, computed, rowversion and a foreign key to\nan identity key, recording the database's value; a mixed save twice;\nSinglePass throws listing every member; SinglePass skips the bulk writer,\nAutomatic keeps it; a failed one-save leaves no data or audit rows and a\nretry writes one set; caller-transaction rollback; a retrying execution\nstrategy; acceptAllChangesOnSuccess: false; hooks see the final rows in\neach mode, their writes join the save, tampering and saving fail, a throw\nis undone. AuditSavePlannerTests: each generated-value rule (sequence-style\nlong included; SQLite has no sequences, so that one is checked on the\nmodel), EF Core's Guid generation premise, keyless types, and the\nsingle-pass check computed once per model.\n\nUnit: net6 542, net8 634, net10 638, net11 636 passing; test assembly line\ncoverage 100% on every TFM. Not run here: provider integration tests\n(SQL Server / PostgreSQL / MySQL) in one-save mode.\n\nCloses #688\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: clear the InspectCode findings on the save mode tests\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n\n* refactor: number AuditSaveMode TwoPass, SinglePass, Automatic\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-26T21:08:56-05:00",
          "tree_id": "1ffb0a6934a2bb358bb89ac8bf7552f465daa0fb",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/4c53321b4c60c96f6f9dee1fa4a690981c574cd4"
        },
        "date": 1798337831272,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 2716715.6666666665,
            "unit": "ns",
            "range": "± 34617.217859518016"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Sqlite, BatchSize: 50, UseBulkInsert: False)",
            "value": 16211166.833333334,
            "unit": "ns",
            "range": "± 883594.6593983767"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 4710869.166666667,
            "unit": "ns",
            "range": "± 156353.0610711966"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: SqlServer, BatchSize: 50, UseBulkInsert: False)",
            "value": 46606933.333333336,
            "unit": "ns",
            "range": "± 4601144.632358815"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7463355.666666667,
            "unit": "ns",
            "range": "± 5690341.454901484"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: PostgreSQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 30630082.333333332,
            "unit": "ns",
            "range": "± 6338087.202102409"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 11884863.833333334,
            "unit": "ns",
            "range": "± 133560.2155371626"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: Oracle, BatchSize: 50, UseBulkInsert: False)",
            "value": 82428890.16666667,
            "unit": "ns",
            "range": "± 5090420.267274828"
          }
        ]
      }
    ],
    "Audit Interceptor Provider Benchmarks (MySQL net8.0)": [
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dcf7a63460f9098f09be9f5beb099ee68d003061",
          "message": "Merge pull request #293 from Chris-Wolfgang/protected/wire-provider-benchmarks-into-ci\n\nci: wire ProviderSaveChangesBenchmarks into the main-push trend chart",
          "timestamp": "2026-09-15T12:15:02-04:00",
          "tree_id": "bb15e0c4770c741b818500ac7347a19bce531873",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/dcf7a63460f9098f09be9f5beb099ee68d003061"
        },
        "date": 1789489456199,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 15439846.833333334,
            "unit": "ns",
            "range": "± 734270.4537493888"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 77085636,
            "unit": "ns",
            "range": "± 2476716.76842125"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3785f1e9e8a7e12c6b595e83c7a1b9defa6783dc",
          "message": "Merge pull request #294 from Chris-Wolfgang/dependabot/github_actions/github-actions-3aa15cda2b\n\nbuild(deps): bump reviewdog/action-actionlint from 1.73.3 to 1.73.4 in the github-actions group",
          "timestamp": "2026-09-15T12:28:01-04:00",
          "tree_id": "bfb07a1a541947b8e27c95c411a36d96754b055e",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/3785f1e9e8a7e12c6b595e83c7a1b9defa6783dc"
        },
        "date": 1789490279959,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 10545640.333333334,
            "unit": "ns",
            "range": "± 219796.43500369455"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 53634574.833333336,
            "unit": "ns",
            "range": "± 2921756.457442395"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ba3b3c7114078e5df8bf8e2374165ed277b82411",
          "message": "Merge pull request #298 from Chris-Wolfgang/fix/benchmarks-yaml-provider-failure-resilience\n\nfix: benchmarks.yaml resilience after a real production failure",
          "timestamp": "2026-09-15T16:13:34-04:00",
          "tree_id": "30c7abfbc7be8fb4401797d5e1141cfa37c3aba7",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/ba3b3c7114078e5df8bf8e2374165ed277b82411"
        },
        "date": 1789503776706,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17132242.333333332,
            "unit": "ns",
            "range": "± 461905.89502660965"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 87976789,
            "unit": "ns",
            "range": "± 4743007.186336217"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7e04a11191eb66bbdfa9239cd57c8c0a54dbe562",
          "message": "Merge pull request #307 from Chris-Wolfgang/chore/baseline-0.4.1\n\nchore(pack): advance PackageValidation baseline to 0.4.1",
          "timestamp": "2026-09-15T18:51:17-04:00",
          "tree_id": "5963320c3bffac604e5faab94473104efb5d547b",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/7e04a11191eb66bbdfa9239cd57c8c0a54dbe562"
        },
        "date": 1789513231740,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 16372817.833333334,
            "unit": "ns",
            "range": "± 156548.7209667755"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 82152410.33333333,
            "unit": "ns",
            "range": "± 1077129.2649006122"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e6bf9fd11e0354695f451de3cdb1507e409c830d",
          "message": "Merge pull request #309 from Chris-Wolfgang/baseline/scorecard-badge\n\ndocs: add OpenSSF Scorecard badge to README (baseline item 17)",
          "timestamp": "2026-09-15T21:56:06-04:00",
          "tree_id": "dc07530abd5dbae8af140a69cedd71a586437922",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/e6bf9fd11e0354695f451de3cdb1507e409c830d"
        },
        "date": 1789524318476,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 16362757.166666666,
            "unit": "ns",
            "range": "± 282393.1715575526"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 75874008.33333333,
            "unit": "ns",
            "range": "± 1699866.6072902111"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f068e6421119856259bf034f7d1a2a5042702167",
          "message": "chore: ship gitleaks pre-commit hook (baseline item 4) (#308)\n\n* chore: ship gitleaks pre-commit hook (baseline item 4)\n\nCopies .githooks/pre-commit from repo-template and documents\n`git config core.hooksPath .githooks` in CONTRIBUTING.md's Getting\nStarted steps, matching the template's wording. The hook runs\n`gitleaks protect --staged --redact` on each commit and blocks on a\nhit; if the gitleaks CLI isn't installed it warns and lets the commit\nthrough, since pr.yaml's \"Secrets Scan (gitleaks)\" catches the same\nthing in CI.\n\nCloses #299\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* fix: make .gitleaks.toml extend the built-in rules -- it defined none\n\nCopilot flagged on the hook that an allowlist-only .gitleaks.toml has no\ndetection rules. Verified against gitleaks v8.24.0 source and by\nexperiment, and it is worse than the hook: cmd/root.go loads\n(source)/.gitleaks.toml IN PLACE of the defaults whenever the file\nexists, and config.Translate only merges the built-in rules when\n[extend] useDefault = true. pr.yaml's \"Secrets Scan (gitleaks)\" runs\n`gitleaks detect --source .` with no --config, so it has been loading\nthis rule-less file too -- the CI gate has been passing while scanning\nfor nothing.\n\nRepro (throwaway repo, one commit with a synthetic ghp_ token):\n  no .gitleaks.toml            -> leaks found: 1  (built-in rules)\n  this repo's file, as-was     -> no leaks found  (zero rules)\n  this repo's file + [extend]  -> leaks found: 1\n\nSafe to turn on here: a full-history scan of AuditTrail (437 commits)\nwith the fixed config finds nothing, so CI will not go red on merge.\n\nThe same allowlist-only file ships from repo-template and is present\nin every fleet repo -- tracked separately; this PR fixes AuditTrail only.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-15T22:25:14-04:00",
          "tree_id": "9bed683e75521cfa498e41fa3ed0cb98d92fec63",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/f068e6421119856259bf034f7d1a2a5042702167"
        },
        "date": 1789526064220,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17685231.333333332,
            "unit": "ns",
            "range": "± 903435.8835503121"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 81605440.66666667,
            "unit": "ns",
            "range": "± 4040339.9496845976"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "98f42d4f2411b6dd473bfd5a5e95dac1b715ea68",
          "message": "chore: add changelog fragment tooling (baseline item 19, part 1 of 2) (#311)\n\n* chore: add changelog fragment tooling (baseline item 19, part 1 of 2)\n\nCopies scripts/changelog.ps1 and changelog/unreleased/README.md from\nrepo-template verbatim, and creates the `no-changelog` label the check\nhonours. This is the non-protected half; the pr.yaml `changelog-check`\njob follows in a separate protected PR and MUST merge after this one --\nthat job fails closed if scripts/changelog.ps1 is not already on main\n(it refuses to run a PR-controlled copy of its own validator).\n\nVerified against this repo's layout: `bump` reads the em-dash\n\"## [0.4.1] — 2026-09-15\" heading as 0.4.1 -> 0.4.2; `check` fails on\na src/ change with no fragment, passes with the no-changelog label or\nan added fragment, and rejects a malformed fragment.\n\nRefs #304\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* fix: close a fragment-check bypass; align CHANGELOG headings with the tool\n\nTwo Copilot findings on the changelog tooling, both verified:\n\n1. `check` counted ANY added path under changelog/unreleased/ as a\n   fragment, but Get-Fragments only enumerates direct *.md children --\n   so `changelog/unreleased/sub/x.md` or `y.txt` satisfied the gate while\n   never being validated or assembled. Reproduced (src/ change + only\n   those two files -> passed). Predicate now requires a direct .md child;\n   the same probe now fails, and a real fragment still passes.\n\n2. `assemble` writes `## [x.y.z] - date` (Keep-a-Changelog's hyphen) but\n   every existing heading here used an em dash. Fixed in CHANGELOG.md,\n   not the script: the file's own header claims Keep-a-Changelog, whose\n   format is the hyphen, and the script is shared template code.\n   Normalized the 7 existing headings; a scratch `assemble` now inserts\n   a heading identical in form to its neighbours.\n\nFix 1 also applies to repo-template's copy; raised separately.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T10:47:01-04:00",
          "tree_id": "fe6fcee478794145ab3944da2da870d30ad5f38a",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/98f42d4f2411b6dd473bfd5a5e95dac1b715ea68"
        },
        "date": 1789570597977,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 20595333.166666668,
            "unit": "ns",
            "range": "± 3740847.181522433"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 88618107.66666667,
            "unit": "ns",
            "range": "± 7581413.123942022"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "af91d11f2b6165aff20e72988bcc9fe716bbf384",
          "message": "ci: add security-alert triage workflow (baseline item 20) (#310)\n\n* ci: add security-alert triage workflow (baseline item 20)\n\nCopies .github/workflows/security-alerts.yml and scripts/security-alerts.ps1\nfrom repo-template verbatim. The script ships in the same PR because the\nworkflow sparse-checks-out scripts/security-alerts.ps1 at run time -- a\nworkflow-only split would land a nightly job that can't find its own\nlogic (the protected-file-split \"needs supporting files\" lesson).\n\nNightly it opens one `security`-labelled issue per open code-scanning,\nsecret-scanning, and Dependabot alert, and closes each when its alert\ncloses; Mondays it posts a stale-alerts summary. Issues are matched by\na body marker, so the existing `security`-labelled baseline issues are\nignored, not touched.\n\nHeads-up for the first run: AuditTrail currently has 13 open\ncode-scanning alerts (10 Scorecard -- 7 of them the known\npull_request_target finding on pr.yaml -- and 3 InspectCode), so\nexpect ~13 new issues the first night. That is the intended\n\"surface them for triage\" behaviour, not a bug.\n\nSecret-scanning and Dependabot reads need a SECURITY_ALERTS_TOKEN\nrepository secret (fine-grained PAT: Secret scanning alerts read,\nDependabot alerts read, Metadata read). Without it those two kinds are\nskipped with a notice; code-scanning works on GITHUB_TOKEN alone.\n\nCloses #305\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* fix: harden security-alerts workflow and script per review\n\nFour Copilot findings, each checked against the code/API before acting:\n\n- Both privileged checkouts now pin `ref: main`. Without it a\n  workflow_dispatch checks out the branch selected at dispatch, so a\n  branch carrying an edited scripts/security-alerts.ps1 would run with\n  SECURITY_ALERTS_TOKEN (a PAT scoped to every repo's secret-scanning\n  alerts), issues: write and, in the autofix job, security-events:\n  write. Requires write access to trigger, but it is the same\n  trusted-from-main rule pr.yaml already applies to its config and\n  validator, and costs nothing on schedule runs (already main).\n\n- Get-TrackedIssues: the issues listing is newest-first (confirmed\n  against the live API) and state=all includes closed summaries, so the\n  last-assignment-wins loop let an older CLOSED summary displace the\n  newer OPEN one -- the next run would then open a duplicate summary\n  instead of commenting. Now keeps the OPEN summary (else the newest).\n\n- Autofix mode: a failed `gh issue comment` was piped to Out-Null and\n  never counted, contradicting the documented \"exit 1 if any issue\n  create/close/comment failed\" contract. Now counted, and the mode\n  exits 1 when any write failed. Deliberately NOT treating a rejected\n  autofix POST as a failure: 403/404 there means \"not enabled\" or \"no\n  autofix for this alert\", an expected outcome that is already\n  recorded on the issue -- failing the job for it would be noise.\n\nAll three script/workflow changes apply to repo-template's copies too;\nraised separately.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T11:14:43-04:00",
          "tree_id": "70d4c09da8c1d49368955a3772071eca74009599",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/af91d11f2b6165aff20e72988bcc9fe716bbf384"
        },
        "date": 1789572180370,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 14080101.833333334,
            "unit": "ns",
            "range": "± 745976.7534798476"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 38889654.666666664,
            "unit": "ns",
            "range": "± 5726761.415049289"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "398492e2c0edab930643133d32b42e57ed30f22e",
          "message": "ci: add changelog-fragment check to pr.yaml (baseline item 19, part 2 of 2) (#312)\n\n* ci: add changelog-fragment check to pr.yaml (baseline item 19, part 2 of 2)\n\nAdds the template's `changelog-check` job, placed before inspectcode as\nin the template, with the checkout pinned to the SHA this repo already\nuses. Fails any non-Dependabot PR that changes src/ without adding a\nfragment under changelog/unreleased/ (or carrying `no-changelog`).\n\nORDERING: merge only after #311 (scripts/changelog.ps1 + fragment dir)\nis on main. The job deliberately fails closed if the script is missing\nfrom origin/main, refusing to run a PR-controlled copy of its own\nvalidator -- so merging this first would fail every subsequent PR.\n\nCloses #304\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* fix: fetch main fully in changelog-check -- shallow base breaks the merge base\n\nCopilot flagged that `git fetch origin $BASE_SHA --depth=1` leaves the\nbase commit shallow. Reproduced: a PR branched 5 commits behind main,\nchecked out CI-style (PR head only, full depth), then main --depth=1\nand BASE_SHA --depth=1 -> `git diff BASE...HEAD` fails with \"fatal: no\nmerge base\". That is the normal state of any PR once anything else has\nmerged, so the template job as written would have failed valid PRs.\nDropping --depth=1 from both fetches keeps the repo unshallow;\nre-tested the same scenario and the check passes. Cost is negligible:\nthe PR head's history already contains most of main's.\n\nSame defect is in repo-template's pr.yaml; raised separately.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T11:32:19-04:00",
          "tree_id": "1a4014060fe5bbc3f4eae8d737f6af7f8a702072",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/398492e2c0edab930643133d32b42e57ed30f22e"
        },
        "date": 1789573178205,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 15005741.5,
            "unit": "ns",
            "range": "± 674576.9148518203"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 68644053.83333333,
            "unit": "ns",
            "range": "± 1273858.161500853"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "64d2d49c9711d11675700c1d6d1bee9ef0e21c83",
          "message": "ci: pin every workflow action to a commit SHA with an exact # vX.Y.Z comment (#315)\n\nRan repo-template's scripts/pin-actions.ps1 -PinTags: tag references become\nSHA pins and major-only comments (# v7) become the exact tag on the pinned\ncommit (# v7.0.1), so zizmor's ref-version-mismatch stops firing when the\nmajor tag moves on. Only the ref/comment text changed. Dependabot keeps the\nprecision it finds, so this stays converted.\n\n51 already exact, 51 line(s) rewritten, 0 tag reference(s), 0 pinned SHA(s) with no tag\n\nRefs Chris-Wolfgang/repo-template#447\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T21:44:54-04:00",
          "tree_id": "e31eae5f75be0c8b264e6550539eb55482e906d6",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/64d2d49c9711d11675700c1d6d1bee9ef0e21c83"
        },
        "date": 1789610100844,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 13139189,
            "unit": "ns",
            "range": "± 569745.039880998"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 59776882.166666664,
            "unit": "ns",
            "range": "± 3006933.6948849293"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "def5bca69c42fbb03b15caf5884cf1ca0a7cbadf",
          "message": "chore: take template updates via scripts/upgrade.ps1 (safe bucket) + .template-version (#339)\n\n* chore: take template updates via scripts/upgrade.ps1 (safe bucket) and stamp .template-version\n\nBase = repo-template 44d150679 (last template sync in this repo's history).\nIn sync : 3 file(s);Safe    : 23 file(s);Review  : 20 file(s);\n\nApplied the safe bucket (template changed, local untouched since the base, or\nnew in the template), plus: license-audit.yaml taken from the template where\nthe local allowlist was a subset (old .github/license/ layout removed),\ntfm-parity wired into pr.yaml Stage 2 + build-pr.ps1 where the anchors exist,\nand .template-version stamped with this repo's placeholder values. Review\nbucket (customised here AND changed upstream) untouched; sidecars discarded.\n\nRelease build of the solution after the change: ok\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* chore: keep this repo's own license-audit workflow (generates the packed THIRD-PARTY-NOTICES.md); drop the template's config\n\nThe sweep took the template's nuget-license workflow because the allowlist was a\nsubset, but AuditTrail's workflow is a different tool (dotnet-project-licenses)\nthat also generates THIRD-PARTY-NOTICES.md, which every src package includes.\nRestored the original workflow and .github/license/; removed the unconsumed\n.github/license-audit/*. Template follow-up: notices generation.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* chore: review follow-ups (round 4)\n\n- `scripts/Setup-BranchRuleset.ps1` updated to the template version (the old copy lacked `-RequireLinearHistory`, which `Fix-BranchRuleset.ps1` now passes); repository placeholder filled\n- `.github/workflows/sbom.yaml`: updated to the template version from repo-template#572 (exact net10.0 match / workload restore)\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-17T20:53:06-04:00",
          "tree_id": "ee65819005040b0b858d2bf84d19909d6daba449",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/def5bca69c42fbb03b15caf5884cf1ca0a7cbadf"
        },
        "date": 1789693329902,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 16743231.666666666,
            "unit": "ns",
            "range": "± 517778.8797327807"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 76135179,
            "unit": "ns",
            "range": "± 1242377.9728371718"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5259cfa2882d2a0af4368c264cbe4509110f4ba6",
          "message": "ci(guard): configuration-only PRs pass the protected-file guard; mixed PRs fail and cannot be bypassed (#341)\n\nTemplate change repo-template#582: a PR whose only changes are protected files\n(workflows, Directory.Build.props, .editorconfig, ...) passes the guard with a\nwarning banner and merges on review with the ruleset active; a PR that mixes\nprotected files with anything else fails and must be split. The diff is now\ntaken against the merge base with main, so a PR that is merely behind main is\nnot blamed for files main changed since it branched. Ends the\ndisable-ruleset / merge / re-enable routine.\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-19T09:15:23-04:00",
          "tree_id": "86c36e908103869e23f769e219ce60b1603c88a7",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/5259cfa2882d2a0af4368c264cbe4509110f4ba6"
        },
        "date": 1789824278066,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17074237,
            "unit": "ns",
            "range": "± 703212.5173651277"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 83918310,
            "unit": "ns",
            "range": "± 3329714.336109481"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3119c13cc468b35bdf5a576b9162cda335d5512f",
          "message": "ci(guard): find the merge base on a shallow checkout and fail closed when it cannot (#342)\n\nrepo-template#584: the detect job's checkout is depth 1, so the guard's\nthree-dot diff had no merge base, failed silently and reported \"no protected\nconfiguration files changed\" for every PR. Deepen the PR head until a merge\nbase exists, diff against it explicitly, and error out if none can be found.\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-19T13:46:48-04:00",
          "tree_id": "0c0b1b53d52504339dc4e826fc9aed3de5b6f0d2",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/3119c13cc468b35bdf5a576b9162cda335d5512f"
        },
        "date": 1789840570495,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17274449.333333332,
            "unit": "ns",
            "range": "± 218885.93144680024"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 83043948.33333333,
            "unit": "ns",
            "range": "± 1063561.5860401941"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "acaafb63efe4655b0e560f032b44b00056ebe218",
          "message": "chore(deps): bump the github-actions group with 4 updates (#348)\n\nBumps the github-actions group with 4 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [benchmark-action/github-action-benchmark](https://github.com/benchmark-action/github-action-benchmark), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.37.9 to 4.38.0\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/v4.37.9...b96794f015dfd88f77b49b1c93e0fa7110f94c63)\n\nUpdates `benchmark-action/github-action-benchmark` from 1.22.1 to 1.22.2\n- [Release notes](https://github.com/benchmark-action/github-action-benchmark/releases)\n- [Changelog](https://github.com/benchmark-action/github-action-benchmark/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/benchmark-action/github-action-benchmark/compare/52576c92bccf6ac60c8223ec7eb2565637cae9ba...4322e5726e6334590d251fc4f92bec0efafc45dc)\n\nUpdates `github/codeql-action/init` from 4.37.9 to 4.38.0\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/cdf488f595d80d6e07e03d4674febd5ab45fa938...b96794f015dfd88f77b49b1c93e0fa7110f94c63)\n\nUpdates `github/codeql-action/analyze` from 4.37.9 to 4.38.0\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/cdf488f595d80d6e07e03d4674febd5ab45fa938...b96794f015dfd88f77b49b1c93e0fa7110f94c63)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.38.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: benchmark-action/github-action-benchmark\n  dependency-version: 1.22.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.38.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.38.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-22T12:50:44-04:00",
          "tree_id": "4507567bdac7722a78ee35eee2cd1aedef806008",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/acaafb63efe4655b0e560f032b44b00056ebe218"
        },
        "date": 1790096406713,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 16550242.666666666,
            "unit": "ns",
            "range": "± 1346574.1764441845"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 77413179,
            "unit": "ns",
            "range": "± 4104227.0656096744"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c82bcc17b0a9456708c00cd78e9336683c26c7fc",
          "message": "Bump the dotnet-dependencies group with 14 updates (#349)\n\nBumps Meziantou.Analyzer from 3.0.228 to 3.0.259\nBumps Microsoft.AspNetCore.Identity.EntityFrameworkCore from 10.0.11 to 10.0.12\nBumps Microsoft.Bcl.TimeProvider from 10.0.11 to 10.0.12\nBumps Microsoft.Data.SqlClient from 7.0.2 to 7.0.3\nBumps Microsoft.EntityFrameworkCore.Design from 10.0.11 to 10.0.12\nBumps Microsoft.EntityFrameworkCore.SqlServer from 9.0.19 to 9.0.20\nBumps Microsoft.EntityFrameworkCore.Tasks from 10.0.11 to 10.0.12\nBumps Microsoft.Extensions.DependencyInjection.Abstractions from 10.0.11 to 10.0.12\nBumps Microsoft.Extensions.Hosting from 10.0.11 to 10.0.12\nBumps Microsoft.Extensions.Logging.Abstractions from 10.0.11 to 10.0.12\nBumps Microsoft.SourceLink.GitHub from 10.0.400 to 10.0.401\nBumps SonarAnalyzer.CSharp from 10.33.0.1635 to 10.34.0.3385\nBumps System.Configuration.ConfigurationManager from 10.0.11 to 10.0.12\nBumps System.Security.Cryptography.Xml from 10.0.11 to 10.0.12\n\n---\nupdated-dependencies:\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.259\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.AspNetCore.Identity.EntityFrameworkCore\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Bcl.TimeProvider\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Data.SqlClient\n  dependency-version: 7.0.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.EntityFrameworkCore.Design\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.EntityFrameworkCore.SqlServer\n  dependency-version: 9.0.20\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.EntityFrameworkCore.Tasks\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection.Abstractions\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Hosting\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 10.0.401\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.34.0.3385\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Configuration.ConfigurationManager\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Xml\n  dependency-version: 10.0.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-09-22T13:17:49-04:00",
          "tree_id": "e8c43eb41e38b34e4be108da981d703b70288a88",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/c82bcc17b0a9456708c00cd78e9336683c26c7fc"
        },
        "date": 1790098098214,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11326935.666666666,
            "unit": "ns",
            "range": "± 340145.29324148135"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 57496759.833333336,
            "unit": "ns",
            "range": "± 3338114.871247593"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c0b4bbeb8d1ae7b33815b65f47c53a1b2db49b0c",
          "message": "security(ci): silence zizmor self-repository on the docfx call, with the reason (#352)\n\nzizmor flags `uses: ./.github/workflows/docfx.yaml` and asks for GitHub's\ndedicated `$/` self-repository syntax. We cannot switch yet: actionlint is a\nrequired check here and rejects `$/` until rhysd/actionlint#732 ships. The\nalert has therefore been sitting open with nothing to do about it.\n\nrepo-template resolved this by keeping `./` and carrying a rule-specific inline\nignore plus the reason and the exit condition. This takes the same four lines,\nso the alert closes and the next reader learns why the preferred syntax is not\nin use and when to switch.\n\nNo behaviour change: the workflow call is byte-identical apart from the comment.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-23T10:47:56-04:00",
          "tree_id": "c98ddde8b1c5f41f6af4b1310d4992e481e7d859",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/c0b4bbeb8d1ae7b33815b65f47c53a1b2db49b0c"
        },
        "date": 1790175485199,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 18438430.833333332,
            "unit": "ns",
            "range": "± 602583.6919211582"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 84934808,
            "unit": "ns",
            "range": "± 4178800.7827759627"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a3bbe78a1cb788e154b474652db065170b627466",
          "message": "fix(cli): unsubscribe the Ctrl+C handler before the token source is disposed (#355)\n\n* fix(cli): unsubscribe the Ctrl+C handler before the token source is disposed\n\nClears the repository's three open InspectCode warnings. Each was checked\nagainst the code rather than taken on the analyzer's word; all three were real.\n\nAccessToDisposedClosure, Cli/Program.cs:37 — the genuine bug. Console.CancelKeyPress\nis a STATIC event, so the handler added in Main outlives the method. `cancellation`\nis a `using` local, so once Main returns the CancellationTokenSource is disposed\nwhile the handler is still subscribed; a Ctrl+C arriving in that window calls\nCancel() on a disposed source and throws during shutdown. The handler is now held\nin a variable and removed in the existing finally block.\n\nRedundantCast, EntityFrameworkCore/Internal/AuditCapture.cs:91 — correct, and this\nis the finding class that most often is not, so it was verified: ReadKeyValues\nreturns IReadOnlyList<object?> and object?[] converts to it but not the reverse,\nso best-common-type resolution already produces IReadOnlyList<object?> and the\ncast changes nothing. Rather than just deleting it, the variable now states its\ntype and the conditional is target-typed - which is what the sibling\nResolvePostSaveKey already does, via its return type.\n\nInvalidXmlDocComment, Npgsql test support — <paramref name=\"connection\"/> on a\nCLASS summary, where there is no such parameter; `connection` belongs to\nBeginBinaryImport. Now <c>connection</c>. Documentation only.\n\nTEST-CODE CHANGE: one XML doc comment in\ntests/.../TestSupport/FakeNpgsqlBinaryImporterFactory.cs. No behaviour, no\nassertions, no coverage effect.\n\nVerified locally: EntityFrameworkCore builds clean on net6.0, net8.0 and net10.0\n(0 Error(s)); tests pass 286/307/309 across those three TFMs, Npgsql unit 23/23,\nCli unit 30/30.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* chore: re-fire CI so the perf-impact-acknowledged label is visible to the gate\n\nEmpty on purpose. pr-benchmarks.yaml reads the override label from the event\npayload:\n\n  LABELS: ${{ join(github.event.pull_request.labels.*.name, ',') }}\n\nand its trigger has no `labeled` type, so adding the label neither starts a run\nnor reaches a re-run - a re-run replays the original payload, which predates the\nlabel. A fresh `synchronize` event is the only way to make the documented\noverride take effect.\n\nThe three benchmarks over threshold are all _without_audit control paths, which\nthis PR cannot touch: it changes a CLI event-handler unsubscribe, a redundant\ncast whose removal emits identical IL, and an XML doc comment. Every audited path\nis flat or faster in the same run and allocations are unchanged. Reasoning in full\non the PR.\n\nWorth fixing separately: adding `labeled` to that workflow's trigger types would\nmake the override work as documented, without an empty commit.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* fix(cli): close the shutdown race the unsubscribe alone left open\n\nReview finding on Program.cs:74, and it is right. Removing the handler stops\nFUTURE invocations; it does not wait for one already dispatched.\nConsole.CancelKeyPress runs handlers on their own thread, so a Ctrl+C that\narrived moments before Main returned can still be inside the lambda when the\n`using` disposes the CancellationTokenSource - reproducing the exact\nObjectDisposedException the previous commit claimed to prevent. A narrower\nwindow than the original bug, but the same bug, and the claim was wrong.\n\nMoved into ConsoleCancellationBridge. Disposal unsubscribes and then takes the\nsame lock the callback holds, so it cannot return until any in-flight callback\nhas left; the callback re-checks a shutdown flag under that lock and does\nnothing if it lost the race. The bridge is declared AFTER `cancellation` in\nMain, so `using` disposes it FIRST - unsubscribe and drain, then dispose the\nsource.\n\nExtracting it was not only for tidiness: the inline lock pushed Main to 70 lines\nand MA0051 (max 60) failed the Release build locally. Caught before pushing.\n\nVerified: build 0 Error(s), Cli unit tests 30/30, and `audittrail --help` runs\nand exits 0.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* fix(cli): use System.Threading.Lock for the shutdown gate\n\nThe bridge added in 4bde2c3 guarded itself with a plain `object`, which tripped\nMA0158 (\"Use System.Threading.Lock\") - a NEW InspectCode alert introduced by the\nvery PR that clears three of them.\n\nSystem.Threading.Lock exists on net9.0+ and this project targets net10.0 only,\nso there is no multi-TFM conditional to worry about. C# 13 recognises it in a\n`lock` statement, so the statement bodies are unchanged; it takes the dedicated\nlock path rather than Monitor.\n\nVerified: build 0 Error(s), Cli unit tests 30/30.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-23T20:03:57-04:00",
          "tree_id": "e7b2ffd330decff928254b446c8c03a18cb81695",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/a3bbe78a1cb788e154b474652db065170b627466"
        },
        "date": 1790208785604,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 18580131.833333332,
            "unit": "ns",
            "range": "± 485053.9963553886"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 93508000,
            "unit": "ns",
            "range": "± 11478967.134757074"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f98d1ee6611ba33f10e8c43fb1dc449cccd292f4",
          "message": "ci: re-run the gates on push to main so main's InspectCode alerts refresh (#358)\n\n* ci: re-run the gates on push to main so main's InspectCode alerts refresh\n\n#351 swapped this workflow from pull_request_target to pull_request. That fixed\neight critical DangerousWorkflow alerts, but it silently broke something I did\nnot port at the time: under pull_request_target the InspectCode SARIF was\nattributed to refs/heads/main, and under pull_request it is attributed to\nrefs/pull/N/merge. Main is therefore never re-scanned, and an alert stays open\nafter the code that caused it is fixed - which is exactly what #355 would have\nleft behind for alerts #528/#531/#536 and issues #333/#334/#335.\n\nrepo-template's pr.yaml has carried the push trigger and this rationale all\nalong. Porting it is four changes, not one, because this workflow still has the\nPR-shaped pieces the template moved out:\n\n- push: branches [main] added.\n- The protected-file classifier is gated to pull_request. It diffs the PR\n  against its merge base; on a push there is no PR and it would fail closed.\n- changelog-check is gated to pull_request. It reads\n  github.event.pull_request.base.sha, which a push does not have.\n- inspectcode-upload-sarif now allows push. Its fork/Dependabot guard, added in\n  #351, tests github.event.pull_request.head.repo.full_name - empty on a push,\n  so without this the one job the trigger exists for would skip and the change\n  would accomplish nothing.\n\nChecked every remaining github.event.pull_request reference for push behaviour:\nthe concurrency group falls back to github.ref, and the six \"fetch trusted\nconfiguration from main\" steps are no-ops when the run is already on main.\n\nCost, stated plainly: one full matrix run per merge to main.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* ci: gate the trusted-config restoration to pull_request\n\nReview finding on this PR, and it corrects something I asserted. When I added the\npush trigger I checked every github.event.pull_request reference and called the\nsix \"fetch trusted configuration from main\" steps harmless on push - \"no-ops when\nthe run is already on main\". That is only true if main does not move.\n\nIt does. Those steps run `git fetch origin main:main-branch` and overwrite the\nchecked-out files from the MOVING main ref, not from the pushed SHA. If another\ncommit lands while the run is executing - routine here, several PRs often merge\nin a row - the run for SHA A is built and scanned with SHA B's configuration, so\nit no longer validates the merged result the trigger exists to validate.\n\nThe gitleaks job had the same problem and no guard at all: it fetched\n.gitleaks.toml from main unconditionally, so a push run could be scanned with a\nlater commit's allowlist.\n\nAll seven are now pull_request only. This does not weaken anything: on a push the\nchecked-out files ARE the trusted configuration, because the run is on main at\nthe pushed commit. Restoring them was never doing useful work there.\n\nRe-audited every remaining github.event.pull_request reference: PR_NUMBER sits\ninside the step gated above it, BASE_SHA/PR_LABELS inside changelog-check's\njob-level gate, and the SARIF upload's reference is the || branch after\ngithub.event_name == 'push' short-circuits.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-23T20:45:40-04:00",
          "tree_id": "db08246bb2e711bf616cac9ac2a050498e801ef9",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/f98d1ee6611ba33f10e8c43fb1dc449cccd292f4"
        },
        "date": 1790211693630,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 16121731.833333334,
            "unit": "ns",
            "range": "± 374543.1505732461"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 78769743,
            "unit": "ns",
            "range": "± 3434203.338117299"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6a2838fddc4442e9a936159b9c98758eeba316da",
          "message": "fix(ci): keep the benchmark-regression label description under GitHub's limit (#357)\n\nSurfaced by the run behind #354:\n\n  HTTP 422: Validation Failed (.../labels)\n  description is too long (maximum is 100 characters)\n\nThe description is 104 characters. `|| true` keeps that from failing the step,\nso the consequence is quiet rather than loud: the label is never created or\nupdated from this workflow, and every run logs a 422 that reads like a real\nfailure while triaging something else - which is exactly what it cost while\ntriaging #354.\n\nShortened to 82 characters. The comment above the call already explains why\nlabel creation matters here (the first real run of this handler failed outright\nbecause `gh issue create --label` hard-fails on a missing label), so the fix\nbelongs with it.\n\nChecked the other three label-creating workflows in this repository -\ncoyote.yaml (53), fuzz.yaml (54) and shadow.yaml (73) are all within the limit.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-23T21:30:57-04:00",
          "tree_id": "622c33b204ff2aaa5c2157fc16df67d295780e7e",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/6a2838fddc4442e9a936159b9c98758eeba316da"
        },
        "date": 1790214014933,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 15475629,
            "unit": "ns",
            "range": "± 727575.7715846509"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 78505900,
            "unit": "ns",
            "range": "± 2068327.225396649"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "094696ac88e1d6f48b63d7dd8d415bbefced1dc9",
          "message": "fix(shadow): compare against 0.4.1, not a package three releases old (#356)\n\nTriaging #347 turned up why the shadow gate fired: BaselineVersion is still\n0.2.1, while 0.3.0, 0.4.0 and 0.4.1 have all shipped since.\nPackageValidationBaselineVersion was bumped to 0.4.1 after the release; this\nproperty was not.\n\nThe gate is therefore not measuring what it is for. It compares main against a\npackage three releases old, so every accumulated change since 0.2.1 reads as a\nregression - and, worse in the other direction, a regression introduced since\n0.4.1 is invisible inside that larger delta. Both failure modes are silent.\n\nBumped to 0.4.1 and the comment now says the property must be bumped after each\nrelease alongside PackageValidationBaselineVersion, so the next release does not\nrepeat it.\n\nVerified the baseline package restores and the sample builds against it\n(-p:UseBaselinePackage=true, 0 Error(s)).\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-23T22:19:23-04:00",
          "tree_id": "6a4da2281d87c90f0618cb80d2ba6bffe65ec168",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/094696ac88e1d6f48b63d7dd8d415bbefced1dc9"
        },
        "date": 1790216900613,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 13052362,
            "unit": "ns",
            "range": "± 2335800.9506865093"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 57571341,
            "unit": "ns",
            "range": "± 1116515.722517153"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b9e798fc6af7a0429f1e15cedc345ce8e8f46eb3",
          "message": "ci(release): attach the SLSA provenance bundle to the GitHub Release (#359)\n\nAuditTrail has attested every release since #47 - attest-build-provenance binds\neach .nupkg by SHA-256 to this repository, commit and workflow run, signed\nkeylessly through the job's OIDC identity. That lands in GitHub's attestation\nstore, which is what `gh attestation verify` reads, exactly as SECURITY.md\ndocuments.\n\nTooling that audits the RELEASE PAGE never queries that store. OpenSSF\nScorecard's Signed-Releases check looks for an asset whose name ends in\n.intoto.jsonl, finds .nupkg and .bom.json, and scores 0 - a false negative on a\nrepository that has been doing this correctly for months. Anyone reading the\nrelease page without the gh CLI is in the same position.\n\nThe bundle the action writes IS that document. It is now copied to\nAuditTrail-<tag>.intoto.jsonl and attached alongside the packages.\n\nTo be exact about what this buys: NOTHING cryptographic. The attestation was\nalready real and already verifiable. This only makes the same evidence visible\nwhere tools and people look for it.\n\nUnlike repo-template, attesting and attaching already happen in the same job\nhere (update-release-artifacts holds contents/id-token/attestations write), so\nno artifact round-trip is needed. Staging fails loudly if the action reports no\nbundle, rather than letting the upload quietly omit it.\n\nSame change at source in repo-template#647.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-24T10:41:35-04:00",
          "tree_id": "aea83e2cd8afd8ca30690dea3ce1bcca4d0659a9",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b9e798fc6af7a0429f1e15cedc345ce8e8f46eb3"
        },
        "date": 1790261467545,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17007338.166666668,
            "unit": "ns",
            "range": "± 651138.3307395851"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 90660613.16666667,
            "unit": "ns",
            "range": "± 8945284.549604911"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f0d326e87d84895b2dc807431c7d6672ca067615",
          "message": "ci(benchmarks): let the perf-impact-acknowledged label re-trigger the gate (#361)\n\n* ci(benchmarks): let the perf-impact-acknowledged label re-trigger the gate\n\nThe workflow documents an override - \"Add the 'perf-impact-acknowledged' label to\noverride\" - that could not work. The gate reads the label from the event payload:\n\n  LABELS: ${{ join(github.event.pull_request.labels.*.name, ',') }}\n\nand the trigger had no `labeled` type, so adding the label started nothing, and a\nre-run replays the ORIGINAL payload, which predates the label. On #355 the only\nway through was an empty commit, which re-runs every workflow on the PR rather\nthan this one.\n\n`labeled` added to the trigger types (with the three defaults spelled out, since\nnaming any type replaces them all). The job then ignores label events other than\nthe override, so an unrelated label does not pay for a full base-and-head\nBenchmarkDotNet run.\n\nKnown trade-off: on an unrelated label the job is skipped, and that skipped check\nrun becomes the latest for \"Benchmark delta vs base\" - visually superseding an\nearlier failure. It is not a required check so nothing is unblocked by it, but\nthe alternative is re-running the whole suite on every label. Raised on the PR so\nthe choice is visible rather than buried here.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* ci(benchmarks): re-evaluate when the override label is removed too\n\nReview finding, and it is the symmetric half of what this PR set out to fix.\nAdding the label now re-runs the gate; removing it did not. So an acknowledged\nrun stayed green after the acknowledgement was withdrawn - the check and its\ncomment kept asserting an override that no longer existed, which is worse than\nthe original bug because it reads as a pass rather than as something stuck.\n\n`unlabeled` added to the trigger types, and the job guard now covers both label\nactions while still ignoring every other label, so an unrelated add or remove\ndoes not pay for a full base-and-head BenchmarkDotNet run. `github.event.label`\nis populated for both actions, so the same condition works for each.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-24T14:28:15-04:00",
          "tree_id": "9a90e29341169940736d80e742b1e1f66efc6e72",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/f0d326e87d84895b2dc807431c7d6672ca067615"
        },
        "date": 1790275362214,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 110006575.16666667,
            "unit": "ns",
            "range": "± 172239638.23879156"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 99277097.83333333,
            "unit": "ns",
            "range": "± 62680939.5539836"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a266291ac5939eb729d8f39d1dde6ff26743429f",
          "message": "ci: retire the inline guard and the trusted-config restoration (#362)\n\n* ci: retire the inline guard and the trusted-config restoration\n\nFinishes the migration #351 started. That PR moved pr.yaml to `pull_request` and\nadded protected-files.yaml; this removes what the old pull_request_target model\nneeded and the new one does not. repo-template completed the same migration and\ncarries none of these steps.\n\nRemoved, 429 lines across eight jobs:\n\n- \"Detect protected configuration file changes\" (61 run-lines) inside the\n  REQUIRED \"Detect .NET Projects\" job. Protected Files Guard now does this\n  properly - from main, with no checkout, reading the PR's file list through the\n  API - and is a required check as of today. The inline copy ran from the PR's\n  OWN pr.yaml under `pull_request`, so it looked like a gate and was not one. A\n  required check that cannot be trusted is worse than no check there.\n- Seven \"Fetch trusted configuration files from main branch\" steps, plus the\n  gitleaks and changelog-script equivalents. Under `pull_request` the PR's own\n  copies are what run and what reviewers see; restoring main's versions over them\n  made CI validate something other than the merged result. They were also the\n  source of the race found on #358 (the fetch takes the MOVING main ref) and of\n  the .editorconfig-collapse bug recorded in the fleet notes.\n\nWhat replaces them: a PR cannot weaken a gate and pass it in the same change,\nbecause Protected Files Guard fails any PR mixing a protected file with anything\nelse, and nothing bypasses it. A configuration-only PR runs CI with the new\nconfiguration and is reviewed on its own - the documented, intended behaviour.\n\nKept deliberately: the TFM-parity step's own fetch of scripts/tfm-parity.ps1 from\nmain. Different purpose (the script may not be on the branch yet) and it skips\ngracefully; not part of this pattern.\n\ndetect-projects keeps its has-projects output and every required job name still\nexists.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* docs(ci): the changelog check runs the PR's own script now, so say that\n\nReview finding. Removing \"Fetch trusted changelog script from main\" left the\ncomment above changelog-check still claiming the script \"is taken from main so a\nPR cannot weaken its own check\". That is now false, and falsely reassuring - it\ndescribes an integrity mechanism this workflow no longer has.\n\nThe comment now says what is true: the script, the fragments and the diff all\ncome from the PR head, and integrity comes from the guard instead -\nscripts/changelog.ps1 is a protected file, so protected-files.yaml fails any PR\nchanging it alongside anything else, and a change to it can only land as a\nconfiguration-only PR reviewed on its own.\n\nChecked the other comments the removal could have stranded. The tfm-parity one at\nline 440 makes the same claim and is still TRUE - that step's own fetch of\nscripts/tfm-parity.ps1 from main was deliberately kept - so it is left alone.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-24T20:09:18-04:00",
          "tree_id": "b18f1596e31fc0944f1c0264c893c15255cb366d",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/a266291ac5939eb729d8f39d1dde6ff26743429f"
        },
        "date": 1790295544005,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 18123533,
            "unit": "ns",
            "range": "± 819932.3174329696"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 86935654.83333333,
            "unit": "ns",
            "range": "± 7213286.43447079"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee20d5b6fb699b3c02a328c48c6c32373d8d0cf2",
          "message": "ci: run the schema integration tests in the integration workflow (#366)\n\nWolfgang.AuditTrail.EntityFrameworkCore.Schema.Tests.Integration has\nnever run in CI. integration.yaml names two projects explicitly and this\nis not one of them, and pr.yaml's sweep over ./tests reaches it but\nleaves IsTestProject false without RunIntegrationTests, so it discovers\nno test framework and runs nothing. The whole suite covering\nAuditSchemaMigrator against real SQL Server and PostgreSQL containers has\nonly ever been run by hand.\n\nAdd it to the restore, build and test steps alongside the other two. Both\nSDKs were already installed, so the project's net8.0 and net10.0 slots\nboth run without further setup.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-25T10:48:44-04:00",
          "tree_id": "a8f2d1f6e8af5e7c1e3f3327a1594367f8e88a05",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/ee20d5b6fb699b3c02a328c48c6c32373d8d0cf2"
        },
        "date": 1790348290185,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17655971.166666668,
            "unit": "ns",
            "range": "± 1109790.8768021718"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 85117879.5,
            "unit": "ns",
            "range": "± 5513007.7985913465"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a2dfe45a13dd5347bd788b7d7fc37aa62fb601cd",
          "message": "Bump the dotnet-dependencies group with 4 updates (#382)\n\nBumps coverlet.collector from 10.0.1 to 10.1.0\nBumps Meziantou.Analyzer from 3.0.259 to 3.0.290\nBumps Microsoft.Data.SqlClient from 7.0.3 to 7.1.0\nBumps SonarAnalyzer.CSharp from 10.34.0.3385 to 10.35.0.4138\n\n---\nupdated-dependencies:\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.290\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Data.SqlClient\n  dependency-version: 7.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.35.0.4138\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-10T10:13:41-04:00",
          "tree_id": "6a6797d0695f0344e2a26b3b2e1edd95cbdbc84c",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/a2dfe45a13dd5347bd788b7d7fc37aa62fb601cd"
        },
        "date": 1791643800654,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 9793910.833333334,
            "unit": "ns",
            "range": "± 303200.14913804596"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 45762629.5,
            "unit": "ns",
            "range": "± 2930833.747110027"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "467360754c3a24753bfd45bb7b7b976de3661ce7",
          "message": "chore(deps): bump urllib3 (#379)\n\nBumps the pip group with 1 update in the /.github/requirements directory: [urllib3](https://github.com/urllib3/urllib3).\n\n\nUpdates `urllib3` from 2.7.0 to 2.8.0\n- [Release notes](https://github.com/urllib3/urllib3/releases)\n- [Changelog](https://github.com/urllib3/urllib3/blob/main/CHANGES.rst)\n- [Commits](https://github.com/urllib3/urllib3/compare/2.7.0...2.8.0)\n\n---\nupdated-dependencies:\n- dependency-name: urllib3\n  dependency-version: 2.8.0\n  dependency-type: indirect\n  dependency-group: pip\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-10-10T16:31:30-04:00",
          "tree_id": "819a4c863ac479ac8bb1c28fd5f499ebe94110b6",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/467360754c3a24753bfd45bb7b7b976de3661ce7"
        },
        "date": 1791665315417,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17679993.833333332,
            "unit": "ns",
            "range": "± 717400.6766168633"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 85362042.16666667,
            "unit": "ns",
            "range": "± 4030547.771081039"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "816fdf6c0ec26adfa9b24a7f0fbce95cf6e8bf13",
          "message": "chore(deps): bump the github-actions group with 3 updates (#373)\n\nBumps the github-actions group with 3 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\nUpdates `github/codeql-action/init` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\nUpdates `github/codeql-action/analyze` from 4.38.0 to 4.38.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/b96794f015dfd88f77b49b1c93e0fa7110f94c63...1c5b675653bb5c22dbe9b12b556ec555138e09fd)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.38.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-10-10T19:18:02-04:00",
          "tree_id": "0e1218820ce7e61d58ad0610a8ffdc95230dc4cf",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/816fdf6c0ec26adfa9b24a7f0fbce95cf6e8bf13"
        },
        "date": 1791675021827,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 18349466.666666668,
            "unit": "ns",
            "range": "± 147909.7762872128"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 86530878.83333333,
            "unit": "ns",
            "range": "± 2166876.14674774"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5452c6e31904cd5b3a7a19f6cd6816bc11f6aaec",
          "message": "chore(dependabot): raise open-pull-requests-limit to 10 on every entry (#384)\n\nThese entries were still at 5 while the rest of the fleet uses 10.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-11T11:15:00-04:00",
          "tree_id": "f98979e4abb55c23b1cbc25f828599c80f4cb582",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/5452c6e31904cd5b3a7a19f6cd6816bc11f6aaec"
        },
        "date": 1791732242753,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 18426666,
            "unit": "ns",
            "range": "± 493914.6477155744"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 88612459.66666667,
            "unit": "ns",
            "range": "± 7356671.624061816"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "63f984360bbe071818018b099f792350dade9d33",
          "message": "Bump the dotnet-dependencies group with 3 updates (#386)\n\nBumps Meziantou.Analyzer from 3.0.290 to 3.0.294\nBumps Microsoft.Data.SqlClient from 7.1.0 to 7.1.1\nBumps Roslynator.Analyzers from 5.0.0 to 5.0.1\n\n---\nupdated-dependencies:\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.294\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Data.SqlClient\n  dependency-version: 7.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Roslynator.Analyzers\n  dependency-version: 5.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-11T12:14:41-04:00",
          "tree_id": "54c8f8b9e5b4ba1cd3cddbab026b825a4a022b89",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/63f984360bbe071818018b099f792350dade9d33"
        },
        "date": 1791735838240,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17677941.666666668,
            "unit": "ns",
            "range": "± 411410.4391752029"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 86984363.33333333,
            "unit": "ns",
            "range": "± 4533369.923012497"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e391198cbe9cb6e1b9007e936e44fb53d6b8150e",
          "message": "chore(deps): bump the github-actions group with 3 updates (#385)\n\nBumps the github-actions group with 3 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.38.1 to 4.38.2\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/1c5b675653bb5c22dbe9b12b556ec555138e09fd...2892aa5e19bbd11bc0cff5427e3b750a04d9e3c2)\n\nUpdates `github/codeql-action/init` from 4.38.1 to 4.38.2\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/1c5b675653bb5c22dbe9b12b556ec555138e09fd...2892aa5e19bbd11bc0cff5427e3b750a04d9e3c2)\n\nUpdates `github/codeql-action/analyze` from 4.38.1 to 4.38.2\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/1c5b675653bb5c22dbe9b12b556ec555138e09fd...2892aa5e19bbd11bc0cff5427e3b750a04d9e3c2)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.38.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.38.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.38.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-10-11T13:23:38-04:00",
          "tree_id": "e77bd57413bb296fcc40c4f905587490955b04fc",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/e391198cbe9cb6e1b9007e936e44fb53d6b8150e"
        },
        "date": 1791740003504,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17903006.833333332,
            "unit": "ns",
            "range": "± 201529.1061492938"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 91788944.66666667,
            "unit": "ns",
            "range": "± 8187971.103680467"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2c497754e04576415a8476ac6726c1ec0a69d4ce",
          "message": "ci(semgrep): install the hash-pinned tree with --no-deps (1/2 for PyJWT/urllib3 alerts) (#375)\n\n* ci(semgrep): install the hash-pinned tree with --no-deps\n\n* ci(semgrep): describe --no-deps without the follow-up override file\n\nThe comment pointed at semgrep-overrides.txt and an override that only arrive\nwith the 2/2 PR, so on its own this PR documented state main does not have.\nIt now says what --no-deps does and what it enables, with no file reference.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-11T19:59:36-04:00",
          "tree_id": "053f672a0f01ce7188cddfc2364e95cf8ecedc34",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/2c497754e04576415a8476ac6726c1ec0a69d4ce"
        },
        "date": 1791763704877,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12004689.333333334,
            "unit": "ns",
            "range": "± 619968.0640422805"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 57395676.666666664,
            "unit": "ns",
            "range": "± 720078.236339867"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "22d9d052a4cfa8e79bea0d8ba37008040729213c",
          "message": "deps(semgrep): semgrep 1.180.0 → PyJWT 2.15.1 + urllib3 2.8.0, no override (#376)\n\n* deps(semgrep): add semgrep-overrides.txt (PyJWT ~=2.15.0)\n\n* deps(semgrep): recompile semgrep.txt (PyJWT 2.15.1, urllib3 2.8.0)\n\n* deps(semgrep): recompile against semgrep 1.180.0 instead of overriding PyJWT\n\nsemgrep 1.179.0 and later declare pyjwt[crypto]>=2.15.0,<3, so the plain\ncompile of semgrep.in now resolves pyjwt 2.15.1 (and urllib3 2.8.0) without\nany override. semgrep-overrides.txt is removed, as its own comment asked once\na semgrep release allowed pyjwt 2.15. Regenerated with:\n  uv pip compile --universal --generate-hashes semgrep.in -o semgrep.txt\n  (--upgrade-package semgrep --upgrade-package pyjwt)\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-11T21:22:34-04:00",
          "tree_id": "59abb588cf084a8aad1fd6b624ef3a27fbc7f517",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/22d9d052a4cfa8e79bea0d8ba37008040729213c"
        },
        "date": 1791768672817,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 13996344.166666666,
            "unit": "ns",
            "range": "± 325377.9938492051"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 71696999,
            "unit": "ns",
            "range": "± 4184581.028766321"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "502274912c9bcb3d153da42e39eaef0a0f5f5fd2",
          "message": "ci(semgrep): explain --no-deps without the removed PyJWT override (#387)\n\nThe install step's comment still described --no-deps as carrying an override\nof semgrep's PyJWT pin (and, in older copies, pointed at semgrep-overrides.txt).\nThe override is gone: semgrep 1.179.0+ declares pyjwt>=2.15.0, so the lock\nneeds none. The flag stays; the comment now gives the reason that still holds.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-11T22:34:27-04:00",
          "tree_id": "ab1c7e88d73aa68dd301691a514294a6f3076194",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/502274912c9bcb3d153da42e39eaef0a0f5f5fd2"
        },
        "date": 1791773110545,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 16804911,
            "unit": "ns",
            "range": "± 307086.10662320757"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 83955542,
            "unit": "ns",
            "range": "± 2173773.7750336397"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "776d921b4e55d07c3d798ed1620be16a32f37629",
          "message": "test: collect coverage from Concurrency and Fuzz and bring both to 100% (#378)\n\n* test: collect coverage from Concurrency and Fuzz and bring both to 100%\n\nThe Concurrency and Fuzz test projects had no coverlet.collector, so Stage 1\nran their tests but recorded no coverage row for either assembly. Add the\ncollector at the version the other test projects use (10.0.1) and remove\nthe lines a passing run could leave unexecuted:\n\n- Concurrency: the cleanup swallowed IOException from File.Delete because a\n  pooled SQLite handle could still hold the file, so which of the try/catch\n  lines ran depended on the OS (on Windows the delete always failed). The\n  connection string now sets Pooling=False (each simulated replica owns its\n  connection, as separate processes would), so disposal closes the handle\n  and the delete is unconditional.\n- Fuzz: three properties returned early on inputs the generator rarely or\n  never draws (null int[], equal GUIDs, null/equal byte arrays). Each is now\n  a single boolean expression, so its coverage no longer depends on the\n  random draw.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: drop [ExcludeFromCodeCoverage] from non-integration test code and cover it\n\nRemoves every [ExcludeFromCodeCoverage] from Tests.Unit, Npgsql.Tests.Unit,\nCli.Tests.Unit and Tests.Smoke, and brings each test assembly to 100% line\ncoverage under repo-template #702's coverlet.runsettings (only\nAutoGeneratedProgram excluded).\n\nNew tests only, plus mechanical reachability changes:\n- TestSupportTests (Unit, Npgsql.Unit) and StringConsoleTests pin the\n  test-double members no behavior test reaches.\n- NoDiagnosticMessage.Format replaces the never-invoked messageGenerator\n  lambdas and FormatNothing with one shared method group, pinned by a test.\n- The async failed-save test detaches with ChangeTracker.Clear() instead of\n  a foreach whose body never runs (nothing is tracked at that point).\n- DocExamples: LocateSourceDirectory takes its start directory and\n  AddReference is extracted, so new tests drive the not-found and\n  already-referenced paths. DocExamples goes from 98.6% to 100%.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: drop [ExcludeFromCodeCoverage] from the integration suites and cover them\n\nRemoves every [ExcludeFromCodeCoverage] from Tests.Integration,\nNpgsql.Tests.Integration and Schema.Tests.Integration (fixtures, entities,\ncontexts, Db2 helpers, and the class-level ones on the schema test\nclasses). Measured the way integration.yaml runs them\n(RunIntegrationTests=true, Docker): Npgsql.Tests.Integration and\nSchema.Tests.Integration reach 100%, Tests.Integration 99.6%. The one\nremaining line is Db2Fixture's Linux-only SetDllImportResolver call,\nwhich runs on integration.yaml's ubuntu runner but not on Windows.\n\n- DockerContainerStartup: TryStartAsync takes rethrow (IsRunningInCi() in\n  production) so new tests drive the available, skippable and CI-rethrow\n  outcomes.\n- Db2TableOnlyDatabaseCreator: the multi-pass drop moves into\n  DropWithRetriesAsync, driven by new tests with a fake tryDrop.\n  New Db2 tests cover Create/CreateAsync/Delete and the failed-drop catch.\n  Fixes a latent bug the retry test exposed: the pass limit was the\n  shrinking remaining count, so a single table left after pass 1 was never\n  retried and Delete threw. It is now the starting count.\n- MySqlFixture: the Docker-down early return becomes an if (Available)\n  block, same behavior.\n- Schema fixtures: removes ProviderName, which nothing reads.\n- Pin tests for Db2Fixture.ResolveNativeLibrary and the Npgsql\n  integration Customer.CustomerId.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: drop redundant type arguments in TestSupportTests\n\nInspectCode (code-scanning alerts 568, 569) flagged Execute<int, int> and\nExecuteAsync<int, int> as RedundantTypeArgumentsOfMethod; both infer.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-12T08:07:30-04:00",
          "tree_id": "a1336c87b13ce09ebe53a9434c082c21d036e852",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/776d921b4e55d07c3d798ed1620be16a32f37629"
        },
        "date": 1791807400047,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17505459,
            "unit": "ns",
            "range": "± 140396.37399519974"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 91710518.66666667,
            "unit": "ns",
            "range": "± 9771043.313454522"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b3fd9b4ea119bc0e21c195835f1292c48fe8c273",
          "message": "fix(deps): pin the crypto packages to releases without the new DoS advisories (#392)\n\nFive .NET advisories published 2026-10-13 cover\nSystem.Security.Cryptography.Pkcs (<= 8.0.1, <= 9.0.20, <= 10.0.12) and\nSystem.Security.Cryptography.Xml (<= 10.0.12): CVE-2026-70162,\nCVE-2026-84008, CVE-2026-96958, CVE-2026-96959 and CVE-2026-96960. Both\npackages arrive transitively here, so every project whose closure reaches\nthem started failing restore on NU1902/NU1903 with warnings as errors --\nStage 1, Verify SourceLink and the Native AOT consumer job all broke\nwithout a single line of our own code changing.\n\nSeven projects needed an override. The pinned version follows the line the\nproject already resolved, so each one is the smallest patched bump rather\nthan a jump across majors:\n\n  Cli, Cli.Tests.Unit, Benchmarks (net10.0)  Pkcs 9.0.11 -> 9.0.21\n  Schema.Tests.Integration                   Pkcs 9.0.18 -> 9.0.21\n  Tests.Integration (net8.0 slot)            Pkcs  8.0.1 -> 8.0.2\n  Tests.Integration (net10.0 slot)           Pkcs  8.0.1 -> 10.0.13\n  AotSmoke, AotSmoke.Setup                   Pkcs/Xml 10.0.12 -> 10.0.13\n\nTests.Integration needs both slots: the net8.0 providers reach Pkcs through\nMicrosoft.Data.SqlClient, and the net10.0 slot reaches it independently\nthrough Oracle.EntityFrameworkCore and IBM.EntityFrameworkCore. The AotSmoke\npair already carried an Xml pin from an earlier advisory; this moves it onto\nthe patched release and adds the matching Pkcs override beside it.\n\nVerified with a forced solution-wide restore: zero NU1902/NU1903, zero\nNU1605 downgrades, and `dotnet build -c Release` reports 0 errors (the 6\nwarnings are the pre-existing out-of-support net6.0 notices).\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-15T10:49:27-04:00",
          "tree_id": "46651cfa9c4d38b59ac08651dedaab97799870a7",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b3fd9b4ea119bc0e21c195835f1292c48fe8c273"
        },
        "date": 1792076345932,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 13429900.333333334,
            "unit": "ns",
            "range": "± 475860.9580805441"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 63383348,
            "unit": "ns",
            "range": "± 7434209.743199609"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ae35bb4c8ad1092c081b463616173b4ebddcd416",
          "message": "chore(deps): bump the github-actions group with 2 updates (#391)\n\nBumps the github-actions group with 2 updates: [actions/upload-artifact](https://github.com/actions/upload-artifact) and [actions/download-artifact](https://github.com/actions/download-artifact).\n\n\nUpdates `actions/upload-artifact` from 7.0.1 to 7.0.2\n- [Release notes](https://github.com/actions/upload-artifact/releases)\n- [Commits](https://github.com/actions/upload-artifact/compare/043fb46d1a93c77aae656e7c1c64a875d1fc6a0a...cf430e030ddbb5b0abf93d22962f4752f3646cd9)\n\nUpdates `actions/download-artifact` from 8.0.1 to 8.0.2\n- [Release notes](https://github.com/actions/download-artifact/releases)\n- [Commits](https://github.com/actions/download-artifact/compare/3e5f45b2cfb9172054b4087a40e8e0b5a5461e7c...9000827ccba6bdab643e8b6fd33ac0654aef8333)\n\n---\nupdated-dependencies:\n- dependency-name: actions/upload-artifact\n  dependency-version: 7.0.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: actions/download-artifact\n  dependency-version: 8.0.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-10-15T11:29:24-04:00",
          "tree_id": "1b756f509c7299a2879e632ef8510bbaa643a36d",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/ae35bb4c8ad1092c081b463616173b4ebddcd416"
        },
        "date": 1792078683379,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 14661873.833333334,
            "unit": "ns",
            "range": "± 665979.13139402"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 68735259.33333333,
            "unit": "ns",
            "range": "± 1706249.887795552"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e69c91a4afd1c63138342ad39dbd4e5ca24627c5",
          "message": "Bump coverlet.collector from 10.0.1 to 10.1.0 (#390)\n\n---\nupdated-dependencies:\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-10-15T13:35:22-04:00",
          "tree_id": "f59e9aa7005dbbc2367e4c7a1ff041adf792f3c7",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/e69c91a4afd1c63138342ad39dbd4e5ca24627c5"
        },
        "date": 1792086279503,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17840956,
            "unit": "ns",
            "range": "± 563179.3949071645"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 84309598.16666667,
            "unit": "ns",
            "range": "± 1652658.0090164854"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7814c850459f96e5574efec4187bbe02af3f1c1b",
          "message": "test(integration): run each provider on the newest TFM its provider supports (#393)\n\nSQL Server and PostgreSQL were being exercised only on net8.0 against EF Core\n9, even though both ship EF Core 10 builds. They were grouped with MySQL\nbecause the file's header comment asserted that \"SQL Server / PostgreSQL /\nMySQL (Pomelo) all cap at EF Core 9\" -- true of Pomelo, not of the other two.\nSo the suite was testing a configuration no current consumer would use, and\nthe EF Core 10 code path for the two most-used providers went uncovered here.\n\nRegroup by what each provider actually supports:\n\n  net8.0   MySQL (Pomelo 9.0.0, no EF Core 10 build exists)\n  net10.0  SQL Server, PostgreSQL, Oracle, Db2 (all EF Core 10)\n\nSQL Server moves to 10.0.11 and PostgreSQL to 10.0.1, matching the versions\nSchema.Tests.Integration already uses so the two integration suites stay on\nthe same provider builds. The header comment is rewritten to say which\nprovider holds the matrix back and why, and to tell the next person to put a\nnew provider on the newest slot its package supports -- the old wording is\nwhat let these two drift onto the wrong slot.\n\nMoving the SQL Server provider also moves the Microsoft.Data.SqlClient\ndependency chain, so the Pkcs audit override follows it to the net10.0 slot.\nThe net8.0 slot now needs none at all: Pomelo reaches MySQL through\nMySqlConnector, which has no Pkcs dependency.\n\nVerified locally against real containers, not just a build:\n\n  net8.0   MySqlAuditTests                      3 passed\n  net10.0  SqlServerAuditTests + PostgresAuditTests  6 passed\n\nand `--list-tests` confirms the split is what it claims: net8.0 discovers\nMySqlAuditTests, net10.0 discovers SqlServer/Postgres/Oracle/Db2, with\nDockerContainerStartupTests shared. Restore is clean on both slots.\n\nOnly the csproj changed; no test code was touched.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T07:48:30-04:00",
          "tree_id": "39beac4e089fcea8f29a54f7e64404e345597c79",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/7814c850459f96e5574efec4187bbe02af3f1c1b"
        },
        "date": 1792151924914,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 18435050.166666668,
            "unit": "ns",
            "range": "± 10536185.81089145"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 107870910.5,
            "unit": "ns",
            "range": "± 41759203.881659225"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5c31e9171c52cba956669660ee8b5db09155009c",
          "message": "test: mark container-backed integration tests RequiresLinuxContainers (#380)\n\n* test: mark container-backed integration tests RequiresLinuxContainers\n\nThese integration tests start Linux containers through Testcontainers, which\nthe Windows and macOS runners cannot do. The repo-template change\n(Chris-Wolfgang/repo-template#708) makes pr.yaml Stages 2/3 and release.yaml\nskip a test project only when it declares this property, instead of by its\n*.Tests.Integration.* name. Stage 1 (Linux) still runs it.\n\nInert until that pr.yaml/release.yaml change is synced here; merge this first.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: describe RequiresLinuxContainers as a requirement, not current workflow behaviour\n\nNo workflow reads the property yet (pr.yaml and release.yaml here, and\nrepo-template), so the comment claiming Stages 2/3 and release.yaml skip the\nproject was not true. It now states the requirement and that the marker is\ninert until the workflow change is synced.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: describe RequiresLinuxContainers as a requirement, not current workflow behaviour\n\nNo workflow reads the property yet (pr.yaml and release.yaml here, and\nrepo-template), so the comment claiming Stages 2/3 and release.yaml skip the\nproject was not true. It now states the requirement and that the marker is\ninert until the workflow change is synced.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: describe RequiresLinuxContainers as a requirement, not current workflow behaviour\n\nNo workflow reads the property yet (pr.yaml and release.yaml here, and\nrepo-template), so the comment claiming Stages 2/3 and release.yaml skip the\nproject was not true. It now states the requirement and that the marker is\ninert until the workflow change is synced.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T08:27:06-04:00",
          "tree_id": "ae9f1b54ef1e6f09d1d9f9551de0190152ce0967",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/5c31e9171c52cba956669660ee8b5db09155009c"
        },
        "date": 1792154190713,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 18588747.666666668,
            "unit": "ns",
            "range": "± 931931.327449793"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 92162246,
            "unit": "ns",
            "range": "± 6686236.94973847"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7012e7510a7a81a1f2996804dc840490a172d604",
          "message": "ci: sync Stage 1 coverage gate and build-pr.ps1 local tools from repo-template (#377)\n\n* ci: sync Stage 1 coverage gate and build-pr.ps1 local tools from repo-template\n\nApplies Chris-Wolfgang/repo-template#654 (48c7e2b, pr.yaml Stage 1) and\nChris-Wolfgang/repo-template#656 (2151df4, scripts/build-pr.ps1).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: sync coverlet.runsettings with repo-template #702\n\n<Exclude> is now only [*]AutoGeneratedProgram. The three polyfill\nclass filters (CompilerFeatureRequiredAttribute, RequiredMemberAttribute,\nIsExternalInit) are dropped: measured locally, removing them changes no\nsrc or test assembly's line coverage (EntityFrameworkCore stays 99.2%,\nAbstractions 100%). ExcludeByFile and ExcludeByAttribute are now\ncomma-separated (a ';' list is one pattern that matches nothing), and\nExcludeByFile also covers **/*.g.cs. The stale \"Phase 1 scope is unit\ntests only\" comment is replaced by the template's policy comment.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(ci): list test classes below the active test threshold, not below 100%\n\nThe Stage 1 diagnostic for a failing test assembly compared each class to a\nhard-coded 100, so with CODECOV_TEST_MINIMUM=90 it listed classes at 90-99%\nunder \"Classes below 90%\". awk now receives the applied threshold.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(build-pr): accurate local-tool comments; report a tool-restore failure for DevSkim\n\n- This repo's pr.yaml still installs ReportGenerator and DevSkim as global\n  tools, so the comments no longer say this script uses them \"as pr.yaml does\".\n- When Restore-LocalTools fails, `dotnet devskim` never runs and $devskimExit\n  is never assigned, so the failure line read \"exit code )\". $devskimExit now\n  starts as $null, and a null value is reported as a tool-restore failure.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(coverage): keep excluding the compiler-emitted polyfill types\n\nSyncing coverlet.runsettings from repo-template replaced this repo's\nexclusion list with the template's, which dropped three entries the template\nhas no reason to carry:\n\n  [*]System.Runtime.CompilerServices.CompilerFeatureRequiredAttribute\n  [*]System.Runtime.CompilerServices.RequiredMemberAttribute\n  [*]System.Runtime.CompilerServices.IsExternalInit\n\nUsing `required` members and init-only setters while targeting net6.0 and\nnetstandard makes Roslyn synthesise those three types into the assembly,\nbecause those TFMs' reference assemblies do not declare them. They are type\ndefinitions that never execute, so they report 0% and fail the gate on a repo\nthat has no uncovered code at all. That is exactly what Stage 2 hit:\n\n  Projects below 90% coverage:\n    System.Runtime.CompilerServices.CompilerFeatureRequiredAttribute (0%)\n\nExcludeByAttribute cannot take over the job: Roslyn marks these\n[CompilerGenerated], which is not in that list, and adding it there would also\nhide real source-generator output we do want measured. So the exclusions stay\nby type name, now with a comment explaining why they exist so the next\ntemplate sync does not drop them again.\n\nNo threshold moved. CODECOV_MINIMUM and CODECOV_TEST_MINIMUM are untouched,\nand the template's other improvements -- comma-separated list separators,\n*.g.cs exclusion, GeneratedCode by attribute, IncludeTestAssembly -- are kept\nas synced.\n\nVerified by running the net6.0 slot (the one that needs the polyfills) with\nthis runsettings: 295 tests pass, the report carries 190 classes, none of the\nthree polyfill types or AutoGeneratedProgram appear, and no class reports 0%.\n\nmain merged in to pick up the crypto audit pins from #392.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T09:54:57-04:00",
          "tree_id": "a3d477fe8d618d1328b591b0f7cdf5e4c01d3940",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/7012e7510a7a81a1f2996804dc840490a172d604"
        },
        "date": 1792159452109,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 16922847.666666668,
            "unit": "ns",
            "range": "± 783456.2547139013"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 85186816,
            "unit": "ns",
            "range": "± 2254935.226287221"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b73adc086af105b91815705e897e4e11e5063db1",
          "message": "chore: explicit usings on every TFM (re-targeted at main) (#395)\n\n* chore: explicit usings on every TFM (no implicit/global usings in multi-TFM projects) (#367)\n\nRemoves <ImplicitUsings>enable</ImplicitUsings> from the six multi-target\nprojects and adds the explicit using directives each file needs, so every\ntarget framework slice needs the same usings and InspectCode (which analyses\na single modern slice) stops flagging them as RedundantUsingDirective.\n\nNo behaviour or public API change.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>\n(cherry picked from commit 97c1ce0899b255c1b4ce49c00023b370cc50b973)\n\n* chore: explicit usings for the files added since #367\n\nThree files landed on main after the explicit-usings pass was written, so they\ncarry no using directives of their own and stop compiling the moment\nImplicitUsings is switched off for their project:\n\n  Db2AuditTests.cs               System, System.Collections.Generic,\n                                 System.Threading, System.Threading.Tasks\n  DockerContainerStartupTests.cs System, System.Threading.Tasks\n  TestSupportTests.cs            System, System.Threading, System.Threading.Tasks\n\nSystem-first ordering, matching the rest of the pass.\n\nThis is the cost of the rule the pass introduces: a project without implicit\nusings needs every new file to declare its own, and nothing enforces that\nexcept the build. Worth knowing when reviewing.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T12:49:00-04:00",
          "tree_id": "575acd7bb1936104bd792f8c8ea19c5f434469b0",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b73adc086af105b91815705e897e4e11e5063db1"
        },
        "date": 1792169794545,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12470087.666666666,
            "unit": "ns",
            "range": "± 695593.0021537978"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 60476191.666666664,
            "unit": "ns",
            "range": "± 6242604.019695013"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6e2638267cf4b3dfb1439cb4fd61ef3636304fb9",
          "message": "docs(benchmarks): fully qualify CancellationToken in a doc cref (#396)\n\nTwo code-scanning alerts (570, 571) on\nbenchmarks/.../Db2NoSavepointsTransactionFactory.cs:14:\n\n  Cannot resolve symbol 'CancellationToken'\n  Ambiguous reference 'SaveChangesAsync' in documentation. Candidates are:\n      SaveChangesAsync(bool, CancellationToken) (in class AuditingDbContext)\n      SaveChangesAsync(CancellationToken) (in class DbContext)\n\nOne cause, two symptoms. The file has no `using System.Threading;` -- the type\nappears nowhere in its code, only in this cref -- so `CancellationToken` in the\nsignature does not bind, the signature then fails to match either overload, and\nthe cref degrades to an ambiguous name.\n\nFully qualifying the parameter type fixes both and keeps the reference precise.\nAdding a using would also work, but nothing else in the file needs\nSystem.Threading, so it would sit there as an unnecessary import.\n\nThis stopped being cosmetic when #395 landed: that PR turns ImplicitUsings off\nfor this project, and System.Threading was one of the namespaces it had been\nsupplying. #395 added usings where compilation required them, which this file\ndid not -- a cref is not a compile dependency -- so the reference was left\nunresolvable. A fully-qualified cref does not care either way.\n\nVerified with Roslyn rather than only the scanner, building with\nGenerateDocumentationFile=true and CS1591 suppressed so cref diagnostics\nsurface:\n\n  before  CS1574 (cref could not be resolved) + CS1580 (invalid parameter type)\n  after   neither\n\nThe mirrored copy in Tests.Integration/TestSupport carries a shorter comment\nwithout this cref, so it needs no change.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T14:30:58-04:00",
          "tree_id": "e5c0f5c2a20a3bb1e88226d57e9f5f453477ada4",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/6e2638267cf4b3dfb1439cb4fd61ef3636304fb9"
        },
        "date": 1792176011832,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 15777027.333333334,
            "unit": "ns",
            "range": "± 6145864.662231534"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 55459796.333333336,
            "unit": "ns",
            "range": "± 274839.1733038312"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c5ae6e5c57a720117f62546db007beae4839d6a3",
          "message": "ci(scorecard): move SARIF filtering out of the published job (#397)\n\n* ci(scorecard): move SARIF filtering out of the published job\n\nCloses #388.\n\nscorecard.dev verifies the job containing ossf/scorecard-action before it\naccepts publish_results: true, and rejects any such job that has a `run:` step:\n\n  error sending scorecard results to webapp: http response 400 ...\n  workflow verification failed: scorecard job must only have steps with `uses`\n\nThe analysis job ran the jq \"Filter suppressed findings from SARIF\" step, so\nevery publish since has been refused. scorecard-action downgrades the rejection\nto a warning, so the run stays green while nothing publishes -- api.scorecard.dev\nhas served a result dated 2026-08-22 ever since, and the README badge shows that\nstale score.\n\nSplit into two jobs:\n\n  analysis  only `uses:` steps -- checkout, Scorecard, upload-artifact. Keeps\n            id-token: write for the publish, drops security-events: write, and\n            restates contents: read because job-level permissions replace the\n            workflow-level read-all rather than adding to it.\n  upload    needs: analysis, with security-events: write. Checks out, downloads\n            the artifact, runs the filter step unchanged, uploads to\n            code-scanning.\n\nThe checkout in `upload` is first, before the download, for two reasons:\ncheckout cleans the workspace, so downloading ahead of it would delete the\nSARIF; and upload-sarif needs the working tree to compute the same source\nfingerprints it did when this ran in one job, or existing alerts reappear under\nnew IDs.\n\nThe filter step is moved verbatim, not rewritten -- its suppression list is\nspecific to this repo (nugetCommand not pinned), so a template-shaped overwrite\nwould silently change what is suppressed. Only the artifact name changes, from\n\"SARIF file\" to scorecard-sarif, matching the reference implementation.\n\nNot verifiable before merge: this workflow runs on push to main and on a\nschedule, so the fix proves itself on the first run after merge. Check that the\nrun logs no \"error sending scorecard results\" line and that\napi.scorecard.dev/projects/github.com/Chris-Wolfgang/AuditTrail returns a date\nnewer than 2026-08-22.\n\nStructure matches Log-Compressor#297, where the split was confirmed working: the\nfirst post-merge run published and the API returned 200.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* ci(scorecard): pin the analysis key across the job split\n\nCopilot caught a real consequence of moving upload-sarif into the new job.\n\nThe action derives its analysis key from the workflow path and the job it runs\nin -- api-client.ts getAnalysisKey() reads CODEQL_ACTION_ANALYSIS_KEY and, when\nunset, computes `${workflowPath}:${GITHUB_JOB}`. GITHUB_JOB is the job ID, so\nthis split would have changed the key from\n\n  .github/workflows/scorecard.yaml:analysis   to   ...:upload\n\nThe old key would then stop receiving uploads. Findings recorded under it are\nnever reported fixed, so they stay open indefinitely, while a duplicate set\nappears under the new key. Checking out the repo keeps upload-sarif's source\nfingerprints stable, but it does not preserve this identity -- a different\nthing, and the reason the earlier reasoning in this PR was incomplete.\n\nNot hypothetical here: the two open Scorecard alerts, BranchProtectionID (393)\nand CodeReviewID (406), are both recorded under the analysis key. Orphaning them\nwould also have defeated the planned fix for #337, which clears 406 by\nsuppressing CodeReviewID in this very filter -- the suppression would have\napplied to the new key while the old alert sat open forever.\n\nVerified rather than assumed:\n\n  - the env var exists in the pinned action (v4.38.2,\n    2892aa5e...): src/environment.ts declares\n    ANALYSIS_KEY = \"CODEQL_ACTION_ANALYSIS_KEY\", and src/api-client.ts returns\n    it directly when set, before computing the path:job form\n  - the live key is read from the API, not guessed:\n    `code-scanning/analyses?tool_name=Scorecard` reports\n    analysis_key=.github/workflows/scorecard.yaml:analysis on every current\n    analysis, across all three categories (supply-chain/local,\n    supply-chain/online-scm, supply-chain/branch-protection)\n\nCategories come from Scorecard's own SARIF and are unaffected, so pinning the\nanalysis key is both necessary and sufficient.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T18:25:40-04:00",
          "tree_id": "15fc7e5c7ac53359f7de5aaa078628c47699df0a",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/c5ae6e5c57a720117f62546db007beae4839d6a3"
        },
        "date": 1792190154275,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11807300.833333334,
            "unit": "ns",
            "range": "± 62364.798583282005"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 62261924.333333336,
            "unit": "ns",
            "range": "± 7234332.886558465"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "420dd6423902fccf1042e0df7b9f8ff1c9f41570",
          "message": "feat(schema): apply per-version upgrade steps, not just create-from-empty (#365)\n\n* feat(schema): apply per-version upgrade steps, not just create-from-empty\n\nAuditSchemaMigrator could only create the audit schema from nothing: it\nalways diffed the current model against null, and the early exit on\n`installedVersion >= CurrentSchemaVersion` was safe only because the\nconstant had never left 1. Bumping it would have emitted CREATE TABLE\nagainst an existing database.\n\nRunAsync now branches on the installed version. Fresh installs keep the\ncreate-from-empty diff; a database behind the current version has the\nexplicit per-version steps in AuditSchemaUpgrades chained onto it; a\ndatabase ahead of this build throws instead of silently doing nothing.\n\nSteps are explicit MigrationOperations handed to the provider's own\nIMigrationsSqlGenerator, not a diff against a checked-in snapshot that\nnothing would keep honest. AuditSchemaUpgradeContext resolves the table\nand schema names from the live model, so a consumer's AuditOptions naming\nis honoured on upgrade. The whole upgrade stays inside the existing\ntransaction, so a failure part-way leaves the version row unchanged.\n\nNo steps ship yet: version 1 is still the only schema this library has\ninstalled, and the first arm arrives with the SequenceNumber column.\n\nTests drive a synthetic version sequence through the internal\nIAuditSchemaUpgrades seam; everything below it is production code.\nSixteen SQLite unit tests cover applying, chaining, row preservation,\ndry-run, custom table names, the ahead-of-build throw and rollback on a\nmid-way failure. The SQL Server and PostgreSQL integration suites gain\nthe case a fresh-database test cannot reach: upgrading a populated v1\ndatabase and asserting both the new column and the surviving rows.\nEvery_version_below_current_has_an_upgrade_step fails if the constant is\nraised without a matching step.\n\nAlso removes an unreachable #else branch in GenerateCommands that\nclaimed EF Core 6 support inside a file gated on NET8_0_OR_GREATER.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* docs(schema): correct the MySQL recovery contract and the #344 step sketch\n\nReview found the documented recovery path for implicit-DDL providers is\nwrong. On MySQL and MariaDB a partially applied upgrade leaves operations\npersisted with the version row unchanged, so re-running replays the whole\nstep from the old version against a shape that has already moved, and a\nreplayed ADD COLUMN fails on the column that now exists. Say so: recovery\nthere is manual, and note the path has no integration coverage because\nPomelo caps at EF Core 9.x while the test project is on EF Core 10.\n\nThe commented-out sketch of the #344 step showed IsNullable = false with\nno DefaultValue, which fails on every row of the populated table the\nupgrade targets. Replaced with prose that states the DefaultValue\nrequirement, which also clears the commented-out-code analyser finding.\n\nRead the loop bound in Every_version_below_current_has_an_upgrade_step\noff AuditSchemaUpgrades.Instance instead of the const, which folds to\n`version < 1` and reads as an always-false expression.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(schema): cover the MySQL upgrade path on its own TFM slot\n\nThe claim that MySQL could not be covered was wrong. Pomelo does cap at\nEF Core 9, but that only rules it out of the net10.0 slot, and\nWolfgang.AuditTrail.EntityFrameworkCore.Tests.Integration already solves\nexactly this by multi-targeting and scoping each provider's files with\nCompile Remove. Apply the same shape here: net8.0 carries MySQL on\nPomelo 9, net10.0 keeps SQL Server and PostgreSQL on EF Core 10.\n\nMySQL has no schema namespace separate from the database, so\nISchemaProviderFixture.CustomSchema is now nullable and the shared\ncustom-naming fact asserts on table names alone where it is null. The\nMySQL fixture scopes every information_schema lookup with DATABASE(),\nsince that view spans the whole server rather than one database.\n\nAlso pins the documented MySQL caveat to observed behaviour. A new\nMySQL-only test drives a step whose second operation fails and asserts\nthat the first operation's column survives and the version row has not\nmoved. That is the non-atomicity the remarks describe, so the doc comment\nno longer has to be taken on trust, and the test fails if MySQL ever\nmakes multi-statement DDL transactional.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(schema): declare CustomSchema non-nullable where the provider has one\n\nInspectCode flagged both fixtures for returning string? from a member\nthat never returns null. The interface stays nullable because MySQL has\nno schema namespace separate from the database, but SQL Server and\nPostgreSQL always have one, so the implementations say so and carry a\nnote explaining why they differ from the interface.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* chore: explicit usings on every TFM (no implicit/global usings in multi-TFM projects) (#367)\n\nRemoves <ImplicitUsings>enable</ImplicitUsings> from the six multi-target\nprojects and adds the explicit using directives each file needs, so every\ntarget framework slice needs the same usings and InspectCode (which analyses\na single modern slice) stops flagging them as RedundantUsingDirective.\n\nNo behaviour or public API change.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs(schema): record what a first upgrade step may not rely on\n\nThe guidance comment on StepFrom described the column shape a first step\nshould use, but not the constraint that makes it the only workable shape. A\nreader could reasonably reach for the obvious alternative -- mark the property\nValueGeneratedOnAdd and let each provider emit its own identity syntax -- and\nthat does not work, which is only discoverable by trying it on four\nproviders.\n\nRecord the measured result instead, so it is not rediscovered:\n\n  MySQL      rejects a non-key AUTO_INCREMENT column outright, on a fresh\n             CREATE TABLE as much as on an ALTER, so it would need an extra\n             index led by that column\n  SQLite     has no identity concept for a non-primary-key column, so EF omits\n             the column from INSERTs expecting generation that never happens\n             and the write fails at runtime\n  PostgreSQL does backfill existing rows, but not in insert order, so historical\n             rows get values that misstate their order rather than merely being\n             absent\n\nThe conclusion is the actionable part: assign such values in AuditCapture,\nbeside where HeaderId is already assigned, and let the column be a plain NOT\nNULL with a default that marks pre-upgrade rows.\n\nAlso drops the issue number the comment leaned on for the rest of its meaning,\nso it stands on its own.\n\nComment only -- no behaviour change. StepFrom still throws for every version,\nas it has to until a second schema version exists.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T18:57:35-04:00",
          "tree_id": "07df047e2060b7e0fdf88b1580ae564867513439",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/420dd6423902fccf1042e0df7b9f8ff1c9f41570"
        },
        "date": 1792192015908,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17909278,
            "unit": "ns",
            "range": "± 188471.7888385421"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 85921967,
            "unit": "ns",
            "range": "± 2184096.8912600926"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4328332f0704b99da0d435d084a821d449535e4b",
          "message": "ci(pr): Stage 2's coverage gate must fail when it cannot measure (#398)\n\n* ci(pr): Stage 2's coverage gate must fail when it cannot measure\n\nAddresses #371 items 1 and 3 for Stage 2. Stage 1 already has both guards --\n#377 synced them today -- so this is the same pair on the stage that runs a\ndifferent subset of the suite.\n\nTwo ways Stage 2 could report success without measuring anything:\n\n1. Every coverage step is gated on has-coverage == 'true', and the check set it\n   to false and carried on whenever no coverage file appeared. A dropped\n   coverlet.collector reference therefore skipped the whole coverage gate and\n   the job went green. By the time that check runs the tests have already\n   exited 0, so an absent coverage file means collection broke, not that there\n   was nothing to collect. It now fails -- but only when tests actually ran, so\n   a genuinely test-less repo shape still skips benignly.\n\n2. The gate can only judge modules that APPEAR in the report, so an assembly\n   that ran and recorded nothing simply drops out and the gate passes while\n   measuring less than it did yesterday. Each project that runs a\n   coverage-collecting TFM is now ledgered, and a report row is required for\n   each ledgered assembly.\n\nThe ledger records <AssemblyName> when set and the project's base name\notherwise, because the report keys rows by assembly and the two differ. Only\nprojects that ran a net5.0+ TFM are ledgered: netcoreapp3.1 and net4x are\ntested on this stage without the XPlat collector by design, so requiring a row\nfor them would fail every run.\n\nRows are matched by equality, not prefix. A prefix match would accept\nX.Application.Advisor as the row for X.Application.\n\nNot ported from the template's Stage 2: its zero-tests-ran Tee guard and its\n--no-build/--no-restore switches. Those are separate concerns and #371 does not\nlist them for this repo.\n\nVerified without a CI run, following the method #371 prescribes:\n\n  - pr.yaml still parses; 36 run: steps extracted and syntax-checked -- 28 with\n    `bash -n`, 8 with [Parser]::ParseFile. All clean.\n  - the new row-check step run verbatim against a REAL CoverageReport/Summary.txt\n    (ReportGenerator over an actual cobertura file from this repo, 4 module rows):\n\n      correct ledger                  PASS\n      claimed but absent row          FAIL\n      empty ledger                    FAIL\n      ledger file missing             FAIL\n      Summary.txt missing             FAIL\n      prefix of a real row            FAIL\n\n  - the bash matcher Stage 1 uses agrees with the new pwsh one on all six probe\n    names, including the prefix case\n  - the check-coverage branches: coverage present -> has-coverage=true;\n    no coverage with a non-empty ledger -> exit 1; no coverage with an empty\n    ledger -> has-coverage=false\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* ci(pr): ledger only projects MSBuild calls test projects\n\nThe first cut of the Stage 2 ledger over-claimed, and Stage 2 failed on its own\nPR with:\n\n  These test assemblies ran but produced no coverage row:\n    ...AotSmoke, ...AotSmoke.Setup, ...Npgsql.Tests.Integration,\n    ...Schema.Tests.Integration, ...Tests.Integration\n\nThe guard was right to complain and the ledger was wrong. It recorded any\nproject that ran a coverage-collecting TFM, but `dotnet test` runs nothing for\nthose five: the three *.Tests.Integration projects set IsTestProject=false\nunless integration.yaml sets RunIntegrationTests=true, and the AotSmoke pair are\nconsole apps, not suites. They produce no coverage by design, so requiring a row\nfor them would fail every run.\n\nStage 1 already solved this -- it gates its ledger on MSBuild's IsTestProject,\nwith a comment naming these exact projects. Stage 2 now does the same, so the\ntwo stages agree about which assemblies owe a coverage row.\n\nThe property alone decides it. No Microsoft.NET.Test.Sdk fallback, which the\ntemplate's Stage 2 has: those integration projects DO reference Test.Sdk while\nsetting IsTestProject=false, so the fallback would put them straight back into\nthe ledger and make this stage contradict Stage 1. Worth stating because the\nfallback looks like a safety net and here it is the opposite.\n\nVerified by running the same MSBuild evaluation locally, on Windows, against\nevery project under ./tests and ./benchmarks:\n\n  False  AotSmoke, AotSmoke.Setup, Npgsql.Tests.Integration,\n         Schema.Tests.Integration, Tests.Integration, Benchmarks\n  True   Cli.Tests.Unit, Npgsql.Tests.Unit, Tests.Concurrency,\n         Tests.DocExamples, Tests.Fuzz, Tests.Smoke, Tests.Unit\n\nThe False set is exactly the five the run reported, so the fix lines up 1:1 with\nthe failure rather than merely silencing it. A skipped project now says so\n(\"Not ledgered: MSBuild reports IsTestProject=false\") instead of passing\nsilently.\n\npr.yaml still parses; all 36 run: steps re-checked with `bash -n` (28) and\n[Parser]::ParseFile (8).\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T20:03:53-04:00",
          "tree_id": "a1ecb65c5eb067bca805d9a22eb1206b230ca18e",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/4328332f0704b99da0d435d084a821d449535e4b"
        },
        "date": 1792195995509,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12492036.333333334,
            "unit": "ns",
            "range": "± 144775.28593076006"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 113229816.66666667,
            "unit": "ns",
            "range": "± 58827654.40693181"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dc15c36083c7c8ab78fbe5a4c92bcb2ef46f9784",
          "message": "ci(scorecard): suppress the CodeReviewID rule as won't-fix (#399)\n\nCloses #337.\n\nAlert 406 reports \"score is 0: Found 0/23 approved changesets\". The check counts\nchangesets approved by someone other than the author, and this is a\nsolo-maintainer repository, so it can only ever score 0. The two ways to satisfy\nit are recruiting a second maintainer, or requiring approvals and then\nadmin-bypassing every PR -- and admin bypass waives every other rule in the\nruleset, not just this one. There is no sub-case of the rule worth keeping live,\nso the whole rule is dropped before the SARIF reaches code-scanning.\n\nFiltering rather than dismissing the alert is deliberate and matches the step's\nexisting rationale: Scorecard emits a fresh SARIF each run and fingerprint drift\nmeans per-alert dismissals do not reliably survive.\n\nBranchProtectionID (#338) is deliberately NOT suppressed, even though its\ncurrent warnings are the same solo-maintainer story -- no required approvers, no\ncodeowners review, last-push approval disabled. It scores 4, not 0, because the\nrest of the protection is in place, so the rule still reports real regressions\nsuch as the ruleset being deleted or force-pushes being allowed. Suppressing it\nwould trade those away for three warnings that are a deliberate choice.\n\nMechanism added alongside the existing partial PinnedDependenciesID filter:\nSUPPRESSED_RULES drops whole rules by ruleId. $r is bound before use because\ninside `$suppressed | index(.ruleId)` the path would apply to the array rather\nthan the result -- jq 1.8 errors and older jq silently keeps everything, which\nfails open. `set -euo pipefail` is added because the new rules_json pipeline\nneeds it: the implicit shell is `bash -e` without pipefail, so a jq failure\nmid-pipe would pass an empty list through and suppress nothing.\n\nOnly CodeReviewID. Not CIIBestPracticesID, which the template suppresses but\nwhich is a live finding here, and not BranchProtectionID per above.\n\nVerified against a real Scorecard SARIF -- the scorecard-sarif artifact from run\n38984600267, 12 results:\n\n  rule                   before  after\n  BranchProtectionID          1      1\n  CIIBestPracticesID          1      1\n  CodeReviewID                1      0\n  PinnedDependenciesID        9      0\n  TOTAL                      12      2\n\nThe 9 PinnedDependenciesID rows all carry \"nugetCommand not pinned by hash\" with\n`dotnet restore` snippets, so the pre-existing partial filter is matching only\nwhat it claims to; there are no `gitHubAction not pinned` rows to keep live at\npresent because every action is SHA-pinned.\n\nNot run locally: the jq program itself, because jq is not installed on this\nmachine. The selection logic above was evaluated against the real SARIF, and the\nScorecard run after merge is the check on the jq. That run should also close\nalert 406, which works only because #397 pinned the analysis key -- without it\nthe suppression would have applied to a new key while 406 stayed open forever.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T20:35:53-04:00",
          "tree_id": "e5852156b8cf45ab7309e6ee1c5dc21d5791379c",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/dc15c36083c7c8ab78fbe5a4c92bcb2ef46f9784"
        },
        "date": 1792197925158,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17766587,
            "unit": "ns",
            "range": "± 876380.6501247047"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 88674238.66666667,
            "unit": "ns",
            "range": "± 7962496.306461707"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d18139ac64a42b181444514d7b47fb24e1007081",
          "message": "ci(pr): raise the src coverage gate from 90% to 95% (#400)\n\nPart of #370, whose fleet policy is production code at 95% or more and every\ntest assembly at 100%.\n\nThe src side already clears 95% with headroom, measured on main (dc15c36, run\n38987108561 Stage 1):\n\n  Wolfgang.AuditTrail.Abstractions                100%\n  Wolfgang.AuditTrail.EntityFrameworkCore          99%\n  Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql  100%\n  Wolfgang.AuditTrail.TestKit.Xunit                98%\n  audittrail (CLI)                                100%\n\nLowest is TestKit.Xunit at 98%, so 95% has 3 percentage points of margin. The\ngate was only at 90 because that is what the template default was when #377\nsynced it, not because anything here needed the slack.\n\nRaised in all four places so the env value and every script fallback agree:\nthe workflow-level CODECOV_MINIMUM, Stage 1's bash `${CODECOV_MINIMUM:-95}`,\nStage 2's pwsh `else { 95 }`, and the third job's `THRESHOLD=`. A fallback left\nat 90 would silently apply wherever the env var did not reach.\n\nCODECOV_TEST_MINIMUM is deliberately NOT touched. It stays at 90 until\nWolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit reaches 100% -- it is at 99%,\nthe only test assembly below the policy, and raising the test gate first would\nfail every PR. That is tracked in #370.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T21:31:58-04:00",
          "tree_id": "b0ba107bb89f4d8071f362a80efa93679e4f1309",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/d18139ac64a42b181444514d7b47fb24e1007081"
        },
        "date": 1792201151281,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12441661.166666666,
            "unit": "ns",
            "range": "± 947035.202976285"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 56614489.333333336,
            "unit": "ns",
            "range": "± 720502.9427735416"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "184e26b4c4b9542fa4f9a94cea3916d252d8ad52",
          "message": "fix(scripts): refresh the summary issue's body, not just its comments (#401)\n\n#389 made the weekly summary update the open issue instead of filing a new one,\nbut it updates by commenting only. The body therefore stays frozen at whatever\nthe first run wrote, which is the first thing anyone opening the issue reads.\n\nAuditTrail#369 shows the cost: its body still claims\n\n  **2 alert(s) open longer than 7 days** as of 2026-09-28\n  > **Incomplete:** the secret-scanning, dependabot listing was unavailable...\n\nwhen the current state is one alert, the second (CodeReviewID/406) is fixed, and\nthe \"Incomplete\" warning stopped applying the moment SECURITY_ALERTS_TOKEN was\nadded. All three wrong facts sit at the top; the truth is several comments down.\n\nNow the body is refreshed first, then the comment is posted. Both carry the same\ntext on purpose: the body is the current state, each comment is a dated snapshot\nand the thing that notifies subscribers when the list changes. A failed body\nedit counts a failure and still lets the comment through, so a partial update\nreports rather than passing silently.\n\nVerified by running the script locally against this repo:\n\n  pwsh ./scripts/security-alerts.ps1 -Repository Chris-Wolfgang/AuditTrail -DryRun -WeeklySummary\n    code-scanning: 1 open alert(s)\n    secret-scanning: 0 open alert(s)\n    dependabot: 0 open alert(s)\n    DRY-RUN refresh summary #369 (body + comment)\n    done: 1 open alert(s), 0 new code-scanning issue(s), 0 kind(s) unavailable, 0 failure(s)\n\nThe new branch is taken and the script parses clean\n([Parser]::ParseFile, 0 errors). #369's body self-corrects on the next real run.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T22:38:52-04:00",
          "tree_id": "4de6d3ba382e037e4dea980e560d3df0bf7a7295",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/184e26b4c4b9542fa4f9a94cea3916d252d8ad52"
        },
        "date": 1792205300777,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17923960,
            "unit": "ns",
            "range": "± 640014.5578117735"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 85232330.33333333,
            "unit": "ns",
            "range": "± 3923819.9995341697"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89fec031344208bdbef536b9cfebb9d608b706df",
          "message": "test(schema): exercise the version-coverage guard, reaching 100% (#402)\n\nPart of #370. Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit was the only\ntest assembly below the fleet's 100% policy, at 99% -- and the entire gap was\ntwo lines: the body of the self-arming loop in\nEvery_version_below_current_has_an_upgrade_step.\n\nCurrentVersion is 1, so `for (version = 1; version < currentVersion; ...)` never\nruns. That is deliberate -- the test starts asserting by itself when a second\nschema version lands -- but it leaves the loop both uncovered and, more\nimportantly, UNVERIFIED: a vacuous loop and a broken loop look identical, and\nnothing showed the guard would actually catch a missing arm.\n\nRather than excluding the lines, the loop moved into a helper taking\nIAuditSchemaUpgrades, and the StubUpgrades already in this file now drives it:\n\n  The_version_coverage_guard_accepts_a_complete_set_of_steps\n    currentVersion 3 with a step for each -- runs the loop, and asserts\n    RequestedVersions == [1, 2] so a skipped loop cannot masquerade as a pass.\n\n  The_version_coverage_guard_rejects_a_version_with_no_step\n    currentVersion 3 with version 2 returning no operations -- asserts the\n    guard throws. This is the half that was missing.\n\nThe original test keeps its real-instance call, so it still arms itself on the\nnext schema version; it now delegates to the helper rather than inlining it.\n\nVerified locally on net10.0 with coverlet.runsettings:\n\n  336 tests pass (334 before -- the two new ones)\n  Tests.Unit line-rate 1, zero classes below 100%\n\nAlso dropped a redundant explicit array type the first draft introduced --\nAddNullableLongColumn returns MigrationOperation, so `new[] { ... }` already\ninfers MigrationOperation[] and S3257 fired as an error under Release.\n\nRaising CODECOV_TEST_MINIMUM from 90 to 100 is deliberately NOT in this commit:\nthat is pr.yaml, a protected file, and mixing it here would fail the Protected\nFiles Guard. It follows once this merges.\n\nTEST CODE CHANGE: two tests added, one existing test refactored to call the\nextracted helper. No production code touched.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-17T12:31:39-04:00",
          "tree_id": "32b4b903ad3a3ee1af8090e056941ed7c868ab61",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/89fec031344208bdbef536b9cfebb9d608b706df"
        },
        "date": 1792255256399,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 15321183.166666666,
            "unit": "ns",
            "range": "± 1399104.3054705868"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 76398375,
            "unit": "ns",
            "range": "± 492329.879955503"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c063587d55094aa046fc473a1ff6596720b36d93",
          "message": "ci(pr): raise the test coverage gate from 90% to 100% (#405)\n\nCompletes the gate half of #370. Fleet policy is production code at 95% or more\nand every test assembly at 100%; #400 took src to 95 and #402 closed the last\ntest gap, so this is now assertable.\n\nAll seven test assemblies are at 100% on main, measured in Stage 1 of #402's\nrun (38995756005):\n\n  Cli.Tests.Unit                        100%\n  EntityFrameworkCore.Npgsql.Tests.Unit 100%\n  EntityFrameworkCore.Tests.Concurrency 100%\n  EntityFrameworkCore.Tests.DocExamples 100%\n  EntityFrameworkCore.Tests.Fuzz        100%\n  EntityFrameworkCore.Tests.Smoke       100%\n  EntityFrameworkCore.Tests.Unit        100%\n\nRaised in both places the value is read: the workflow-level\nCODECOV_TEST_MINIMUM and Stage 1's `${CODECOV_TEST_MINIMUM:-100}` fallback.\nLeaving the fallback at 90 would silently apply wherever the env var did not\nreach, which is how a gate ends up lying about what it enforces.\n\nNote this lands with zero headroom, unlike #400's src raise. 100% means any\nuncovered line in any test assembly fails the build, which is the intent of the\npolicy rather than an accident of it: a member no test executes is dead test\ncode to delete or exercise. The documented escape remains\n[ExcludeFromCodeCoverage] on a dedicated infrastructure check whose unavailable\nbranch never runs in CI -- never lowering this number.\n\nStage 2 is untouched and still holds every assembly to CODECOV_MINIMUM, because\nit does not separate src from test modules. Stage 1 gates Stage 2, so the\nstricter check runs first either way and the policy is enforced; the\ninconsistency is worth knowing about and is noted on #370 rather than papered\nover here.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-10-17T14:00:50-04:00",
          "tree_id": "052ccd38f3a2067234d165e1e2c6afa4477cca28",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/c063587d55094aa046fc473a1ff6596720b36d93"
        },
        "date": 1792260599167,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17295213.666666668,
            "unit": "ns",
            "range": "± 718487.260386246"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 80173582.16666667,
            "unit": "ns",
            "range": "± 1941395.3514630483"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6133c2772d5b7ae6d888540d03f978a7254b2448",
          "message": "fix(security): pin MySqlConnector 2.6.2 (GHSA-473q-m89c-ghf8) (#451)\n\nPomelo.EntityFrameworkCore.MySql 9.0.0 floors MySqlConnector at 2.4.0,\nwhich carries GHSA-473q-m89c-ghf8 (published 2026-10-28: account password\nsent before the TLS certificate is verified in zero-configuration TLS mode;\nfixed in 2.6.1). NuGetAudit turns it into NU1902-as-error, so restore of\nboth integration projects and the benchmarks fails on main today. Pin the\npatched release on the net8.0 (Pomelo) slot of each.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T10:32:06-05:00",
          "tree_id": "a9d1d4f04163b2e7f07cf6b485b0816653fe2c50",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/6133c2772d5b7ae6d888540d03f978a7254b2448"
        },
        "date": 1793636836080,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 51656803.5,
            "unit": "ns",
            "range": "± 60391124.69844645"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 56407585.666666664,
            "unit": "ns",
            "range": "± 1488961.0970170891"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b5a0dd17b5ddc0a1dc96ae9d03d7582a85e12b0e",
          "message": "ci(pr): run Stage 1 on ubuntu-24.04; netcoreapp3.1 finds no ICU on 26.04 (#455)\n\nubuntu-latest now resolves to ubuntu-26.04, where the netcoreapp3.1 test\nhost aborts with \"Couldn't find a valid ICU package installed on the\nsystem\" (DateTime-Extensions run 40694706624). Pin the Stage 1 job only.\nLong-term fix: Chris-Wolfgang/repo-template#775.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T13:31:03-05:00",
          "tree_id": "c57088e4663aec9577e01419a04b901c3cc9fc4e",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b5a0dd17b5ddc0a1dc96ae9d03d7582a85e12b0e"
        },
        "date": 1793644848744,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 19874476.833333332,
            "unit": "ns",
            "range": "± 1126775.1859219004"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 85578231.33333333,
            "unit": "ns",
            "range": "± 1420084.7474578177"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b488e6bedf896e18e68b4bfda9201b377d49802a",
          "message": "fix(security): lift opentelemetry-api to 1.45.1 in the semgrep lock (#430)\n\nDependabot alert 38 (GHSA-xcq7-p3pf-p88h, unbounded tracestate parsing,\nopentelemetry-api <= 1.45.0). semgrep 1.180.0 pins the 1.37.0 family, so\na uv --override file lifts api/sdk/exporter to 1.45.1 and the matching\n0.66b1 instrumentation packages together. semgrep.yaml installs with\n--no-deps, so the override is what gets installed.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T14:29:41-05:00",
          "tree_id": "f21cbf06e3237a5331b5d4beda399652f289774e",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b488e6bedf896e18e68b4bfda9201b377d49802a"
        },
        "date": 1793649143841,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 16524507.666666666,
            "unit": "ns",
            "range": "± 1406081.8877449255"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 79867387.66666667,
            "unit": "ns",
            "range": "± 1910535.629793209"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2f4a367c8aa2c68be2bcc12fe58c9f3ded0c94dc",
          "message": "ci(integration): pin the integration job to ubuntu-24.04 (#458)\n\nOn ubuntu-latest (now ubuntu-26.04) the IBM DB2 driver cannot load\nlibdb2.so, so every Db2AuditTests case fails with DllNotFoundException.\nThe last green Integration Tests run (39049997075, 2026-10-17) ran on\nubuntu-latest when that was still 24.04.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T16:33:30-05:00",
          "tree_id": "39c77ab6492108176c310593d9d78fd67de1298c",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/2f4a367c8aa2c68be2bcc12fe58c9f3ded0c94dc"
        },
        "date": 1793655748880,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 18312054,
            "unit": "ns",
            "range": "± 596831.8126566311"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 91332058.66666667,
            "unit": "ns",
            "range": "± 6530693.316326401"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c756416c1044665e2b298df0c73dcc08c11610c5",
          "message": "ci(semgrep): run on Python 3.14; semgrep-core crashes on 3.15 (semgrep/semgrep#11979) (#460)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-02T21:10:51-05:00",
          "tree_id": "5de6bc47c929de2f76e26ec114ecfa772fba64c4",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/c756416c1044665e2b298df0c73dcc08c11610c5"
        },
        "date": 1793672328218,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 5810600.833333333,
            "unit": "ns",
            "range": "± 153876.90613062552"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 36589280.666666664,
            "unit": "ns",
            "range": "± 6174499.030708267"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "933caa08db83a819d94e5c6c7db9a0efd04fcf33",
          "message": "chore(deps): Bump the github-actions group with 5 updates (#467)\n\nBumps the github-actions group with 5 updates:\n\n| Package | From | To |\n| --- | --- | --- |\n| [actions/setup-python](https://github.com/actions/setup-python) | `7.0.0` | `7.1.0` |\n| [github/codeql-action/upload-sarif](https://github.com/github/codeql-action) | `4.38.3` | `4.39.1` |\n| [github/codeql-action/init](https://github.com/github/codeql-action) | `4.38.3` | `4.39.1` |\n| [github/codeql-action/analyze](https://github.com/github/codeql-action) | `4.38.3` | `4.39.1` |\n| [danielpalme/ReportGenerator-GitHub-Action](https://github.com/danielpalme/reportgenerator-github-action) | `5.5.11` | `5.5.12` |\n\n\nUpdates `actions/setup-python` from 7.0.0 to 7.1.0\n- [Release notes](https://github.com/actions/setup-python/releases)\n- [Commits](https://github.com/actions/setup-python/compare/5fda3b95a4ea91299a34e894583c3862153e4b97...6d4fd22b20465ccc0f7354476588e8df7c9ca0e0)\n\nUpdates `github/codeql-action/upload-sarif` from 4.38.3 to 4.39.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/24c54180a607b1449ed407dd24f251e4e9147c8d...9b3254085494b55a0f7c4c2b3d2d52cc712ce370)\n\nUpdates `github/codeql-action/init` from 4.38.3 to 4.39.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/24c54180a607b1449ed407dd24f251e4e9147c8d...9b3254085494b55a0f7c4c2b3d2d52cc712ce370)\n\nUpdates `github/codeql-action/analyze` from 4.38.3 to 4.39.1\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/24c54180a607b1449ed407dd24f251e4e9147c8d...9b3254085494b55a0f7c4c2b3d2d52cc712ce370)\n\nUpdates `danielpalme/ReportGenerator-GitHub-Action` from 5.5.11 to 5.5.12\n- [Release notes](https://github.com/danielpalme/reportgenerator-github-action/releases)\n- [Commits](https://github.com/danielpalme/reportgenerator-github-action/compare/d3ebf1f760f7d8ab92cc44d9bcfee7ad73722a31...861674232075b2c6bd1405a04c4bb9b150653e81)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-python\n  dependency-version: 7.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: danielpalme/ReportGenerator-GitHub-Action\n  dependency-version: 5.5.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-03T21:08:39-05:00",
          "tree_id": "33822301cf1afe6ef33df36b36aa776f28951193",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/933caa08db83a819d94e5c6c7db9a0efd04fcf33"
        },
        "date": 1793758613226,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7148210.166666667,
            "unit": "ns",
            "range": "± 520447.51694319124"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 32981739.166666668,
            "unit": "ns",
            "range": "± 1268274.3653848458"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "be944173fea5014a2787854c1f7bd99bc0982ae2",
          "message": "ci(differential): run the macos-arm64 leg on macos-latest (#470)\n\nmacos-14 is rejected for this repo ('macos-14-arm64-us-default' is not\nsupported), so the job was cancelled in ~1s with no runner. macos-latest\n(macos-26-arm64) is what pr.yaml's macOS job already runs on.\n\nCloses #469\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T08:38:38-05:00",
          "tree_id": "20012f42158353c7f7d39a3a527d2af1ef3ebf4f",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/be944173fea5014a2787854c1f7bd99bc0982ae2"
        },
        "date": 1793972857023,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 15463442,
            "unit": "ns",
            "range": "± 1625180.1478411555"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 72863459.33333333,
            "unit": "ns",
            "range": "± 1408549.044787697"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ce87e45e65127b674a25ced71a0868b1bfb2762a",
          "message": "ci(pr): Stage 3 requires a coverage row for every test assembly it ran (#443)\n\nStages 1 and 2 record the assemblies that ran tests and fail the gate when\none of them has no row in the coverage report; Stage 3 (macOS) only\nchecked the modules that did appear, so an assembly that ran but\nrecorded nothing dropped out of its gate. Stage 3 now keeps the same\nledger (same IsTestProject / AssemblyName rule as Stage 1), fails when\nthe ledger is missing or empty, and fails on any ledgered assembly\nwithout a row (exact module-name match).\n\nRefs #371\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T10:45:05-05:00",
          "tree_id": "20c03306d11f5ecb0cb5ca19e58e675be78a5360",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/ce87e45e65127b674a25ced71a0868b1bfb2762a"
        },
        "date": 1793980418919,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 6534803.5,
            "unit": "ns",
            "range": "± 1105609.7677788488"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 32044823.333333332,
            "unit": "ns",
            "range": "± 1811885.9304526688"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8cff75f89b8cd2c49dc69cc8ac5cfacf54f3e850",
          "message": "perf(capture): cache [NotAudited] reflection lookups (#479)\n\nAuditCapture called GetCustomAttribute<NotAuditedAttribute> once per\ntracked entry and once per property of every changed entity on every\nsave. Both results are constant per CLR type / IProperty, so they are\nnow cached in ConcurrentDictionaries next to ColumnNameCache, which also\ngains a comment on its (and their) lack of eviction (#412 nit).\n\nRefs #414\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T16:56:45-05:00",
          "tree_id": "233eee411abc0a8d4af35288d669d6d99eae82bb",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/8cff75f89b8cd2c49dc69cc8ac5cfacf54f3e850"
        },
        "date": 1794002702917,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 9050440.666666666,
            "unit": "ns",
            "range": "± 257225.7690285585"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 40274676.166666664,
            "unit": "ns",
            "range": "± 6589501.504871695"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9449e52f660bf2a0ebaf4a79be23b828cd68c717",
          "message": "test: drop duplicate tests and a stale TODO, make the smoke test deterministic (#497)\n\nContent of the former #485, rebuilt on chore/420-cli-hygiene-v2-v3 without the draft #480 underneath.\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-06T22:07:50-05:00",
          "tree_id": "1b824eec9523cc764a869a8620152328ebb86868",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/9449e52f660bf2a0ebaf4a79be23b828cd68c717"
        },
        "date": 1794021420977,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 18182140.833333332,
            "unit": "ns",
            "range": "± 793521.6385054243"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 90547903.66666667,
            "unit": "ns",
            "range": "± 10037012.23611939"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f02bfa00affebc7580cde98dc558a50ad0566ffc",
          "message": "fix(security): lift mcp to 1.30.0 in the semgrep lock (#505)\n\nDependabot alerts 41-43 and 45-47 (GHSA-w4fh-qvv9-3v23,\nGHSA-5h93-6whr-6q8j, GHSA-rwrf-2pqf-9j8j; mcp < 1.30.0). semgrep pins\nmcp==1.29.0 through its latest release (1.184.0), so the uv --override\nfile lifts it, the same way it already lifts opentelemetry-api.\nsemgrep.yaml installs with --no-deps, so the override is what CI installs.\n\nCloses #461, #462, #463, #464, #465, #466.\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T09:03:53-05:00",
          "tree_id": "2710b0d1cce7973ed1daf326f523a0c1ac0c1796",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/f02bfa00affebc7580cde98dc558a50ad0566ffc"
        },
        "date": 1794061043909,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 73929703.66666667,
            "unit": "ns",
            "range": "± 101004394.73065315"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 63390695,
            "unit": "ns",
            "range": "± 2699534.372406471"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c1a5e345ef50ec727ef5ec6cbc2676bfc3cde5cd",
          "message": "docs: describe shipped work as shipped, drop hard-coded 90% gates (#499)\n\n* test(schema): freeze the version-1 install DDL per provider\n\nContent of the former #486, rebuilt on test/422-test-suite-cleanup-v2-v3 without the draft #480 underneath.\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* test(schema): cover DatabaseSchemaText's unique-constraint rendering\n\nThe audit schema declares no unique constraint, so no shared fact reached the\nline that renders one and Stage 1's 100% test-assembly gate failed at 98% for\nSchema.Tests.Integration (line 97 of DatabaseSchemaText.cs). Add a SQLite fact\nthat describes a table with a UNIQUE constraint and asserts it is rendered.\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* docs: describe shipped work as shipped, drop hard-coded 90% gates\n\nContent of the former #487, rebuilt on test/freeze-v1-install-scripts-v2-v3 without the draft #480 underneath.\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T10:05:30-05:00",
          "tree_id": "b367215de0eefd3a6134015706318301e04a3b6c",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/c1a5e345ef50ec727ef5ec6cbc2676bfc3cde5cd"
        },
        "date": 1794064409880,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8787038.166666666,
            "unit": "ns",
            "range": "± 455747.98081871227"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 38176623,
            "unit": "ns",
            "range": "± 2195263.9195297225"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fe44cd1db4ecd65ba5b3e3cefe1b30e811f25669",
          "message": "chore(templates): drop issue-template labels that do not exist (#503)\n\nContent of the former #491, rebuilt on examples/423-examples-current-api-v2-v3 without the draft #480 underneath.\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T20:05:26-05:00",
          "tree_id": "6f9d7866c5032a75874fd405ca1638dffcccbe5d",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/fe44cd1db4ecd65ba5b3e3cefe1b30e811f25669"
        },
        "date": 1794100483495,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 18119425.333333332,
            "unit": "ns",
            "range": "± 129919.02113367901"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 81893352.33333333,
            "unit": "ns",
            "range": "± 606452.046039366"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eda8492f5f80d29c27fc9ca7ce8978d019b9d1d6",
          "message": "ci(pr): install the pinned libssl1.1 .deb directly instead of through apt (#516)\n\n* ci(pr): install the pinned libssl1.1 .deb directly instead of through apt\n\nStage 1 failed fleet-wide when the runners could not resolve the Ubuntu\nmirrors. Fetch the SHA-256-pinned focal-security .deb from four mirrors in\ndifferent DNS zones and install it with dpkg; no apt-get update runs.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: re-trigger checks after the GitHub Actions outage\n\nThe pull_request and pull_request_target runs created when this PR was\nopened (during the 2026-11-11 Actions outage) stayed queued and never\nstarted. This commit changes no files.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-11T19:58:13-05:00",
          "tree_id": "3b8ef65fdbb4c3125445d827f699b28957a5ff3e",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/eda8492f5f80d29c27fc9ca7ce8978d019b9d1d6"
        },
        "date": 1794445636659,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17228206.333333332,
            "unit": "ns",
            "range": "± 322861.0507638438"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 82933675.16666667,
            "unit": "ns",
            "range": "± 2447566.339988016"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cc3c8b4bb61e041ff3aa99bd7dcc874b2d4e8b9b",
          "message": "build: run Stryker from the unit-test project, not the solution root (#515)\n\ndotnet-stryker 5.1.0 treats a run from a directory holding AuditTrail.slnx as a\nsolution context and aborts when the config names a project or test projects.\nThe config moves next to the unit-test project and drops test-projects; run from\nthere, Stryker is in project mode and `project` picks the source project by\nfile name. Thresholds unchanged (break 70).\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T07:54:40-05:00",
          "tree_id": "add6168421bdc7ccb9c47758a114315b918cf08d",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/cc3c8b4bb61e041ff3aa99bd7dcc874b2d4e8b9b"
        },
        "date": 1794489193873,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17594507.666666668,
            "unit": "ns",
            "range": "± 714892.2425375263"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 80264283.66666667,
            "unit": "ns",
            "range": "± 1112096.3876132022"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "453f679050b3b497e156e84c2881b999ee334263",
          "message": "ci(stryker): adopt the template workflow and pin dotnet-stryker 5.1.0 in the tool manifest (#514)\n\nThe old workflow installed the latest global dotnet-stryker and, with no root\nstryker-config.json, ran Stryker with defaults in every tests/**/*Test*.csproj\nfolder. The template workflow restores the pinned tool from\n.config/dotnet-tools.json, runs the root config and every\ntests/**/stryker-config.json from its own directory, gates pull requests that\ntouch src/ or tests/, and picks ubuntu-latest when every config pins a modern\ntarget framework and no project targets .NET Framework.\n\nProtected files only (Protected Files Guard); the config move that this\nworkflow needs is a separate pull request.\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T09:09:32-05:00",
          "tree_id": "a456e3659fc1a6f54f5cc3aee8907c4bc21e0e88",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/453f679050b3b497e156e84c2881b999ee334263"
        },
        "date": 1794493127484,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 13629770.666666666,
            "unit": "ns",
            "range": "± 1601999.764840911"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 66990709.166666664,
            "unit": "ns",
            "range": "± 8719664.987811765"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ed3e0db1a65630e794bc8c96bd3685b3060b7b01",
          "message": "Bump the dotnet-dependencies group with 17 updates (#512)\n\nBumps dotnet-reportgenerator-globaltool from 5.5.11 to 5.5.12\nBumps FsCheck.Xunit from 3.5.0 to 3.6.0\nBumps Meziantou.Analyzer from 3.0.315 to 3.0.320\nBumps Microsoft.AspNetCore.Identity.EntityFrameworkCore from 10.0.13 to 10.0.14\nBumps Microsoft.Bcl.TimeProvider from 10.0.13 to 10.0.14\nBumps Microsoft.EntityFrameworkCore.Design from 10.0.13 to 10.0.14\nBumps Microsoft.EntityFrameworkCore.Tasks from 10.0.13 to 10.0.14\nBumps Microsoft.Extensions.DependencyInjection.Abstractions from 10.0.13 to 10.0.14\nBumps Microsoft.Extensions.Hosting from 10.0.13 to 10.0.14\nBumps Microsoft.Extensions.Logging.Abstractions from 10.0.13 to 10.0.14\nBumps Microsoft.SourceLink.GitHub from 10.0.402 to 10.0.403\nBumps System.Security.Cryptography.Pkcs to 10.0.14\nBumps System.Security.Cryptography.Xml from 10.0.13 to 10.0.14\nBumps Testcontainers.Db2 from 4.15.0 to 4.16.0\nBumps Testcontainers.MsSql from 4.15.0 to 4.16.0\nBumps Testcontainers.Oracle from 4.15.0 to 4.16.0\nBumps Testcontainers.PostgreSql from 4.15.0 to 4.16.0\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.5.12\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: FsCheck.Xunit\n  dependency-version: 3.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: FsCheck.Xunit\n  dependency-version: 3.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.320\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.AspNetCore.Identity.EntityFrameworkCore\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Bcl.TimeProvider\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.EntityFrameworkCore.Design\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.EntityFrameworkCore.Tasks\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection.Abstractions\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Hosting\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 10.0.403\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Xml\n  dependency-version: 10.0.14\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.Db2\n  dependency-version: 4.16.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.MsSql\n  dependency-version: 4.16.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.MsSql\n  dependency-version: 4.16.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.Oracle\n  dependency-version: 4.16.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.PostgreSql\n  dependency-version: 4.16.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-12T09:50:23-05:00",
          "tree_id": "8b88d0f77190f8fdab93a97c54b68af139bf37e7",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/ed3e0db1a65630e794bc8c96bd3685b3060b7b01"
        },
        "date": 1794496242244,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 37102838,
            "unit": "ns",
            "range": "± 40294371.76881283"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 69523239.33333333,
            "unit": "ns",
            "range": "± 8212456.445761544"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5ff1764193f00073891b3f8c65cb811d4c669c10",
          "message": "chore(deps): Bump the github-actions group across 1 directory with 4 updates (#511)\n\nBumps the github-actions group with 4 updates in the / directory: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [actions/setup-dotnet](https://github.com/actions/setup-dotnet), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `actions/setup-dotnet` from 6.0.0 to 6.1.0\n- [Release notes](https://github.com/actions/setup-dotnet/releases)\n- [Commits](https://github.com/actions/setup-dotnet/compare/v6...0f4a354dd5547a28c70b7853dbd95d5b67886e73)\n\nUpdates `github/codeql-action/init` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `github/codeql-action/analyze` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-dotnet\n  dependency-version: 6.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-12T11:30:14-05:00",
          "tree_id": "145f1a83d54d920e3fef461d85d8d250f9cb747e",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/5ff1764193f00073891b3f8c65cb811d4c669c10"
        },
        "date": 1794502314737,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7050446,
            "unit": "ns",
            "range": "± 347395.8314185707"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 32607952.333333332,
            "unit": "ns",
            "range": "± 1878433.1783285062"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "48992e6b8cacd10eb3f1e70e630e06d5de0f155d",
          "message": "build: pin the .NET SDK to the 10.0 major in global.json (#517)\n\nUbuntu runner image 20261111.196 preinstalls SDK 11.0.100. Without a\nglobal.json the build takes the newest installed SDK, so Linux and Windows\ncan compile with different SDKs (cross-OS reproducible-build mismatch seen on\nEtl-DbClient main 07871c1). Pin the 10.0 major with latestFeature roll-forward,\nas the fleet reproducible-builds standard specifies.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T13:52:27-05:00",
          "tree_id": "6d8d9d0f205e7a69f0c9fca30a0e81fa14fe7364",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/48992e6b8cacd10eb3f1e70e630e06d5de0f155d"
        },
        "date": 1794511249082,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8674866.5,
            "unit": "ns",
            "range": "± 538018.0144558358"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 33588901.166666664,
            "unit": "ns",
            "range": "± 833512.8880163361"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c2a66af548dbefca0bec579e6dcb1a8c6520d60d",
          "message": "ci: drop the retired vNext trigger from aot-smoke and cross-platform-differential (#520)\n\nBoth now run on pull requests into main and on manual dispatch only.\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-13T22:32:58-05:00",
          "tree_id": "b991ad6659269f3417876e0b1b3b0d52a7ec38ff",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/c2a66af548dbefca0bec579e6dcb1a8c6520d60d"
        },
        "date": 1794627669688,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 6962653,
            "unit": "ns",
            "range": "± 280277.2030169418"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 34386482,
            "unit": "ns",
            "range": "± 488874.8553985979"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "685938e3f8cd0b9dc81ecbd0351c0c548bd459ca",
          "message": "ci(shadow): re-measure once before failing on a regression (#519)\n\nThe nightly shadow run fails on a single measurement. Run 43414275799\n(2026-11-13) flagged ConcurrentSaves20 +48% with allocations flat, and\nthree manual dispatches afterwards all passed. On a first alert, re-measure\nbaseline then current once and fail only if the re-run alerts as well.\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-13T23:07:03-05:00",
          "tree_id": "a9befecbd49b4a37e116a81f7d4f850154b51ec9",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/685938e3f8cd0b9dc81ecbd0351c0c548bd459ca"
        },
        "date": 1794629777922,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 18480186.666666668,
            "unit": "ns",
            "range": "± 65150.217108873345"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 90804540.66666667,
            "unit": "ns",
            "range": "± 3065345.541995932"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "38f6b76210ec807d4170a179ecebdd08659cd80e",
          "message": "fix(deps): lift OpenTelemetry to 1.45.2 / 0.66b2 in the semgrep lock (#527)\n\nopentelemetry-api 1.45.1 has GHSA-mf5v-w3w3-f6cg (Dependabot alerts 48\nand 49, fixed in 1.45.2). Raise the override floor for the family and\nrecompile semgrep.txt with the uv command in its header, upgrading only\nthe opentelemetry-* packages.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T07:36:06-05:00",
          "tree_id": "76c279bc821241503553c024de0fac7bd1af45a3",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/38f6b76210ec807d4170a179ecebdd08659cd80e"
        },
        "date": 1794660204552,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 6611763.5,
            "unit": "ns",
            "range": "± 71523.03777804744"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 39137379.833333336,
            "unit": "ns",
            "range": "± 7041667.790681575"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d0cf118da1be7657ae19456883017a4c949481cd",
          "message": "docs: refresh the reproducible-build verifier for the SDK pin and copyright (#530)\n\nThe verifier said there was no global.json; #517 added one. Say what it\npins, that tags up to v0.4.1 predate it, how the copyright year behaves,\nand add the gh attestation verify step for the provenance attestation.\n\nRefs #507\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T08:11:39-05:00",
          "tree_id": "047d218f8bb9eb7deb69535c16a3fa9c3c257824",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/d0cf118da1be7657ae19456883017a4c949481cd"
        },
        "date": 1794663172489,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12420695.666666666,
            "unit": "ns",
            "range": "± 595593.4082957377"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 52770865,
            "unit": "ns",
            "range": "± 1390748.8606563732"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3ecad13eb2dbce96630946bb7f45e83a84325272",
          "message": "ci: pre-pull the Db2 image with retries before the Docker test suites (#508)\n\nDb2AuditTests failed on the last two push runs of Integration Tests (c1a5e34 and\nfe44cd1): Testcontainers' own pull of icr.io/db2_community/db2 retries three\ntimes a couple of seconds apart and then gives up on 'Get https://icr.io/v2/:\nClient.Timeout exceeded'. Pull the image in a step of its own, five attempts\nwith a growing back-off, in integration.yaml and in the Stage 1 job of pr.yaml,\nthe two jobs that run the Docker suites. The image name is read from\nDb2Fixture.cs so the workflow cannot drift from the tests. A pull that still\nfails fails the job; nothing is skipped.\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T19:37:49-05:00",
          "tree_id": "25cde59133e665208523b62b0ad6ade73e5ae7a9",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/3ecad13eb2dbce96630946bb7f45e83a84325272"
        },
        "date": 1794703574178,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 15437962.666666666,
            "unit": "ns",
            "range": "± 1514056.783027748"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 62189557.333333336,
            "unit": "ns",
            "range": "± 9462886.571944648"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "08fb302ff602b7defca3bffb3e414a643b5be4e9",
          "message": "ci(benchmarks): retry the SQLite trend check once before failing the run (#509)\n\nThe push-to-main SQLite trend gate failed 4 of 13 runs this week (11-02, 11-06,\n11-07, 11-08). The unaudited baselines slowed as much as the audited benchmarks\nand the commits in between only touched docs, examples and templates, which\npoints at shared-runner noise (#404 records the same pattern twice before).\n\nThe action stores its data point before it evaluates the alert, so a plain\nrerun would compare against the noisy point and pass on a real regression.\nCheck attempt 1 with auto-push off, discard the local gh-pages commit, re-run\nthe benchmark only if it alerted, and store the run that decides the outcome.\nTwo alerts in a row still fail the run and file the tracking issue.\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T20:09:59-05:00",
          "tree_id": "f0aac5dbace3e00bfb06925cdf5e53e2d3746ba1",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/08fb302ff602b7defca3bffb3e414a643b5be4e9"
        },
        "date": 1794705568503,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11874888,
            "unit": "ns",
            "range": "± 1660113.513801993"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 64532400.833333336,
            "unit": "ns",
            "range": "± 9374440.56122243"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9e5db5373fa90dd2b6e52f84e98e7245e325a2b2",
          "message": "Bump the dotnet-dependencies group with 11 updates (#535)\n\nBumps Meziantou.Analyzer from 3.0.320 to 3.0.322\nBumps Microsoft.AspNetCore.Identity.EntityFrameworkCore from 10.0.14 to 10.0.15\nBumps Microsoft.Bcl.TimeProvider from 10.0.14 to 11.0.0\nBumps Microsoft.EntityFrameworkCore.Design from 10.0.14 to 10.0.15\nBumps Microsoft.EntityFrameworkCore.Tasks from 10.0.14 to 11.0.0\nBumps Microsoft.Extensions.DependencyInjection.Abstractions from 10.0.14 to 11.0.0\nBumps Microsoft.Extensions.Hosting from 10.0.14 to 11.0.0\nBumps Microsoft.Extensions.Logging.Abstractions from 10.0.14 to 11.0.0\nBumps Microsoft.SourceLink.GitHub from 10.0.403 to 11.0.100\nBumps System.Security.Cryptography.Pkcs from 10.0.14 to 11.0.0\nBumps System.Security.Cryptography.Xml from 10.0.14 to 11.0.0\n\n---\nupdated-dependencies:\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.322\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.AspNetCore.Identity.EntityFrameworkCore\n  dependency-version: 10.0.15\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Bcl.TimeProvider\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.EntityFrameworkCore.Design\n  dependency-version: 10.0.15\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.EntityFrameworkCore.Tasks\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.DependencyInjection.Abstractions\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Hosting\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Extensions.Logging.Abstractions\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.SourceLink.GitHub\n  dependency-version: 11.0.100\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Xml\n  dependency-version: 11.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-18T21:25:54-05:00",
          "tree_id": "be8118712d88bd753e6547a6b7d3ec88404eb079",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/9e5db5373fa90dd2b6e52f84e98e7245e325a2b2"
        },
        "date": 1795055591603,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 6223257.333333333,
            "unit": "ns",
            "range": "± 147510.37953084297"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 31342295,
            "unit": "ns",
            "range": "± 2499154.060676732"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1eea8c8c494411595215fb8489d550825eaecd0c",
          "message": "ci: install the .NET 11.0.x SDK and keep net11.0 in every test stage (#536)\n\nSync of repo-template#831 for #513: 11.0.x beside 10.0.x in every\nactions/setup-dotnet step (26 steps in 20 workflows, including this\nrepository's own coverage, coyote, fuzz, integration, shadow and\nsourcelink-stepinto workflows), and 11\\.0 in the 7 pr.yaml TFM filters\nand the scripts/build-pr.ps1 Stage 2 mirror, so a net11.0 TFM is not\nfiltered out silently. Job names unchanged (they are required checks).\nglobal.json still pins the 10.0 SDK, so builds keep using SDK 10 until\nthe net11.0 PR stacked on this one moves the pin.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-20T18:53:34-05:00",
          "tree_id": "f5835eb9c48c6f1c47ab761453aaa6744a1dab9c",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/1eea8c8c494411595215fb8489d550825eaecd0c"
        },
        "date": 1795219247380,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 6087103.666666667,
            "unit": "ns",
            "range": "± 646504.4190385193"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 32444530.333333332,
            "unit": "ns",
            "range": "± 1155595.7576965801"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b2f45cc1431c56cc3a57538b403b26d643fc599a",
          "message": "build: add net11.0 to the packages, Tests.Unit and Tests.Smoke (#537)\n\n* ci: install the .NET 11.0.x SDK and keep net11.0 in every test stage\n\nSync of repo-template#831 for #513: 11.0.x beside 10.0.x in every\nactions/setup-dotnet step (26 steps in 20 workflows, including this\nrepository's own coverage, coyote, fuzz, integration, shadow and\nsourcelink-stepinto workflows), and 11\\.0 in the 7 pr.yaml TFM filters\nand the scripts/build-pr.ps1 Stage 2 mirror, so a net11.0 TFM is not\nfiltered out silently. Job names unchanged (they are required checks).\nglobal.json still pins the 10.0 SDK, so builds keep using SDK 10 until\nthe net11.0 PR stacked on this one moves the pin.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* build: add net11.0 to the packages, Tests.Unit and Tests.Smoke\n\n#513: net11.0 after net10.0 in the four src projects and in Tests.Unit\nand Tests.Smoke (TargetFrameworks kept on one line). The net11.0 slot\ntakes the same package group as net10.0 (EF Core 10.x, Npgsql EF 10.x,\nxunit runner 3.x): EF Core 11.0.0 is out, but Npgsql's EF Core 11\nprovider is still rc.3 and Pomelo has no 11.x, so EF 10 keeps every\nprovider on one EF major. global.json moves to the 11.0.100 SDK\n(latestFeature), which net11.0 needs. Feature changelog fragment added;\nthe version bump happens at release cut.\n\nNeeds the CI SDK change below it (merge that first).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs(readme): list net11.0 in the per-package target frameworks\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T15:04:09-05:00",
          "tree_id": "18e5cee2b2e19bd6367b0f2b3d451f8d5b01572c",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b2f45cc1431c56cc3a57538b403b26d643fc599a"
        },
        "date": 1795291978621,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17177476,
            "unit": "ns",
            "range": "± 369058.93779855815"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 80139237.5,
            "unit": "ns",
            "range": "± 2102419.4721874604"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cb92b98bdc576e931531fab43c8ab0ee18c91e5e",
          "message": "docs: describe the canonical reproducible-build gate in the verifier doc (#543)\n\n#507: docs/REPRODUCIBLE-BUILD.md described the old hand-edited workflow\n(build on Ubuntu and Windows, gate on cross-OS identity). State what the\ncanonical workflow does: same-commit double pack on Ubuntu gates\n(.dll/.pdb byte-identical, packages entry by entry), Windows reports.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T15:46:46-05:00",
          "tree_id": "cf1c3f0973a17c030bf15414d48f479018d1956d",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/cb92b98bdc576e931531fab43c8ab0ee18c91e5e"
        },
        "date": 1795294602022,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 13066966.166666666,
            "unit": "ns",
            "range": "± 363687.74139683804"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 57463447.5,
            "unit": "ns",
            "range": "± 9575062.729186216"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "25f06fcf8100787cff9b8030f52acee137225c3c",
          "message": "docs(readme): state the five-leg test matrix and per-leg TFM rule (#541)\n\n#510: the README test-matrix line from the fleet standard, adapted to\nthis repository (Docker-backed integration suites run on linux-x64 only;\nno .NET Framework TFM here).\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-22T18:52:49-05:00",
          "tree_id": "f10ae4b5411b21d4247301db6fd4000416d3748a",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/25f06fcf8100787cff9b8030f52acee137225c3c"
        },
        "date": 1795392523038,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 6951761,
            "unit": "ns",
            "range": "± 454474.3895897766"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 33285386.833333332,
            "unit": "ns",
            "range": "± 1295490.234971431"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b160d0828cc2f6ea6f1c9b3621e9724f1302858e",
          "message": "docs(adr): put the process record at 0000 (#548)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-23T18:49:55-05:00",
          "tree_id": "038a93ce2b10a98f6299c5ef5ac938c4e7f3c520",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b160d0828cc2f6ea6f1c9b3621e9724f1302858e"
        },
        "date": 1795478346641,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 13525143.166666666,
            "unit": "ns",
            "range": "± 1446402.1295287607"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 56889225,
            "unit": "ns",
            "range": "± 2256028.6559944223"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "573d6f6d791bdd73ccd494c9c9fbb997e196bec7",
          "message": "test: match doc-example type declarations without a wall-clock regex timeout (#551)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-25T08:16:29-05:00",
          "tree_id": "c5531b4156d9173c6f1a9c34f1053784b360c1e1",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/573d6f6d791bdd73ccd494c9c9fbb997e196bec7"
        },
        "date": 1795613096419,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 14550066.166666666,
            "unit": "ns",
            "range": "± 799161.0626008585"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 72665645,
            "unit": "ns",
            "range": "± 6010780.934403865"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "30b212eed33daf241d8b21758b45a796d6411c3a",
          "message": "fix(deps): override wcmatch to >=11.2 (GHSA-53pm-wgxf-c6qf) (#552)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-25T09:02:48-05:00",
          "tree_id": "9b1b54127c2ff11e468fe79bdd15aca15d9eba08",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/30b212eed33daf241d8b21758b45a796d6411c3a"
        },
        "date": 1795615896486,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 10101078.5,
            "unit": "ns",
            "range": "± 530542.5597225919"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 49349364.5,
            "unit": "ns",
            "range": "± 6293866.386661462"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0c5632ac36d9a96326532a1e3066bebb8fa08aaa",
          "message": "build(deps): Bump the github-actions group with 2 updates (#549)\n\nBumps the github-actions group with 2 updates: [actions/setup-go](https://github.com/actions/setup-go) and [danielpalme/ReportGenerator-GitHub-Action](https://github.com/danielpalme/reportgenerator-github-action).\n\n\nUpdates `actions/setup-go` from 7.0.0 to 7.1.0\n- [Release notes](https://github.com/actions/setup-go/releases)\n- [Commits](https://github.com/actions/setup-go/compare/b7ad1dad31e06c5925ef5d2fc7ad053ef454303e...d8cbb8045d7f43706b9177cceb36c1f91a6644d5)\n\nUpdates `danielpalme/ReportGenerator-GitHub-Action` from 5.5.12 to 5.6.0\n- [Release notes](https://github.com/danielpalme/reportgenerator-github-action/releases)\n- [Commits](https://github.com/danielpalme/reportgenerator-github-action/compare/861674232075b2c6bd1405a04c4bb9b150653e81...5f3701a41d14548c9b8e575a5c235230e515cbc0)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-go\n  dependency-version: 7.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: danielpalme/ReportGenerator-GitHub-Action\n  dependency-version: 5.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-27T08:13:30-05:00",
          "tree_id": "44af3e2942ff6c66b91e1ba09788bae8b15e2289",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/0c5632ac36d9a96326532a1e3066bebb8fa08aaa"
        },
        "date": 1795785832081,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 13632486.5,
            "unit": "ns",
            "range": "± 769350.3341995765"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 58062361,
            "unit": "ns",
            "range": "± 3825558.087664073"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1b495c5be33062516650f27182afb840768e0e0a",
          "message": "Bump the dotnet-dependencies group with 15 updates (#550)\n\nBumps coverlet.collector from 10.1.0 to 10.1.1\nBumps dotnet-reportgenerator-globaltool from 5.5.12 to 5.6.0\nBumps Meziantou.Analyzer from 3.0.322 to 3.0.341\nBumps Microsoft.CodeAnalysis.CSharp from 5.9.0 to 5.12.0\nBumps Microsoft.CodeAnalysis.CSharp.Workspaces from 5.9.0 to 5.12.0\nBumps Microsoft.CodeAnalysis.Workspaces.MSBuild from 5.9.0 to 5.12.0\nBumps microsoft.cst.devskim.cli from 1.0.100 to 1.0.103\nBumps Microsoft.Data.SqlClient from 7.1.1 to 7.1.2\nBumps MySqlConnector from 2.6.2 to 3.0.0\nBumps SonarAnalyzer.CSharp from 10.35.0.4138 to 10.36.0.15337\nBumps Testcontainers.Db2 from 4.16.0 to 4.17.0\nBumps Testcontainers.MsSql from 4.16.0 to 4.17.0\nBumps Testcontainers.MySql from 4.16.0 to 4.17.0\nBumps Testcontainers.Oracle from 4.16.0 to 4.17.0\nBumps Testcontainers.PostgreSql from 4.16.0 to 4.17.0\n\n---\nupdated-dependencies:\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: coverlet.collector\n  dependency-version: 10.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.341\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.CodeAnalysis.CSharp\n  dependency-version: 5.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.CodeAnalysis.CSharp.Workspaces\n  dependency-version: 5.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.CodeAnalysis.Workspaces.MSBuild\n  dependency-version: 5.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: microsoft.cst.devskim.cli\n  dependency-version: 1.0.103\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Data.SqlClient\n  dependency-version: 7.1.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: MySqlConnector\n  dependency-version: 3.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: MySqlConnector\n  dependency-version: 3.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: MySqlConnector\n  dependency-version: 3.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.36.0.15337\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.Db2\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.Db2\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.MsSql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.MsSql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.MsSql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.MsSql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.MySql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.MySql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.MySql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.Oracle\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.Oracle\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.PostgreSql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.PostgreSql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.PostgreSql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Testcontainers.PostgreSql\n  dependency-version: 4.17.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-27T09:55:21-05:00",
          "tree_id": "b6f2b081fdc8f62b824a585b6c14646859fcf5a4",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/1b495c5be33062516650f27182afb840768e0e0a"
        },
        "date": 1795791926799,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12679890.666666666,
            "unit": "ns",
            "range": "± 798026.4096032996"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 97567649.33333333,
            "unit": "ns",
            "range": "± 49851571.856745765"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1d7c0984fa11de84531f725bbbfd0c76b05455d4",
          "message": "ci: skip projects whose IsTestProject is explicitly false (release.yaml, pr.yaml Stages 1-3) (#554)\n\n* ci(release): skip projects whose IsTestProject is explicitly false\n\nThe release test loop ran `dotnet test` on every project under tests/. That\nis a no-op for the AotSmoke console apps, but a *.Tests.Aot project on\nxunit.v3.aot is a Microsoft.Testing.Platform app, and on the .NET 10 SDK the\nVSTest target fails it (\"Testing with VSTest target is no longer\nsupported\"). Skip a project when MSBuild evaluates IsTestProject to false,\nlike pr.yaml and build-pr.ps1 already do. An empty value still runs.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(pr): skip test projects whose IsTestProject is explicitly false in Stages 1-3\n\nStages 4 and 5 already skip a project under ./tests that sets\n<IsTestProject>false</IsTestProject> and fail one with neither that\nopt-out nor Microsoft.NET.Test.Sdk. Stages 1-3 did neither, so\n`dotnet test` ran on the Tests.Aot console app (#555), which\nMicrosoft.Testing.Platform refuses on the .NET 10 SDK. Stages 1 and 3\nget the Stage 4 bash block and Stage 2 gets repo-template's pwsh block.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-28T09:52:34-05:00",
          "tree_id": "57f0173ad10b9e3fbaf8cca5013f50bc77b6f364",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/1d7c0984fa11de84531f725bbbfd0c76b05455d4"
        },
        "date": 1795878005884,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 5600437.5,
            "unit": "ns",
            "range": "± 643102.3016542547"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 28636448,
            "unit": "ns",
            "range": "± 1887119.7497935842"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "941816748e5a39e68f8c5642898eb47db3a103c8",
          "message": "test(aot): add Tests.Aot, a Native AOT run of the serializer unit suites (#555)\n\ntests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Aot is a net10.0 Exe on\nxunit.v3.aot that links five Tests.Unit suites (ColumnValueWriter,\nPipeDelimitedEntityKeySerializer, StringAuditValueSerializer exact format,\nserializer edge cases, globalization invariance) plus TestKit's\nInMemoryAuditValueBuffer. PublishAot=true in the project, so the canonical\naot-smoke.yaml discovers, publishes and runs it on linux-x64 and linux-arm64.\nSuites that build an EF Core model, or derive from TestKit.Xunit (xUnit v2 +\nFsCheck), are not linked; the csproj records each exclusion and why.\n\nThe EF Core library gains InternalsVisibleTo for the new assembly because\nColumnValueWriter is internal.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-28T15:18:49-05:00",
          "tree_id": "caa620bb77592d9e4af76dc3d40ac52277d57561",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/941816748e5a39e68f8c5642898eb47db3a103c8"
        },
        "date": 1795897871925,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7273364.833333333,
            "unit": "ns",
            "range": "± 232184.7215307961"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 31994314.666666668,
            "unit": "ns",
            "range": "± 480148.4264113893"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "61a225189df8b94e5657a053dad028148828785b",
          "message": "build: add net11.0 to the integration suites and the benchmarks (#556)\n\nTests.Integration, Schema.Tests.Integration and the Benchmarks project were\nthe last multi-TFM lists without net11.0 (#513). The net11.0 slot reuses the\nnet10.0 slot's EF Core 10 provider packages and Compile Remove items (the\nproviders ship net10.0 builds, which net11.0 consumes). The benchmark\nsources' `#if NET10_0` provider blocks become `#if NET10_0_OR_GREATER` so\nthe net11.0 build compiles the same providers.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-28T16:39:54-05:00",
          "tree_id": "e7a4aced581d77445f4551e1470eb07d298725c7",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/61a225189df8b94e5657a053dad028148828785b"
        },
        "date": 1795902503428,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 6545749.666666667,
            "unit": "ns",
            "range": "± 70454.90259970086"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 29824009.666666668,
            "unit": "ns",
            "range": "± 920158.7502145123"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b582bb99553bdda930e4870e869271ae3165e26",
          "message": "ci(aot): delete the EF Core AOT consumer workflow (#557)\n\nLast bridge step of the Tests.Aot conversion. The canonical aot-smoke.yaml\n(AOT smoke (linux-x64) / (linux-arm64)) now publishes and runs Tests.Aot.\nMerge only after the owner has swapped the main ruleset's required check\nfrom \"Publish & run Native AOT consumer\" to the canonical AOT smoke names;\notherwise every open PR waits on a check that never reports.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-01T11:27:39-05:00",
          "tree_id": "1a062ada44a94c15ba43d6e05f438ab8e5f43062",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/7b582bb99553bdda930e4870e869271ae3165e26"
        },
        "date": 1796143094963,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 9234702.666666666,
            "unit": "ns",
            "range": "± 448020.25446327013"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 32390577.666666668,
            "unit": "ns",
            "range": "± 826010.0163232486"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5d5b47d4edb4dcc3e81952769b13dcc3378893d9",
          "message": "test(aot): delete the AotSmoke and AotSmoke.Setup harness (#558)\n\n* ci(aot): add the canonical aot-smoke.yaml beside the EF Core AOT consumer\n\nBridge step of the approved Tests.Aot conversion plan. The repository's\noriginal AOT workflow moves to aot-consumer.yaml and keeps its required\nlinux-x64 job name \"Publish & run Native AOT consumer\". Its arm64 job is\nrenamed so it no longer shares \"AOT smoke (linux-arm64)\" with the canonical\njob. aot-smoke.yaml is now repo-template's canonical copy, byte for byte.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(release): skip projects whose IsTestProject is explicitly false\n\nThe release test loop ran `dotnet test` on every project under tests/. That\nis a no-op for the AotSmoke console apps, but a *.Tests.Aot project on\nxunit.v3.aot is a Microsoft.Testing.Platform app, and on the .NET 10 SDK the\nVSTest target fails it (\"Testing with VSTest target is no longer\nsupported\"). Skip a project when MSBuild evaluates IsTestProject to false,\nlike pr.yaml and build-pr.ps1 already do. An empty value still runs.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(aot): add Tests.Aot, a Native AOT run of the serializer unit suites\n\ntests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Aot is a net10.0 Exe on\nxunit.v3.aot that links five Tests.Unit suites (ColumnValueWriter,\nPipeDelimitedEntityKeySerializer, StringAuditValueSerializer exact format,\nserializer edge cases, globalization invariance) plus TestKit's\nInMemoryAuditValueBuffer. PublishAot=true in the project, so the canonical\naot-smoke.yaml discovers, publishes and runs it on linux-x64 and linux-arm64.\nSuites that build an EF Core model, or derive from TestKit.Xunit (xUnit v2 +\nFsCheck), are not linked; the csproj records each exclusion and why.\n\nThe EF Core library gains InternalsVisibleTo for the new assembly because\nColumnValueWriter is internal.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(aot): delete the EF Core AOT consumer workflow\n\nLast bridge step of the Tests.Aot conversion. The canonical aot-smoke.yaml\n(AOT smoke (linux-x64) / (linux-arm64)) now publishes and runs Tests.Aot.\nMerge only after the owner has swapped the main ruleset's required check\nfrom \"Publish & run Native AOT consumer\" to the canonical AOT smoke names;\notherwise every open PR waits on a check that never reports.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(aot): delete the AotSmoke and AotSmoke.Setup harness\n\nTests.Aot replaces the hand-written EF Core AOT consumer (fleet standard\naot-smoke.md: no *.AotSmoke kind). Nothing references the two projects\nonce aot-consumer.yaml is gone: they leave the solution, and README,\ncopilot-instructions and build-pr.ps1's comment now name Tests.Aot.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(aot): add the canonical aot-smoke.yaml beside the EF Core AOT consumer\n\nBridge step of the approved Tests.Aot conversion plan. The repository's\noriginal AOT workflow moves to aot-consumer.yaml and keeps its required\nlinux-x64 job name \"Publish & run Native AOT consumer\". Its arm64 job is\nrenamed so it no longer shares \"AOT smoke (linux-arm64)\" with the canonical\njob. aot-smoke.yaml is now repo-template's canonical copy, byte for byte.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(release): skip projects whose IsTestProject is explicitly false\n\nThe release test loop ran `dotnet test` on every project under tests/. That\nis a no-op for the AotSmoke console apps, but a *.Tests.Aot project on\nxunit.v3.aot is a Microsoft.Testing.Platform app, and on the .NET 10 SDK the\nVSTest target fails it (\"Testing with VSTest target is no longer\nsupported\"). Skip a project when MSBuild evaluates IsTestProject to false,\nlike pr.yaml and build-pr.ps1 already do. An empty value still runs.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(aot): add Tests.Aot, a Native AOT run of the serializer unit suites\n\ntests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Aot is a net10.0 Exe on\nxunit.v3.aot that links five Tests.Unit suites (ColumnValueWriter,\nPipeDelimitedEntityKeySerializer, StringAuditValueSerializer exact format,\nserializer edge cases, globalization invariance) plus TestKit's\nInMemoryAuditValueBuffer. PublishAot=true in the project, so the canonical\naot-smoke.yaml discovers, publishes and runs it on linux-x64 and linux-arm64.\nSuites that build an EF Core model, or derive from TestKit.Xunit (xUnit v2 +\nFsCheck), are not linked; the csproj records each exclusion and why.\n\nThe EF Core library gains InternalsVisibleTo for the new assembly because\nColumnValueWriter is internal.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(aot): delete the EF Core AOT consumer workflow\n\nLast bridge step of the Tests.Aot conversion. The canonical aot-smoke.yaml\n(AOT smoke (linux-x64) / (linux-arm64)) now publishes and runs Tests.Aot.\nMerge only after the owner has swapped the main ruleset's required check\nfrom \"Publish & run Native AOT consumer\" to the canonical AOT smoke names;\notherwise every open PR waits on a check that never reports.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(aot): delete the EF Core AOT consumer workflow\n\nLast bridge step of the Tests.Aot conversion. The canonical aot-smoke.yaml\n(AOT smoke (linux-x64) / (linux-arm64)) now publishes and runs Tests.Aot.\nMerge only after the owner has swapped the main ruleset's required check\nfrom \"Publish & run Native AOT consumer\" to the canonical AOT smoke names;\notherwise every open PR waits on a check that never reports.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci(build-pr): keep main's build-pr.ps1; the comment update moved to #562\n\nscripts/build-pr.ps1 is protected, so changing it here alongside the harness\ndeletion failed the Protected Files Guard. The one-line comment change is in\nits own protected-only PR, #562.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-01T13:23:58-05:00",
          "tree_id": "81fd77508d7fe9e7e73c653121bd38ec651c5a0f",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/5d5b47d4edb4dcc3e81952769b13dcc3378893d9"
        },
        "date": 1796150013108,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 18114121.666666668,
            "unit": "ns",
            "range": "± 909618.1512790591"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 79422382,
            "unit": "ns",
            "range": "± 5297855.977650865"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "71a72ba2e6134d4c7772313dc5b519334c3ae5e4",
          "message": "build(deps): Bump the github-actions group across 1 directory with 5 updates (#560)\n\nBumps the github-actions group with 5 updates in the / directory:\n\n| Package | From | To |\n| --- | --- | --- |\n| [github/codeql-action/upload-sarif](https://github.com/github/codeql-action) | `4.39.3` | `4.39.5` |\n| [github/codeql-action/init](https://github.com/github/codeql-action) | `4.39.3` | `4.39.5` |\n| [github/codeql-action/analyze](https://github.com/github/codeql-action) | `4.39.3` | `4.39.5` |\n| [danielpalme/ReportGenerator-GitHub-Action](https://github.com/danielpalme/reportgenerator-github-action) | `5.6.0` | `5.6.1` |\n| [ossf/scorecard-action](https://github.com/ossf/scorecard-action) | `2.5.0` | `2.6.0` |\n\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.39.3 to 4.39.5\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/33d7b85da1a04171e211befe2c739303b9a4c066...915412ff23e8b7659517e607487dbeae018f2934)\n\nUpdates `github/codeql-action/init` from 4.39.3 to 4.39.5\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/33d7b85da1a04171e211befe2c739303b9a4c066...915412ff23e8b7659517e607487dbeae018f2934)\n\nUpdates `github/codeql-action/analyze` from 4.39.3 to 4.39.5\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/33d7b85da1a04171e211befe2c739303b9a4c066...915412ff23e8b7659517e607487dbeae018f2934)\n\nUpdates `danielpalme/ReportGenerator-GitHub-Action` from 5.6.0 to 5.6.1\n- [Release notes](https://github.com/danielpalme/reportgenerator-github-action/releases)\n- [Commits](https://github.com/danielpalme/reportgenerator-github-action/compare/5f3701a41d14548c9b8e575a5c235230e515cbc0...70c37c4d588cff5bf9cf190830c6f01dfcfb884b)\n\nUpdates `ossf/scorecard-action` from 2.5.0 to 2.6.0\n- [Release notes](https://github.com/ossf/scorecard-action/releases)\n- [Changelog](https://github.com/ossf/scorecard-action/blob/main/RELEASE.md)\n- [Commits](https://github.com/ossf/scorecard-action/compare/fa7117db83c52d787ae5a89f350999701505d78e...23f22cd43608bae7a1f1fa2603d7314dee9538a5)\n\n---\nupdated-dependencies:\n- dependency-name: danielpalme/ReportGenerator-GitHub-Action\n  dependency-version: 5.6.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.5\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.5\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.5\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: ossf/scorecard-action\n  dependency-version: 2.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-12-01T14:28:09-05:00",
          "tree_id": "c2c2e342eca905c522165721bcd2893aaf07e876",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/71a72ba2e6134d4c7772313dc5b519334c3ae5e4"
        },
        "date": 1796153996235,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 23081071.166666668,
            "unit": "ns",
            "range": "± 4395943.744178528"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 93690209.33333333,
            "unit": "ns",
            "range": "± 8654333.333909513"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1e14423ac2de1c3119d2ba70798365c5f70ebeaf",
          "message": "ci(build-pr): name Tests.Aot as the IsTestProject=false executable (#562)\n\nThe AotSmoke console apps are being deleted (#558); the comment now names the\nTests.Aot executable, which is what IsTestProject=false skips. Comment only.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-01T15:29:08-05:00",
          "tree_id": "d3ee9f1da46d045565636d8d43124c930ee7567f",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/1e14423ac2de1c3119d2ba70798365c5f70ebeaf"
        },
        "date": 1796158154720,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 9152757.666666666,
            "unit": "ns",
            "range": "± 1203008.1586491147"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 45034972.666666664,
            "unit": "ns",
            "range": "± 5798713.704453457"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "00d9a0749c9d382187ba8d2acb9fa51aaa7db479",
          "message": "feat(schema): record a header's ordinal within its transaction (#480)\n\n* feat(schema): record a header's ordinal within its transaction\n\nCloses #344 once the test pass lands (see the PR; this commit is production\ncode only and 15 existing tests still pin the v1 shape).\n\nEvery header from one SaveChanges shares a TransactionId, but nothing recorded\nthe order the entities were changed in: AuditedAtUtc is captured once per save\nand is identical across the group, and HeaderId is a random Guid. A consumer\ngrouping by transaction could not show what happened first.\n\nAuditHeader.Ordinal is an int, zero-based, assigned in AuditCapture from the\norder ChangeTracker.Entries() reported the entities -- beside HeaderId, in the\nsame loop that already builds the headers.\n\nSchema version goes 1 -> 2, so this is also the first real exercise of the\nupgrade machinery from #364. The v1 -> v2 step is two operations:\n\n  AddColumnOperation    int, NOT NULL, DefaultValue 0 -- which also backfills\n                        every pre-existing row\n  CreateIndexOperation  (TransactionId, Ordinal), matching the model so an\n                        upgraded database can replay a save in order without a\n                        sort, exactly as a fresh install can\n\nThe column is deliberately NOT database-generated. A probe across SQL Server,\nPostgreSQL, MySQL and SQLite showed that marking it ValueGeneratedOnAdd is not\nportable: MySQL rejects a non-key AUTO_INCREMENT column even on a fresh CREATE\nTABLE, SQLite has no identity concept for a non-PK column so EF omits it from\nINSERTs expecting generation that never happens, and PostgreSQL backfills\nexisting rows out of insert order -- which would make history misstate the\nordering rather than merely lack it. Full matrix on #344.\n\nThe TransactionId-only index is kept rather than widened: dropping it on\nupgrade would mean reconstructing the name EF gave it at v1-install time, which\nderives from whichever header table name was configured then and is not\nrecoverable from the model now. Keeping both also means a fresh install and an\nupgrade agree.\n\nTwo things the analysers forced, both genuine:\n\n  - AuditCapture.BuildHeaders went over MA0051's 60-line limit, so the detail\n    loop moved into AddDetails. One logical step of the same loop, not a\n    reusable operation.\n  - CurrentSchemaVersion is a public const, so changing its value is an API\n    change: RS0016 + RS0017 until PublicAPI.Unshipped records the removal of\n    `= 1` and the addition of `= 2`. Worth noting that a const in a public\n    surface is inlined by downstream assemblies, so a consumer that compiled\n    against version 1 keeps seeing 1 until it recompiles. Arguably this should\n    be static readonly; not changing that here, since that is itself a binary\n    break.\n\n`dotnet build -c Release` is clean: 0 errors, 6 warnings (the pre-existing\nout-of-support net6.0 notices).\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* test(schema): bring the tests up to the version-2 schema\n\nThe v1 -> v2 step landed with CurrentSchemaVersion = 2, but the tests still\nassumed a fresh install is version 1, so they ran their synthetic upgrade steps\nagainst a database already at the current version.\n\n- Upgrade tests (unit and integration) now install version 1 through the real\n  migrator with the version pinned by the stub, instead of through the\n  shipping migrator.\n- Add a test pinning what the real v1 step emits (AddColumn + CreateIndex).\n- Header index test expects the fourth index (TransactionId, Ordinal).\n- Accept the two migration-script snapshots, whose only change is the Ordinal\n  column and its index.\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* test(npgsql): shift the COPY header column indexes for Ordinal\n\nNpgsqlCopyAuditBulkWriter now writes Ordinal after TransactionId, so the\nheader row indexes after it move up by one. Also asserts Ordinal at\nindex 2.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(schema): take the v2 Ordinal index name from the model\n\nThe upgrade step rebuilt EF's conventional index name, which EF truncates to\nthe provider identifier limit on a fresh install. A 40-character header table\ngave a 65-character name that MySQL rejects after the column is committed,\nleaving the database on version 1 with retries failing on the column. Read the\nprovider-normalized name from the model instead, as a fresh install does.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(schema): run the shipping v1-to-v2 upgrade against each provider\n\nInstalls, seeds, strips the database back to the version-1 shape (no Ordinal\ncolumn or index) with the provider's own generator, then runs the shipping\nmigrator. Asserts the column, the preserved rows with Ordinal 0, version 2, and\nthat the index exists under the model's name. The custom-names case uses a\n40-character header table and the provider's custom schema.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(capture): pin the header ordinal sequence on every save path\n\nContiguous 0-based ordinals in change-tracker order with a NotAudited entity\ninterleaved, a restart at 0 on the next save, and the same sequence handed to\nthe bulk writer; each for SaveChanges and SaveChangesAsync. All six fail if\nevery header is given ordinal 0.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: rename the async parameter to useAsync in AuditCaptureOrdinalTests\n\nResolves code-scanning alerts 577-580 (contextual keyword used as an identifier).\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-12-01T16:57:32-05:00",
          "tree_id": "866f555d5e7f42b74729da45b3b57ba6c0c21c90",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/00d9a0749c9d382187ba8d2acb9fa51aaa7db479"
        },
        "date": 1796162768801,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 9202717,
            "unit": "ns",
            "range": "± 376197.2998268329"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 46895703,
            "unit": "ns",
            "range": "± 7096341.746431256"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1740ae668b0b29de5ec810001c6450f845f2d207",
          "message": "build(deps): bump reportgenerator 5.6.1, Meziantou 3.0.342, Sonar 10.37 (protected files from #561) (#565)\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-01T19:49:25-05:00",
          "tree_id": "719f683d551347234cf1f18e1b7636b88300288f",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/1740ae668b0b29de5ec810001c6450f845f2d207"
        },
        "date": 1796173109764,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 12582238.666666666,
            "unit": "ns",
            "range": "± 549374.4130830389"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 57783592,
            "unit": "ns",
            "range": "± 1165959.4322736962"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f3bae4d6c1c3bbeaf16e8832defbc5dd92316fe5",
          "message": "build(deps): bump test packages, Npgsql and Serilog from #561; pin the net6.0 test slot (#564)\n\nTakes the non-protected half of Dependabot PR #561: Microsoft.NET.Test.Sdk\n17.13.0 -> 18.12.0, xunit.runner.visualstudio 3.0.2 -> 4.0.1, Npgsql 10.0.4,\nSerilog.Extensions.Hosting / Serilog.Settings.Configuration 11.0.0.\n\nTest.Sdk 18.x and runner 4.x drop net6.0, which failed every #561 test job\non Tests.Unit's net6.0 slot. That slot now keeps exact [17.13.0] / [3.0.2] pins.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-01T21:24:35-05:00",
          "tree_id": "3494942fc24be22bd4a55b281359214e0616a8c9",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/f3bae4d6c1c3bbeaf16e8832defbc5dd92316fe5"
        },
        "date": 1796178834085,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 32707132.666666668,
            "unit": "ns",
            "range": "± 37413483.47340785"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 57981192.5,
            "unit": "ns",
            "range": "± 5334477.624439622"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b3e56327f00397e1a2df170263bada621f008fc4",
          "message": "test(schema): freeze the version-1 install DDL per provider (#498)\n\n* test(schema): freeze the version-1 install DDL per provider\n\nContent of the former #486, rebuilt on test/422-test-suite-cleanup-v2-v3 without the draft #480 underneath.\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* test(schema): cover DatabaseSchemaText's unique-constraint rendering\n\nThe audit schema declares no unique constraint, so no shared fact reached the\nline that renders one and Stage 1's 100% test-assembly gate failed at 98% for\nSchema.Tests.Integration (line 97 of DatabaseSchemaText.cs). Add a SQLite fact\nthat describes a table with a UNIQUE constraint and asserts it is rendered.\n\nCo-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>\n\n* test(schema): compare column collations in the schema text\n\nThe canonical text rendered only the store type, so SQLite columns declared\nTEXT and TEXT COLLATE NOCASE compared equal. Render DatabaseColumn.Collation\nand pin it with a regression case.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test(schema): revert to the v1 shape on SQLite with a direct DROP COLUMN\n\n#480's RevertToVersionOneShapeAsync drops AuditHeader.Ordinal through EF's\nmigrations SQL generator. On SQLite that generator rebuilds the table from the\nmodel, which still has Ordinal, so the column survived and the shared upgrade\ntest failed once this branch added the SQLite fixture. SQLite 3.35+ drops a\ncolumn in place, so issue that statement directly there; other providers are\nunchanged.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-03T15:16:44-05:00",
          "tree_id": "e04d86a48f31660b8767d4e7f12c5855a8636659",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b3e56327f00397e1a2df170263bada621f008fc4"
        },
        "date": 1796329511192,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7089985.333333333,
            "unit": "ns",
            "range": "± 338912.3323107811"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 35061690.166666664,
            "unit": "ns",
            "range": "± 1523183.3503243572"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "22166e6c5126087d3debec350ec51660e18c6f2d",
          "message": "build(deps): bump xunit.runner.visualstudio 4.0.1 -> 4.0.2 on the net8.0+ test slots (#572)\n\nDependabot can't offer this bump because the same projects also target\nolder frameworks. The net6.0 [3.0.2] pin is unchanged.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-05T11:08:03-05:00",
          "tree_id": "f3e34cc2834e8b54f3ba9a313d2ea4a6b019d616",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/22166e6c5126087d3debec350ec51660e18c6f2d"
        },
        "date": 1796487471329,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17176941,
            "unit": "ns",
            "range": "± 527169.4572175061"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 81781351.16666667,
            "unit": "ns",
            "range": "± 2536839.9438940436"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bf799e807e11fe6a8b5fbb75039199a8b3bf7c69",
          "message": "docs: add a page on importing audit rows from another store (#573)\n\nCovers the non-auditing import context, one-save atomicity, idempotent\nretries on HeaderId, DetailId reassignment, trust checks and schema\nownership. The OccurredAtUtc part waits for #566.\n\nRefs #570\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-05T12:28:44-05:00",
          "tree_id": "8b0032f3615294d7c516a0b2d2cf4887f6b7d6f9",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/bf799e807e11fe6a8b5fbb75039199a8b3bf7c69"
        },
        "date": 1796492213682,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7905865,
            "unit": "ns",
            "range": "± 569359.703253576"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 33500829.333333332,
            "unit": "ns",
            "range": "± 1705385.2427572876"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "085101bb46879253cff16197759cb1677d413272",
          "message": "Release v0.5.0 — header ordinal, schema v2, net11.0, versioned schema upgrades (#574)\n\n* release: v0.5.0\n\nMinor bump per the 0.x policy (every 0.x release is a minor bump); the\ncycle also carries new surface (AuditHeader.Ordinal, schema v2, net11.0)\nand a serializer decode-type change.\n\n- Abstractions, EntityFrameworkCore, TestKit.Xunit, Cli: 0.4.1 -> 0.5.0\n  (lockstep family)\n- EntityFrameworkCore.Npgsql (versioned independently): 0.1.0 -> 0.2.0\n  (src changed since v0.4.1: net11.0, Ordinal in the COPY writer, deps)\n- PublicAPI.Unshipped folded into PublicAPI.Shipped\n- CHANGELOG assembled from 24 fragments\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: re-run checks with the no-changelog label\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: re-run checks with the perf-impact-acknowledged label\n\nThe benchmark gate flagged different benchmarks on each run (4 on the first,\n1 other on the re-run) for a PR that changes only versions, PublicAPI text\nand the changelog: runner noise.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T18:29:12-05:00",
          "tree_id": "b3c6a8b27a020ad9baa9f348cc37f708c82d990f",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/085101bb46879253cff16197759cb1677d413272"
        },
        "date": 1796686609331,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 6293434.333333333,
            "unit": "ns",
            "range": "± 974661.5551012225"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 28844567.333333332,
            "unit": "ns",
            "range": "± 514032.98315802007"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "024c54d9309fad74f866155f7faa580a444130e3",
          "message": "build(props): use the SDK's built-in SourceLink, drop Microsoft.SourceLink.GitHub (#575)\n\nThe 11.x package pulls in System.IO.Hashing 11.0.0, which warns on every\nnet8.0 build. The SDK pinned in global.json already provides SourceLink for\nGitHub. Same change as repo-template #860.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T20:33:43-05:00",
          "tree_id": "41a0240f35fcb113f687b51e85be57cd78112064",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/024c54d9309fad74f866155f7faa580a444130e3"
        },
        "date": 1796694928820,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 18502110.333333332,
            "unit": "ns",
            "range": "± 658299.9339786792"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 80452194.66666667,
            "unit": "ns",
            "range": "± 9536617.386978485"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e6107fc7b60d4ba5a7789301cff119692c796116",
          "message": "chore(pack): advance PackageValidation baseline to 0.2.0/0.5.0 (#576)\n\n* chore(pack): advance PackageValidation baseline to 0.2.0/0.5.0\n\nThe release is on nuget.org, so the next release validates its API surface\nagainst what actually shipped.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* chore: re-run checks after perf-impact-acknowledged label\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T22:21:14-05:00",
          "tree_id": "bb1d8b3deb57440c42fe630af941e2f5a32afc62",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/e6107fc7b60d4ba5a7789301cff119692c796116"
        },
        "date": 1796700633901,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 18738460,
            "unit": "ns",
            "range": "± 893423.2647345825"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 82880374.83333333,
            "unit": "ns",
            "range": "± 1510726.4796058661"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b7609ee63c71e469583513ef704f541ff0793fed",
          "message": "Bump the dotnet-dependencies group with 5 updates (#577)\n\nBumps dotnet-stryker from 5.1.0 to 5.2.0\nBumps Meziantou.Analyzer from 3.0.342 to 3.0.344\nBumps Microsoft.Data.SqlClient from 7.1.2 to 8.0.0\nBumps Microsoft.EntityFrameworkCore.Design from 9.0.20 to 9.0.23\nBumps Serilog from 4.4.0 to 4.4.1\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-stryker\n  dependency-version: 5.2.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.344\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Data.SqlClient\n  dependency-version: 8.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.EntityFrameworkCore.Design\n  dependency-version: 9.0.23\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog\n  dependency-version: 4.4.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-08T15:42:18-05:00",
          "tree_id": "c71cdbcaf3f71bb6dcbe9aa51e06d71d3b9a277f",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b7609ee63c71e469583513ef704f541ff0793fed"
        },
        "date": 1796763063034,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 5907815.833333333,
            "unit": "ns",
            "range": "± 616122.3477275706"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 30519745.166666668,
            "unit": "ns",
            "range": "± 1635323.0138004336"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8560d2910f480c633765ef533d7ad0f2c5d5b2c5",
          "message": "docs: say the .NET 11 SDK is a build requirement, not a consumer TFM limit (#579)\n\nSame rewording as ETL-SqlBulkCopy#745 (d6b4714).\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T20:49:11-05:00",
          "tree_id": "ef613cbdf32d3002d658a0c134dbc627e691dcca",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/8560d2910f480c633765ef533d7ad0f2c5d5b2c5"
        },
        "date": 1796867882348,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11983619,
            "unit": "ns",
            "range": "± 375120.4243399711"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 53637165.666666664,
            "unit": "ns",
            "range": "± 2166445.839999083"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "680aba4c8fc1a050f06beba3d056500110619c45",
          "message": "fix(deps): bump Identity.EntityFrameworkCore to 10.0.16 (GHSA-47j5-f64q-w7xc) (#581)\n\n* fix(deps): bump Microsoft.AspNetCore.Identity.EntityFrameworkCore to 10.0.16 (GHSA-47j5-f64q-w7xc)\n\nResolves Dependabot alert 52 (medium) on the DocExamples test project.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(deps): bump CLI Microsoft.Extensions.Hosting to 11.0.1 (System.Text.Json advisories)\n\nHosting 11.0.0 pulls System.Text.Json 11.0.0, which now has two high-severity\nadvisories (GHSA-jhxf-6qff-p2jg, GHSA-mr7c-36pq-2g89). With warnings as\nerrors, NU1903 fails restore of the CLI and its tests, failing Stage 1 and\nVerify SourceLink. The CLI unit tests' Logging.Abstractions pin moves to\n11.0.1 too, otherwise restore reports an NU1605 downgrade.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs(changelog): add fragment for the CLI Hosting 11.0.1 bump\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(deps): pin Microsoft.Bcl.Cryptography 10.0.16 in Schema.Tests.Integration\n\nMicrosoft.Data.SqlClient 8.0.0 pulls Microsoft.Bcl.Cryptography 10.0.15 on\nnet10.0/net11.0, which carries GHSA-jhxf-6qff-p2jg. Stage 1 restores that\nproject with warnings as errors, so NU1903 failed the run. 10.0.16 is the\npatched release.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-12T12:19:56-05:00",
          "tree_id": "75dfc137d3a96ddf938616255859dab3c3f91b5b",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/680aba4c8fc1a050f06beba3d056500110619c45"
        },
        "date": 1797096568268,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 19712361.833333332,
            "unit": "ns",
            "range": "± 862094.9612440229"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 87380739,
            "unit": "ns",
            "range": "± 7373472.877821753"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "197a9080f34866a1bf3758f5e6af41124d686b47",
          "message": "build(deps): Bump danielpalme/ReportGenerator-GitHub-Action (#582)\n\nBumps the github-actions group with 1 update: [danielpalme/ReportGenerator-GitHub-Action](https://github.com/danielpalme/reportgenerator-github-action).\n\n\nUpdates `danielpalme/ReportGenerator-GitHub-Action` from 5.6.1 to 5.6.3\n- [Release notes](https://github.com/danielpalme/reportgenerator-github-action/releases)\n- [Commits](https://github.com/danielpalme/reportgenerator-github-action/compare/70c37c4d588cff5bf9cf190830c6f01dfcfb884b...fd404d06b34ea07a99ad9bf691bfc0b2cb9fcdb4)\n\n---\nupdated-dependencies:\n- dependency-name: danielpalme/ReportGenerator-GitHub-Action\n  dependency-version: 5.6.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-15T21:33:17-05:00",
          "tree_id": "5dcabd2a56a10fba6a04e686aefea68010e3a72b",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/197a9080f34866a1bf3758f5e6af41124d686b47"
        },
        "date": 1797388992469,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 13071267.833333334,
            "unit": "ns",
            "range": "± 920672.0045240505"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 62789058.666666664,
            "unit": "ns",
            "range": "± 8648615.36965313"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "95d7df75b5806b8341d7043dde55f99c64796187",
          "message": "docs(review): add the review flow map (#584)\n\nAreas, invariants and end-to-end flows that the thorough code review traces in this repo.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-15T22:50:01-05:00",
          "tree_id": "7f8fba5b9a08a229c6713281776262d22e2bb88a",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/95d7df75b5806b8341d7043dde55f99c64796187"
        },
        "date": 1797394282162,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17054240.5,
            "unit": "ns",
            "range": "± 165800.22470129526"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 79851791.66666667,
            "unit": "ns",
            "range": "± 5213138.963100863"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "95d7df75b5806b8341d7043dde55f99c64796187",
          "message": "docs(review): add the review flow map (#584)\n\nAreas, invariants and end-to-end flows that the thorough code review traces in this repo.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-15T22:50:01-05:00",
          "tree_id": "7f8fba5b9a08a229c6713281776262d22e2bb88a",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/95d7df75b5806b8341d7043dde55f99c64796187"
        },
        "date": 1797395926439,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 6647032.333333333,
            "unit": "ns",
            "range": "± 334611.3037979042"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 32646089.333333332,
            "unit": "ns",
            "range": "± 2205136.3308352013"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1b105c5a941f8c10b55a15654358c5fc6913a32a",
          "message": "fix(efcore): roll back an owned transaction a previous save leaked (#653)\n\n* fix(efcore): roll back an owned transaction a previous save leaked\n\nAuditSaveChangesInterceptor opens its owned transaction in SavingChanges. When\nthe save then ends through a path none of its hooks sees (an interceptor\nregistered after it throws from SavingChanges; or, on the net6.0 asset running\nEF Core 7, a cancelled save, since SaveChangesCanceledAsync is compiled only for\nnet8+), the transaction stayed current on the context and the next save joined\nit and committed it in FinishAudit. BeginAudit / BeginAuditCoreAsync now roll\nback and dispose a leftover owned transaction before starting, and the class\ndocs describe the interceptor-ordering rule.\n\nCloses #598\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* test: drop the redundant onBehalfOfUserId argument (InspectCode)\n\nPassing null repeats the parameter's default value; code scanning flagged it\non the PR.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-18T10:26:42-05:00",
          "tree_id": "8f5195607b235458ee6dec1211e841f71d9a483d",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/1b105c5a941f8c10b55a15654358c5fc6913a32a"
        },
        "date": 1797608114843,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 6963845,
            "unit": "ns",
            "range": "± 913077.2935513181"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 35372840,
            "unit": "ns",
            "range": "± 3752584.6065080264"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "958ef0322bb043fcf9207de8c14d533383d82c35",
          "message": "ci(pr): anchor the Stage 2 coverage parser on assembly rows (#659)\n\nStage 2's regex started with `^\\s*`, so ReportGenerator's indented\nper-class rows matched and a single class below 95% failed Windows while\nStage 1 and build-pr.ps1 passed the same commit. Anchor at column 1 as\nthey do, and fail when no row matches, as Stage 1 does.\n\nCloses #631\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-18T11:45:22-05:00",
          "tree_id": "795d43a02b82cad01edc0e2305d00d6ad94d4f2b",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/958ef0322bb043fcf9207de8c14d533383d82c35"
        },
        "date": 1797612905715,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 18438823.333333332,
            "unit": "ns",
            "range": "± 301324.8796188813"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 85573908.16666667,
            "unit": "ns",
            "range": "± 10383772.997691173"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "38a7b426fbf123e45c37bf3830a277c79e217d7e",
          "message": "ci(release): deploy versioned docs only after the NuGet publish (#670)\n\ntrigger-docs needed only validate-release, so a failed pack or NuGet\npush still added the version to the docs site and pointed \"latest\" at\na version that is not on NuGet. Wait for pack-and-validate and\npublish-nuget; a skipped publish (nothing to pack) still deploys.\n\nCloses #642\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-18T14:34:44-05:00",
          "tree_id": "3b2eabba73658d3ed151e02b652b27d5b0fe4105",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/38a7b426fbf123e45c37bf3830a277c79e217d7e"
        },
        "date": 1797623038387,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 16035858.833333334,
            "unit": "ns",
            "range": "± 1079765.104618747"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 58584492.333333336,
            "unit": "ns",
            "range": "± 2750532.7337272926"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "82efb9c074e77591ac702130eedf14b55619874e",
          "message": "build: drop the leftover ImplicitUsings in Abstractions and TestKit.Xunit (#681)\n\n#395 removed implicit usings from the multi-target projects, but these\ntwo still enabled them on every TFM except netstandard2.0. The code\nalready carries explicit usings for the netstandard2.0 slot, so remove\nthe property.\n\nVerified: Release build of Abstractions, TestKit.Xunit and\nEntityFrameworkCore on every TFM, 0 warnings.\n\nRefs #608 (the decimal key scale and enum ValueType format change\nstored data; AuditUser validation needs a choice of where and which\nexception; left for the owner).\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-18T16:49:42-05:00",
          "tree_id": "07ba68ebb5e67fdf22b923529a2b881eff92c3dd",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/82efb9c074e77591ac702130eedf14b55619874e"
        },
        "date": 1797631206386,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 27367216.666666668,
            "unit": "ns",
            "range": "± 15119225.0283217"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 88362394.83333333,
            "unit": "ns",
            "range": "± 51470700.97838581"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d5f0239071bcb47d11d83788e98dc0ef6de97fa9",
          "message": "ci(pr): compare the Stage 4/5 test-assembly ledgers and record every TFM (#697)\n\nThe decision on #643: compare the Stage 4/5 ledgers and fail when an\nexpected test assembly did not run, as Stages 1 and 3 check theirs;\ncorrect the comments that point at a Stage 1 fix. Protected-only branch\n(.github/workflows/pr.yaml is the only file).\n\nStages 4 and 5 (Linux/Windows ARM64) wrote stage{4,5}-test-assembly-names\nand stage{4,5}-ran-test-assemblies, and nothing read either file.\n\n- The ledgers now hold \"<tfm> <assembly name>\" lines, plus a third,\n  stage{4,5}-skipped-test-assemblies, for TFMs skipped by a stated rule:\n  no ARM64-compatible TFM, an explicit IsTestProject=false opt-out, or a\n  TFM the stage does not run (.NET Framework, netcoreapp3.1, net5.0).\n  After the loop, an expected line that is neither ran nor skipped fails\n  the step, and so does a stage where nothing ran (Stage 3 refuses the\n  same). RequiresLinuxContainers projects are skipped before evaluation,\n  so they are not expected.\n- A tested TFM with no evaluated assembly name now fails the step\n  instead of recording nothing.\n- Bug found while simulating: the AssemblyName loop read\n  `printf '%s' \"$tfm_raw\" | tr ';' '\\n'`, which has no trailing newline,\n  so `read` dropped the last TFM. Single-TFM projects (Cli.Tests.Unit,\n  Fuzz, Concurrency, DocExamples, Npgsql.Tests.Unit, Aot) were never\n  recorded and multi-TFM projects lost net11.0. It now prints a trailing\n  newline. stryker.yaml:248 has the same pattern; it is not changed here.\n- Comments: \"see Stage 1 for why a raw <AssemblyName> grep is not\n  enough\" pointed at a fix Stage 1 does not have (it still greps); the\n  comment now gives the reason itself. \"the row check de-duplicates\"\n  referred to a check that did not exist.\n\nVerified locally (Windows, Git Bash):\n- actionlint -shellcheck= .github/workflows/pr.yaml: exit 0.\n  actionlint with its shellcheck pass did not finish locally on this\n  file within several minutes, and hung the same way on the unmodified pr.yaml,\n  so the shellcheck half was run directly on the changed steps (below).\n- shellcheck -s bash on the extracted Stage 4 and Stage 5 run: steps:\n  exit 0, no findings. The two extracted steps differ only in the stage\n  number and three stage-specific message/comment lines.\n- Ran the extracted Stage 4 step under `bash -eo pipefail` against this\n  tree, with real `dotnet msbuild` evaluation and `dotnet test` shimmed\n  to report 7 tests: exit 0; the 12 expected <tfm, assembly> pairs of\n  the 7 test projects that run (net6.0/net8.0/net10.0/net11.0) all\n  ran, the Aot project's net10.0 is skipped (opt-out), and the 3\n  container suites are not expected. Before the newline fix the same\n  run recorded only 5 pairs.\n- Same step with one injected `continue` that skips net10.0 in the test\n  loop: exit 1, listing the 7 net10.0 pairs that did not run.\n- Compare block alone against hand-made ledgers: all ran -> 0; one TFM\n  dropped -> 1; one project dropped -> 1; project skipped by rule -> 0;\n  nothing ran -> 1.\n- Not run on a real GitHub ARM64 runner.\n\nCloses #643\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-19T12:29:59-05:00",
          "tree_id": "362247e91a7198a9c975c8e3181ebd5bdb4a0c5b",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/d5f0239071bcb47d11d83788e98dc0ef6de97fa9"
        },
        "date": 1797701911742,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7764272.833333333,
            "unit": "ns",
            "range": "± 696576.7587339771"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 35954060.166666664,
            "unit": "ns",
            "range": "± 591017.8985295906"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "651ef1bf7e4ccbc580de743a45bd3f7d2ce2d415",
          "message": "test: correct comments left stale by dependency and TFM changes (#703)\n\n- Pkcs override comments in the Schema, Tests.Integration and Cli.Tests.Unit\n  projects named a \"patched 9.0.x/10.0.x release\" while the pin is 11.0.0;\n  they now state the real pin and the real removal condition.\n- The Schema project's TFM-scoping comment now names net11.0.\n- The migrator integration base no longer says the library installs v1.\n- The snapshot test doc names the real .verified.sql extension.\n\nCloses #616\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-19T14:02:01-05:00",
          "tree_id": "e477301881ec1fb7161c103221847c803f50d296",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/651ef1bf7e4ccbc580de743a45bd3f7d2ce2d415"
        },
        "date": 1797707483024,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 17186814,
            "unit": "ns",
            "range": "± 644201.4103842059"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 79637608.66666667,
            "unit": "ns",
            "range": "± 11959873.902100068"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d79e4dd0721eca59d432e34ecbc03d6f013a9fe",
          "message": "ci(release): say what the release .nupkg hash manifest can and cannot confirm (#714)\n\nThe comment above \"Generate reproducible-build manifest\" said the published\n.nupkg SHA-256 values let a third party rebuild from the tag and confirm\nbyte-for-byte reproducibility. They cannot: NuGet stamps the pack time into\nevery zip entry, so a rebuilt .nupkg never matches (reproducible-build.yaml\nsays the same and compares the .dll/.pdb entries instead), and\ndocs/REPRODUCIBLE-BUILD.md already tells readers to use the manifest only to\nconfirm a download. Correct the comment. Comment only; no step changes.\n\nRefs #634. Done earlier: #649 builds the shipped packages with\nContinuousIntegrationBuild=true and corrected the Directory.Build.props\ncomment. Left for the owner: whether the manifest should also publish the\nper-entry .dll/.pdb hashes a rebuild can be compared with (an addition to a\npublished artifact's format, with a docs/REPRODUCIBLE-BUILD.md update); the\nreproducible-build.yaml line 44 comment (\"Turns on ContinuousIntegrationBuild\nin Directory.Build.props\") is in the fleet-synced copy, so it belongs in\nrepo-template.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-19T15:45:34-05:00",
          "tree_id": "3414bc2903c19d96e9205acd95163310f55acd68",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/0d79e4dd0721eca59d432e34ecbc03d6f013a9fe"
        },
        "date": 1797713735482,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11734307.166666666,
            "unit": "ns",
            "range": "± 339580.44453462475"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 56673835,
            "unit": "ns",
            "range": "± 7831363.835854647"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5958525e73dba20f6f1eb33c6c8af61e4b8a5a3c",
          "message": "test(efcore): reference Verify.Xunit on net10.0 only; stop binding options to a disposed connection (#705)\n\n- Verify.Xunit sat in the net10.0/net11.0 item group while the only snapshot\n  tests are #if NET10_0, so net11.0 restored an unused dependency. It now has\n  its own net10.0-only item group; the comment names .verified.sql.\n- AuditingDbContextConstructorTests.BuildOptions returned options bound to a\n  SqliteConnection disposed on return; it now uses a connection string.\n\nCloses #619\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-19T18:38:42-05:00",
          "tree_id": "233e96f70ee2a8228665984aa16e910e03c9da2d",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/5958525e73dba20f6f1eb33c6c8af61e4b8a5a3c"
        },
        "date": 1797723978143,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 6872175.166666667,
            "unit": "ns",
            "range": "± 405884.5251106937"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 32630603.833333332,
            "unit": "ns",
            "range": "± 1639017.4509883455"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f60c485bc6d98f3a659a9f69437f378576bfa493",
          "message": "build(deps): Bump the github-actions group with 4 updates (#716)\n\nBumps the github-actions group with 4 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [github/codeql-action/init](https://github.com/github/codeql-action), [github/codeql-action/analyze](https://github.com/github/codeql-action) and [marocchino/sticky-pull-request-comment](https://github.com/marocchino/sticky-pull-request-comment).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.39.5 to 4.39.6\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/v4.39.5...819595899d1cfe1cc8699600736abce75d59edb3)\n\nUpdates `github/codeql-action/init` from 4.39.5 to 4.39.6\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/915412ff23e8b7659517e607487dbeae018f2934...819595899d1cfe1cc8699600736abce75d59edb3)\n\nUpdates `github/codeql-action/analyze` from 4.39.5 to 4.39.6\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/915412ff23e8b7659517e607487dbeae018f2934...819595899d1cfe1cc8699600736abce75d59edb3)\n\nUpdates `marocchino/sticky-pull-request-comment` from 3.0.5 to 4.0.0\n- [Release notes](https://github.com/marocchino/sticky-pull-request-comment/releases)\n- [Commits](https://github.com/marocchino/sticky-pull-request-comment/compare/5770ad5eb8f42dd2c4f34da00c94c5381e49af88...ce9fea08e4be7d9049893dc16adce10d344b6b2c)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.6\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.6\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.6\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: marocchino/sticky-pull-request-comment\n  dependency-version: 4.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-12-19T19:23:00-05:00",
          "tree_id": "c228ac8b4a5ca39f046a7c0422ee119951586791",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/f60c485bc6d98f3a659a9f69437f378576bfa493"
        },
        "date": 1797726750464,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 13328266.5,
            "unit": "ns",
            "range": "± 106753.50573634573"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 59327319.166666664,
            "unit": "ns",
            "range": "± 1308741.1488680004"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d1190dd65addec074dbc7ae09e99c65833364de2",
          "message": "Bump dotnet-reportgenerator-globaltool and 12 others (#717)\n\nBumps dotnet-reportgenerator-globaltool from 5.6.1 to 5.6.3\nBumps Meziantou.Analyzer from 3.0.344 to 3.0.354\nBumps Microsoft.Bcl.Cryptography from 10.0.16 to 11.0.1\nBumps Microsoft.NET.Test.Sdk from 18.12.0 to 18.13.0\nBumps Microsoft.VisualStudio.Threading.Analyzers from 18.12.1 to 18.13.4\nBumps Serilog from 4.4.1 to 4.4.2\nBumps Serilog.Extensions.Hosting from 11.0.0 to 11.0.1\nBumps Serilog.Settings.Configuration from 11.0.0 to 11.0.1\nBumps Serilog.Sinks.Console from 6.1.1 to 6.1.2\nBumps Serilog.Sinks.File from 7.0.0 to 8.0.0\nBumps SonarAnalyzer.CSharp from 10.37.0.15768 to 10.38.0.16364\nBumps System.Security.Cryptography.Pkcs from 11.0.0 to 11.0.1\nBumps xunit.v3.aot from 4.0.3 to 4.0.4\n\n---\nupdated-dependencies:\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.354\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.Bcl.Cryptography\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.NET.Test.Sdk\n  dependency-version: 18.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.VisualStudio.Threading.Analyzers\n  dependency-version: 18.13.4\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog\n  dependency-version: 4.4.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog.Extensions.Hosting\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog.Settings.Configuration\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog.Sinks.Console\n  dependency-version: 6.1.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Serilog.Sinks.File\n  dependency-version: 8.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.38.0.16364\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: System.Security.Cryptography.Pkcs\n  dependency-version: 11.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: xunit.v3.aot\n  dependency-version: 4.0.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-12-19T21:48:51-05:00",
          "tree_id": "ecc200afdecd87b279fb4d6799067e0c547727f7",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/d1190dd65addec074dbc7ae09e99c65833364de2"
        },
        "date": 1797735541395,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 13093384,
            "unit": "ns",
            "range": "± 820373.0105512979"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 60336623.833333336,
            "unit": "ns",
            "range": "± 2732120.43224129"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fc75b33f151018e4a0462e996638427d2ed96fe2",
          "message": "fix(schema): widen AuditDetail.ValueType to 1024 (schema version 3) (#721)\n\nStringAuditValueSerializer writes \"Enum:\" + the enum's assembly-qualified\nname into ValueType, limited to 256. An enum nested in a generic type\ncarries the qualified name of every type argument, passes 256, and fails\nthe save on a provider that enforces the length.\n\nValueType is now 1024 (AuditSchemaConstants.ValueTypeMaxLength, internal).\nCurrentSchemaVersion moves to 3 and AuditSchemaUpgrades gains the 2 -> 3\nstep: one AlterColumnOperation with OldColumn describing version 2, so each\nprovider emits its own ALTER (SQLite rebuilds the detail table). StepFrom\nnow dispatches to one method per version to stay under MA0051.\n\nApproved test changes: ModelBuilderConfigurationTests pins 1024, and the two\nSQLite migration-script snapshots record version 3. New tests cover the\nstep's operation and a real SQLite 2 -> 3 upgrade that keeps detail rows.\n\nRefs #608\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-21T09:57:08-05:00",
          "tree_id": "5dce6a2cd4ce44a449fa6eeaafa69d01c19259c4",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/fc75b33f151018e4a0462e996638427d2ed96fe2"
        },
        "date": 1797865582693,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 8133770.333333333,
            "unit": "ns",
            "range": "± 762889.6515232942"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 47400450.666666664,
            "unit": "ns",
            "range": "± 8419135.279222345"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "463b57ac689d7be98c8d85af6550d8a4c552b7fe",
          "message": "ci(license-audit): fail when THIRD-PARTY-NOTICES.md is out of date (#724)\n\nThe job already regenerates the notices over the committed file, then only\nuploaded the result, so a dependency bump could ship packages whose notices\nlist other versions. Compare after the upload and fail with the diff; the\nartifact holds the corrected file.\n\nCloses #606\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-21T12:17:32-05:00",
          "tree_id": "2e592c24b0435d0e7be5bfa4afe9308bd32c00b8",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/463b57ac689d7be98c8d85af6550d8a4c552b7fe"
        },
        "date": 1797874015068,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 15645613,
            "unit": "ns",
            "range": "± 4791106.225590391"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 60530966.666666664,
            "unit": "ns",
            "range": "± 1342473.248854268"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4747447b8e23594606c1634d7362556504eacdde",
          "message": "fix(devskim): clear the findings in the CLI tests and AdventureWorks example (#731)\n\n- The CLI tests no longer turn off encryption or trust any certificate in\n  their connection strings (DS114352). Neither test depended on it.\n- The AdventureWorks example lets sqlcmd use its default server, the one in\n  its own container, instead of naming localhost (DS162092).\n\nRefs #629\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-21T17:55:09-05:00",
          "tree_id": "b8a162d4186cab1c3e5ba12d1d2851f8b7cc2f65",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/4747447b8e23594606c1634d7362556504eacdde"
        },
        "date": 1797894269271,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 11412146.333333334,
            "unit": "ns",
            "range": "± 529166.0721449679"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 58503051.166666664,
            "unit": "ns",
            "range": "± 5481332.212231469"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2915e2f485aee18abab566155535e7ef30894cee",
          "message": "test(npgsql): prove a bulk save uses COPY and rolls back with the data (#736)\n\nThe COPY integration tests counted rows after a successful save, which the EF\ninsert fallback would pass as well, and never rolled back. New tests wrap the\nreal writer in a counting decorator:\n\n- a save at the threshold writes through COPY once; one below it does not;\n- after the caller's transaction rolls back, no customer, header or detail\n  row is left (async and sync), with the COPY write counted inside it.\n\nCloses #612\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-23T20:09:56-05:00",
          "tree_id": "2790c707501030a031883618f46b0918924d0bf9",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/2915e2f485aee18abab566155535e7ef30894cee"
        },
        "date": 1798075162113,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 16839655,
            "unit": "ns",
            "range": "± 1158456.7230574477"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 79835246,
            "unit": "ns",
            "range": "± 1839752.4359350635"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4e20d7bb9082c54b2f58803592514fbc281125d7",
          "message": "build(deps): Bump the github-actions group with 4 updates (#739)\n\nBumps the github-actions group with 4 updates: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [github/codeql-action/init](https://github.com/github/codeql-action), [github/codeql-action/analyze](https://github.com/github/codeql-action) and [marocchino/sticky-pull-request-comment](https://github.com/marocchino/sticky-pull-request-comment).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.39.6 to 4.39.7\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/819595899d1cfe1cc8699600736abce75d59edb3...536ab0cf61cdc964bbc218ac93b5274e7c297b2c)\n\nUpdates `github/codeql-action/init` from 4.39.6 to 4.39.7\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/819595899d1cfe1cc8699600736abce75d59edb3...536ab0cf61cdc964bbc218ac93b5274e7c297b2c)\n\nUpdates `github/codeql-action/analyze` from 4.39.6 to 4.39.7\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/819595899d1cfe1cc8699600736abce75d59edb3...536ab0cf61cdc964bbc218ac93b5274e7c297b2c)\n\nUpdates `marocchino/sticky-pull-request-comment` from 4.0.0 to 4.0.2\n- [Release notes](https://github.com/marocchino/sticky-pull-request-comment/releases)\n- [Commits](https://github.com/marocchino/sticky-pull-request-comment/compare/ce9fea08e4be7d9049893dc16adce10d344b6b2c...c3e6139e1aa911ef0265c0fbefdcf036f68acdfe)\n\n---\nupdated-dependencies:\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.7\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.7\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.7\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: marocchino/sticky-pull-request-comment\n  dependency-version: 4.0.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-12-23T21:08:29-05:00",
          "tree_id": "19f3a8064b1771542bb20cef9250276f29a4434b",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/4e20d7bb9082c54b2f58803592514fbc281125d7"
        },
        "date": 1798079760991,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 10765818.666666666,
            "unit": "ns",
            "range": "± 1235010.0111773724"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 51940262.5,
            "unit": "ns",
            "range": "± 1716531.7998653564"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b721f066e4e366a4d67a0d9da75a13c2d8390329",
          "message": "Bump the dotnet-dependencies group with 3 updates (#740)\n\nBumps Meziantou.Analyzer from 3.0.354 to 3.0.357\nBumps Microsoft.CodeAnalysis.CSharp from 5.12.0 to 5.13.0\nBumps Roslynator.Analyzers from 5.0.1 to 5.1.0\n\n---\nupdated-dependencies:\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.357\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: Microsoft.CodeAnalysis.CSharp\n  dependency-version: 5.13.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Roslynator.Analyzers\n  dependency-version: 5.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-12-24T13:34:21-05:00",
          "tree_id": "41a7b865e30c6db0f34bfb1536417eadb8e130d4",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b721f066e4e366a4d67a0d9da75a13c2d8390329"
        },
        "date": 1798137748822,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 7005798.666666667,
            "unit": "ns",
            "range": "± 260646.44969830938"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 32183828.166666668,
            "unit": "ns",
            "range": "± 1664176.3911005147"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a8596886765ffea10cf9f24be9ef72239fffeebd",
          "message": "ci(benchmarks): steady the per-PR benchmark timings (#758)\n\nThe \"Benchmark delta vs base\" check compared runs in which .NET was still\nswapping quick code for optimised code, so it often failed on PRs that\nchanged nothing it measures. Turn tiered compilation off for both runs.\n\nNoise measured on one commit compared with itself (18 benchmarks, 2 runners,\n3 passes each, 216 ordered pairs per setting):\n\n| Setting                        | Pairs over threshold | Largest difference |\n|--------------------------------|----------------------|--------------------|\n| default                        | 12                   | 191%               |\n| DOTNET_TieredPGO=0             | 4                    | 36%                |\n| DOTNET_TieredCompilation=0     | 0                    | 7%                 |\n\nThe benchmarks also finish faster this way, so the 500us floor would hide\nreal slowdowns in the small ones. Lower it to 100us.\n\nCo-authored-by: Claude Opus 5.6 <noreply@anthropic.com>",
          "timestamp": "2026-12-26T16:16:31-05:00",
          "tree_id": "a7acbc4d765a567dca956403d6bdf8b2ea06d09e",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/a8596886765ffea10cf9f24be9ef72239fffeebd"
        },
        "date": 1798320282486,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 6517194.833333333,
            "unit": "ns",
            "range": "± 379514.37754231837"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 34777662.833333336,
            "unit": "ns",
            "range": "± 1344697.2988529177"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7fe0e0068a3b3d92a7ece1087938d0064a62e4de",
          "message": "feat: IAuditRowsWrittenHook, called after the audit rows are written and before commit (#752)\n\n* feat: IAuditRowsWrittenHook, called after the audit rows are written and before commit\n\nA hook for work that must commit with the data and its history, such as an\noutbox entry carrying copies of the audit rows (n-tier-architecture#131).\n\n- IAuditRowsWrittenHook: OnAuditRowsWritten (SaveChanges) and\n  OnAuditRowsWrittenAsync (SaveChangesAsync), given AuditRowsWrittenEventData:\n  the DbContext, the save's audit TransactionId and the headers with their\n  details.\n- Both paths: AuditSaveChangesInterceptor and AuditingDbContext each gain a\n  constructor that takes the hooks; UseAuditing resolves every registered\n  hook from DI, in registration order.\n- Runs inside AuditTrail's own transaction, or the caller's when one is\n  open. Entities a hook adds are saved in that transaction as part of the\n  audit pass, so they are not audited.\n- A throwing hook rolls back the data, the audit rows and its own writes.\n  Changing, adding or removing an audit row fails the save\n  (InvalidOperationException) and rolls it back.\n- Not called when a save produced no audit rows.\n- AuditingDbContext under a retrying strategy: the audit rows are accepted\n  before the hooks run, so their own save cannot insert them twice. A failed\n  attempt detaches its audit rows by TransactionId and undoes what the hooks\n  left pending, even when a hook threw part-way, and the retry runs the\n  hooks again. ChangeTrackerSnapshot.DetachAuditRows replaces\n  DetachAddedAuditEntities.\n\nTests (AuditRowsWrittenHookTests, 39): both paths, sync and async: the hook\nsees the transaction id and rows inside the open transaction; its entities\nare saved without audit rows; a throwing hook and a changed audit row roll\neverything back; no audit rows means no call; a hook saving its own\nentities is not audited or called again; a caller's rollback takes the\nhook's writes; registration order; a retried save discards the failed\nattempt's adds, edits and deletes; a commit that fails for good leaves\nnothing tracked; UseAuditing passes DI hooks; null hooks and null event\ndata arguments are rejected. Removing the undo fails 6 of them.\n\nDocExampleCompilationTests' exact list gains IAuditRowsWrittenHook.cs.\n\nLocally: unit net6.0 435, net8.0 520, net10.0 523, net11.0 521; doc\nexamples 28; Npgsql unit 41; provider integration net10.0 34 and net8.0 9; solution build 0 warnings; test assembly 100%\nline coverage, src uncovered lines unchanged.\n\nCloses #687\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* refactor: clear the InspectCode findings on the post-write hook\n\nCollect the save's header ids with LINQ, compare the full entity type name\ninstead of splitting it, pass the null hook without an array, and make the\ntest exception public.\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-26T17:30:56-05:00",
          "tree_id": "fa1e2549220fa389e2ddd1d25fad33aa1350b311",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/7fe0e0068a3b3d92a7ece1087938d0064a62e4de"
        },
        "date": 1798324940677,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_without_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 15547982.166666666,
            "unit": "ns",
            "range": "± 511150.93193139473"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.ProviderSaveChangesBenchmarks.Insert_with_audit(Provider: MySQL, BatchSize: 50, UseBulkInsert: False)",
            "value": 68021608.83333333,
            "unit": "ns",
            "range": "± 1115220.2319462884"
          }
        ]
      }
    ]
  }
}