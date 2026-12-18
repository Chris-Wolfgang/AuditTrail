window.BENCHMARK_DATA = {
  "lastUpdate": 1797631213808,
  "repoUrl": "https://github.com/Chris-Wolfgang/AuditTrail",
  "entries": {
    "Audit Interceptor Benchmarks": [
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
          "id": "79bee9990585e287a53cca1155161a11935cc62d",
          "message": "Merge pull request #140 from Chris-Wolfgang/initial-dev\n\nRelease v0.1.0 — initial-dev → main",
          "timestamp": "2026-06-29T12:31:18-04:00",
          "tree_id": "d8434a3bf0fea98f6278920de91cf1395f6a3dcb",
          "url": "https://github.com/Chris-Wolfgang/EF-Audit/commit/79bee9990585e287a53cca1155161a11935cc62d"
        },
        "date": 1782750783969,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 556003.9736842106,
            "unit": "ns",
            "range": "± 12339.43211537"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1676643.6172839506,
            "unit": "ns",
            "range": "± 165983.60342715844"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 915243.9285714285,
            "unit": "ns",
            "range": "± 80086.05684819337"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2597533.1,
            "unit": "ns",
            "range": "± 42945.27835812853"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 771607.9367816092,
            "unit": "ns",
            "range": "± 42134.15834933699"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1630335,
            "unit": "ns",
            "range": "± 24504.857250851623"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1347041.2307692308,
            "unit": "ns",
            "range": "± 12414.76914910789"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 9381608.782828283,
            "unit": "ns",
            "range": "± 760818.1798455332"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2678452.1153846155,
            "unit": "ns",
            "range": "± 35407.60104492269"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 18356478.73,
            "unit": "ns",
            "range": "± 4597397.050309221"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2130068,
            "unit": "ns",
            "range": "± 21918.631399532485"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 13220713.088607594,
            "unit": "ns",
            "range": "± 667661.0869320504"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6868407.153061224,
            "unit": "ns",
            "range": "± 724891.3287870584"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 24169084.14,
            "unit": "ns",
            "range": "± 14464137.882429594"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 12934152.121212121,
            "unit": "ns",
            "range": "± 1326624.41079268"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 18503679.5125,
            "unit": "ns",
            "range": "± 3491320.452630008"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 9148299.742424242,
            "unit": "ns",
            "range": "± 1535684.734449226"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21201899.752873562,
            "unit": "ns",
            "range": "± 11164461.948134204"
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
          "id": "9d2fa03ebee16d9878f7691abb5d5627cbbb5a34",
          "message": "Merge pull request #153 from Chris-Wolfgang/dependabot/github_actions/github-actions-72aec035ae\n\nBump the github-actions group with 8 updates",
          "timestamp": "2026-06-29T13:29:38-04:00",
          "tree_id": "2b1242d7833ed28522227288e0f94a4b89196d96",
          "url": "https://github.com/Chris-Wolfgang/EF-Audit/commit/9d2fa03ebee16d9878f7691abb5d5627cbbb5a34"
        },
        "date": 1782754287589,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 620840.1894736842,
            "unit": "ns",
            "range": "± 50160.159529102304"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1513572.4666666666,
            "unit": "ns",
            "range": "± 17694.224501097473"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 830047.5333333333,
            "unit": "ns",
            "range": "± 11821.274942520653"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2937814.1666666665,
            "unit": "ns",
            "range": "± 25559.524774474383"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 708737.9333333333,
            "unit": "ns",
            "range": "± 12319.46246199001"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1816481.6666666667,
            "unit": "ns",
            "range": "± 15039.3332283177"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1655569.8666666667,
            "unit": "ns",
            "range": "± 27816.43828454849"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10886038.335051546,
            "unit": "ns",
            "range": "± 726153.4666902188"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3455502.0714285714,
            "unit": "ns",
            "range": "± 26475.828411428953"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 20745164.07,
            "unit": "ns",
            "range": "± 6524799.646514701"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2632454.1,
            "unit": "ns",
            "range": "± 38752.20405860807"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16312479.540816326,
            "unit": "ns",
            "range": "± 3701654.1463870546"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6808001.923076923,
            "unit": "ns",
            "range": "± 26340.49618446072"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 25873701.555555556,
            "unit": "ns",
            "range": "± 15303201.873512555"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 17896555.2,
            "unit": "ns",
            "range": "± 299225.13166372146"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 23525245.49382716,
            "unit": "ns",
            "range": "± 6456502.106865335"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 14053217.85,
            "unit": "ns",
            "range": "± 323054.9354847896"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21634352.234939758,
            "unit": "ns",
            "range": "± 5446128.945774243"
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
          "id": "160a6175104e5e178be78e58c219f7aff4090cb5",
          "message": "Merge pull request #156 from Chris-Wolfgang/release-prep/v0.1.0-readiness\n\nrelease prep: trusted publishing + exclude Cli from NuGet (v0.1.0 readiness)",
          "timestamp": "2026-06-29T14:38:15-04:00",
          "tree_id": "ab4775ddc8082e48cf095ebc5178457456dbf665",
          "url": "https://github.com/Chris-Wolfgang/EF-Audit/commit/160a6175104e5e178be78e58c219f7aff4090cb5"
        },
        "date": 1782758423816,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 772722.5306122449,
            "unit": "ns",
            "range": "± 228039.79841089706"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1982694.3789473684,
            "unit": "ns",
            "range": "± 191472.96051257636"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 1001249.2608695652,
            "unit": "ns",
            "range": "± 86396.44745601008"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3151777.785714286,
            "unit": "ns",
            "range": "± 40481.36673245448"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 845712.5824175824,
            "unit": "ns",
            "range": "± 68896.59255226325"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2223065.066666667,
            "unit": "ns",
            "range": "± 162469.12979752195"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1714236.6923076923,
            "unit": "ns",
            "range": "± 22270.20621587137"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11008205.403225806,
            "unit": "ns",
            "range": "± 727437.3978567574"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 4212558.543956044,
            "unit": "ns",
            "range": "± 292583.46749063337"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 20164772.76,
            "unit": "ns",
            "range": "± 6367152.867082722"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 3385578.536082474,
            "unit": "ns",
            "range": "± 295563.20373896125"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15701979.86,
            "unit": "ns",
            "range": "± 2292030.434976011"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 7043426.785714285,
            "unit": "ns",
            "range": "± 73102.23850111313"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 21038894.489130434,
            "unit": "ns",
            "range": "± 11079515.311085826"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 16663554.707070706,
            "unit": "ns",
            "range": "± 2448016.181724326"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 23557198.61728395,
            "unit": "ns",
            "range": "± 5043578.917716474"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11115877.69,
            "unit": "ns",
            "range": "± 2902114.4926090403"
          },
          {
            "name": "Wolfgang.Audit.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23658123.03448276,
            "unit": "ns",
            "range": "± 7631549.76965058"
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
          "id": "441668c7b681d4caad9fa8c0a9f88fcefb66d058",
          "message": "Merge pull request #157 from Chris-Wolfgang/rename/audittrail\n\nrename: Wolfgang.Audit.* → Wolfgang.AuditTrail.* (pre-v0.1.0)",
          "timestamp": "2026-06-29T17:13:35-04:00",
          "tree_id": "7cefdf6862f441389874812848b90994f73718eb",
          "url": "https://github.com/Chris-Wolfgang/EF-Audit/commit/441668c7b681d4caad9fa8c0a9f88fcefb66d058"
        },
        "date": 1782767721317,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 557097.3684210526,
            "unit": "ns",
            "range": "± 12146.951127342963"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1521961.5,
            "unit": "ns",
            "range": "± 25837.454807373673"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 852259,
            "unit": "ns",
            "range": "± 14228.996276563626"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3048954.8571428573,
            "unit": "ns",
            "range": "± 32084.849129617698"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 716070.0476190476,
            "unit": "ns",
            "range": "± 16921.566143463762"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2164016.7802197803,
            "unit": "ns",
            "range": "± 155319.54056001254"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1679141.0666666667,
            "unit": "ns",
            "range": "± 12443.847484179636"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 12031099.042553192,
            "unit": "ns",
            "range": "± 1234169.0673702739"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3426245.1153846155,
            "unit": "ns",
            "range": "± 18878.145462140703"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 23749614.016666666,
            "unit": "ns",
            "range": "± 1057806.0327043957"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2686604,
            "unit": "ns",
            "range": "± 24726.746394799444"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17659057.66,
            "unit": "ns",
            "range": "± 3290318.697734289"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8537646.622448979,
            "unit": "ns",
            "range": "± 741737.4098618926"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 25559102.237373736,
            "unit": "ns",
            "range": "± 14609936.794062324"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 18389528.14285714,
            "unit": "ns",
            "range": "± 306820.8154516266"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22047663.512658227,
            "unit": "ns",
            "range": "± 2975779.7964042393"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11651840.82,
            "unit": "ns",
            "range": "± 2946040.278120135"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22256770.404761903,
            "unit": "ns",
            "range": "± 6430516.6188523825"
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
          "id": "16149e16143eb86cd9c45f86b0ca8ef36e1041bb",
          "message": "Merge pull request #160 from Chris-Wolfgang/ci/release-concurrency-group\n\nci(release): add concurrency group so duplicate releases don't race",
          "timestamp": "2026-06-29T21:24:10-04:00",
          "tree_id": "a3c1ed57668b91f0b811ed1d6ceaf8ed1d3034a6",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/16149e16143eb86cd9c45f86b0ca8ef36e1041bb"
        },
        "date": 1782782751856,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 545362.195652174,
            "unit": "ns",
            "range": "± 13567.737489536721"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1677677.293478261,
            "unit": "ns",
            "range": "± 162481.31963185346"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 804931.6153846154,
            "unit": "ns",
            "range": "± 11212.212779959043"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2597776.7333333334,
            "unit": "ns",
            "range": "± 43788.35837862888"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 748948.3092783506,
            "unit": "ns",
            "range": "± 68695.29654998842"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1569334.2142857143,
            "unit": "ns",
            "range": "± 15746.228877849655"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1281075.9285714286,
            "unit": "ns",
            "range": "± 15223.958761738711"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 9404299.274193548,
            "unit": "ns",
            "range": "± 940238.6908273222"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2427546.0714285714,
            "unit": "ns",
            "range": "± 36699.138366461135"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 20294856.28,
            "unit": "ns",
            "range": "± 4049033.290176611"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1890415.4666666666,
            "unit": "ns",
            "range": "± 18291.62159439072"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15159218.35,
            "unit": "ns",
            "range": "± 2592073.3349846127"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 4769999.653846154,
            "unit": "ns",
            "range": "± 34211.15948255811"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26724640.29,
            "unit": "ns",
            "range": "± 15617524.321380239"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 13340588.336734693,
            "unit": "ns",
            "range": "± 1581279.3335644072"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 23297140.467032965,
            "unit": "ns",
            "range": "± 11999938.311296584"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 9587709.823529411,
            "unit": "ns",
            "range": "± 190554.78022022804"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 20803183.023255814,
            "unit": "ns",
            "range": "± 9973806.177505178"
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
          "id": "bf012bca770d7e5e4e49b9d1f08e4fe3a1e537d6",
          "message": "Merge pull request #159 from Chris-Wolfgang/fix/slnx-complete-projects\n\nfix(slnx): add the 4 projects missing from AuditTrail.slnx (unblocks v0.1.0 release)",
          "timestamp": "2026-06-29T21:44:23-04:00",
          "tree_id": "faa944780ff0851a3924324274d50ee7dffc8237",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/bf012bca770d7e5e4e49b9d1f08e4fe3a1e537d6"
        },
        "date": 1782783966375,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 560513.1666666666,
            "unit": "ns",
            "range": "± 14067.377786819456"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1531410.2333333334,
            "unit": "ns",
            "range": "± 28277.278954430298"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 835339.2222222222,
            "unit": "ns",
            "range": "± 15343.352167692366"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2930126.4,
            "unit": "ns",
            "range": "± 25209.47353618137"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 716843,
            "unit": "ns",
            "range": "± 13579.687050885967"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1830203.3333333333,
            "unit": "ns",
            "range": "± 26013.516949755907"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1651023.3333333333,
            "unit": "ns",
            "range": "± 30724.709622402494"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10950889.808080807,
            "unit": "ns",
            "range": "± 904366.0179935463"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3429223.1,
            "unit": "ns",
            "range": "± 25396.10166316307"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 23135433.804347824,
            "unit": "ns",
            "range": "± 882486.5315026025"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2621471.433333333,
            "unit": "ns",
            "range": "± 21488.84211620622"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17157757.21,
            "unit": "ns",
            "range": "± 2306466.7316353233"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 7925536.489795919,
            "unit": "ns",
            "range": "± 702079.8869151932"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 49267054.71428572,
            "unit": "ns",
            "range": "± 1131407.0173404063"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 15886578.616161617,
            "unit": "ns",
            "range": "± 1973858.6686270623"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21506479.82278481,
            "unit": "ns",
            "range": "± 3884133.974411238"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 12969924.529411765,
            "unit": "ns",
            "range": "± 258775.74474318436"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22766824.534883723,
            "unit": "ns",
            "range": "± 7848289.434830349"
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
          "id": "6a4da9aabbd8a6be6bc95a21ba96882ed609cb23",
          "message": "Merge pull request #161 from Chris-Wolfgang/chore/sync-docfx-canonical\n\nci(docfx): sync docfx.yaml to canonical",
          "timestamp": "2026-06-29T21:57:28-04:00",
          "tree_id": "b0e05f64043a88a7c8ad12ce0701c53a897c7a19",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/6a4da9aabbd8a6be6bc95a21ba96882ed609cb23"
        },
        "date": 1782784751893,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 625654.6086956522,
            "unit": "ns",
            "range": "± 53923.43944156229"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1523926.9666666666,
            "unit": "ns",
            "range": "± 21490.872131697037"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 839581,
            "unit": "ns",
            "range": "± 6379.856281035386"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2955903.9285714286,
            "unit": "ns",
            "range": "± 16385.453443007522"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 720481.8260869565,
            "unit": "ns",
            "range": "± 17675.228191023252"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1831873.357142857,
            "unit": "ns",
            "range": "± 17370.439202662856"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1670436.6,
            "unit": "ns",
            "range": "± 14614.873245137249"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10899237.478723405,
            "unit": "ns",
            "range": "± 635589.2048393666"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3454404.1,
            "unit": "ns",
            "range": "± 18394.88280085369"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 17091748.877777778,
            "unit": "ns",
            "range": "± 3571435.5647589243"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2630264.6,
            "unit": "ns",
            "range": "± 22286.86108706845"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15355156.47979798,
            "unit": "ns",
            "range": "± 1662259.6556125772"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6724144.857142857,
            "unit": "ns",
            "range": "± 43764.3730462561"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26556289.33,
            "unit": "ns",
            "range": "± 14936621.402457219"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 17157198.01020408,
            "unit": "ns",
            "range": "± 2356425.4916820503"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21716369.456790123,
            "unit": "ns",
            "range": "± 3641592.2699112264"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13525235.333333334,
            "unit": "ns",
            "range": "± 229588.6430490307"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23629384.022727273,
            "unit": "ns",
            "range": "± 8270095.949686891"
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
          "id": "83b56a7606f62fbf37c7fd8a14ba99839a415e11",
          "message": "Merge pull request #162 from Chris-Wolfgang/fix/release-smoke-test-nuget-sources\n\nfix(release): smoke test resolves transitive deps from nuget.org (protected)",
          "timestamp": "2026-06-30T08:08:04-04:00",
          "tree_id": "fe85e26f9ee318deb8ba870d04bef64f22110c76",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/83b56a7606f62fbf37c7fd8a14ba99839a415e11"
        },
        "date": 1782821370526,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 419758.10714285716,
            "unit": "ns",
            "range": "± 11850.392809052193"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1031710.9333333333,
            "unit": "ns",
            "range": "± 18918.83670716519"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 616074.2173913043,
            "unit": "ns",
            "range": "± 15476.060530428991"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2005768.8666666667,
            "unit": "ns",
            "range": "± 36329.70185844923"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 587195.2065217391,
            "unit": "ns",
            "range": "± 53498.94665709239"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1211360,
            "unit": "ns",
            "range": "± 19246.448121295376"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 986496.9666666667,
            "unit": "ns",
            "range": "± 13590.959284269327"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7065567.201030928,
            "unit": "ns",
            "range": "± 1058124.7074002856"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1870862.4333333333,
            "unit": "ns",
            "range": "± 20772.417169570486"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 14056704.848484848,
            "unit": "ns",
            "range": "± 2407218.715357611"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1474164.8,
            "unit": "ns",
            "range": "± 21078.164209843864"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 11087470.576086957,
            "unit": "ns",
            "range": "± 1074485.2526162707"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3771057.8571428573,
            "unit": "ns",
            "range": "± 60954.70588365297"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 21125531.19,
            "unit": "ns",
            "range": "± 9266880.811822644"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 7850975.285714285,
            "unit": "ns",
            "range": "± 58467.77244467978"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 17595418.57142857,
            "unit": "ns",
            "range": "± 6567833.3624841245"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7131079.03,
            "unit": "ns",
            "range": "± 1076302.5064415454"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 24673616.939393938,
            "unit": "ns",
            "range": "± 15774061.51914351"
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
          "id": "7ce93ba2e55b79f667df9d7a7bfc7748f1946e75",
          "message": "Merge pull request #163 from Chris-Wolfgang/protected/release-verify-shell-bash\n\nRun NUGET_USER guard under bash on the Windows publish runner",
          "timestamp": "2026-06-30T09:58:24-04:00",
          "tree_id": "2f038a26bb0d4d25e0b9718abb54acbdf69c85fa",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/7ce93ba2e55b79f667df9d7a7bfc7748f1946e75"
        },
        "date": 1782828005323,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 621066.9086021505,
            "unit": "ns",
            "range": "± 77523.31489696399"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1676649.5208333333,
            "unit": "ns",
            "range": "± 189493.71698685506"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 803102.2142857143,
            "unit": "ns",
            "range": "± 18779.722586190823"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3422749.8541666665,
            "unit": "ns",
            "range": "± 386409.2884071304"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 744406.9120879121,
            "unit": "ns",
            "range": "± 53082.32917786996"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1873220.9325842697,
            "unit": "ns",
            "range": "± 158140.31859998417"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1320715.5,
            "unit": "ns",
            "range": "± 12748.620978644822"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 9301693.336734693,
            "unit": "ns",
            "range": "± 993005.5531833459"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2395055.8571428573,
            "unit": "ns",
            "range": "± 25086.758832276264"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 20014450.454545453,
            "unit": "ns",
            "range": "± 911380.6343756528"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1958471.1,
            "unit": "ns",
            "range": "± 32056.716621370586"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15413354.92,
            "unit": "ns",
            "range": "± 2724894.667929572"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 4904224.3,
            "unit": "ns",
            "range": "± 57764.396067375026"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 27150931.63,
            "unit": "ns",
            "range": "± 15726176.166146236"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 13096688.346153846,
            "unit": "ns",
            "range": "± 147323.91709757908"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20360295,
            "unit": "ns",
            "range": "± 7887814.161183795"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 9031082.15,
            "unit": "ns",
            "range": "± 1406117.384735543"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 25082322.791666668,
            "unit": "ns",
            "range": "± 17043080.77758554"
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
          "id": "6fb2adeb1a8850a10a790cbd04f5b430cc67711f",
          "message": "Merge pull request #169 from Chris-Wolfgang/dependabot/github_actions/github-actions-3e14a33e79\n\nBump the github-actions group with 2 updates",
          "timestamp": "2026-06-30T16:58:04-04:00",
          "tree_id": "fab46348b5647831500c7d645ebbdeb35dc057c7",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/6fb2adeb1a8850a10a790cbd04f5b430cc67711f"
        },
        "date": 1782853192392,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 629493.3617021276,
            "unit": "ns",
            "range": "± 46971.23405148492"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1533087.357142857,
            "unit": "ns",
            "range": "± 21253.612433608127"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 852641.4666666667,
            "unit": "ns",
            "range": "± 14435.339354052841"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3025996.3,
            "unit": "ns",
            "range": "± 39773.9123371086"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 786012.7926829269,
            "unit": "ns",
            "range": "± 40971.76896223498"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1840676.9285714286,
            "unit": "ns",
            "range": "± 26674.699437321287"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1717033.1666666667,
            "unit": "ns",
            "range": "± 18241.46890433659"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11080708.516129032,
            "unit": "ns",
            "range": "± 676109.6353753777"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3513020.4285714286,
            "unit": "ns",
            "range": "± 35536.59614389799"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 18841756.11,
            "unit": "ns",
            "range": "± 4977493.330383206"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2665903.8333333335,
            "unit": "ns",
            "range": "± 23244.503994544193"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17129370.42,
            "unit": "ns",
            "range": "± 3709864.7187686474"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 7898497.808510638,
            "unit": "ns",
            "range": "± 449710.7341664918"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 27864759.79,
            "unit": "ns",
            "range": "± 17902313.441402566"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 16464259.232323233,
            "unit": "ns",
            "range": "± 2185124.2725184774"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21843480.820987653,
            "unit": "ns",
            "range": "± 3423131.6812789124"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 14511431,
            "unit": "ns",
            "range": "± 209244.54114128897"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23467610.347058825,
            "unit": "ns",
            "range": "± 8757795.158528311"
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
          "id": "5e85723e3b61dff35b251ce39d151a6ef31aa8a4",
          "message": "Merge pull request #172 from Chris-Wolfgang/docs/adr-migrations-threatmodel\n\nDocs/adr migrations threatmodel",
          "timestamp": "2026-06-30T17:20:41-04:00",
          "tree_id": "73fd0e5bc6d0c7754c4ea33f6e6449a81898e6cc",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/5e85723e3b61dff35b251ce39d151a6ef31aa8a4"
        },
        "date": 1782854544887,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 621349.7263157895,
            "unit": "ns",
            "range": "± 63682.41101689149"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1534715.888888889,
            "unit": "ns",
            "range": "± 32278.30117830733"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 855211.0666666667,
            "unit": "ns",
            "range": "± 14379.79709506494"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2935106.4166666665,
            "unit": "ns",
            "range": "± 30743.721080921798"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 726715.9545454546,
            "unit": "ns",
            "range": "± 17033.401934846308"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1834662.5714285714,
            "unit": "ns",
            "range": "± 19719.578372440246"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1633394.5714285714,
            "unit": "ns",
            "range": "± 16182.74235918425"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11486997.572164949,
            "unit": "ns",
            "range": "± 1211697.8813702408"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3385076.4,
            "unit": "ns",
            "range": "± 26799.263496809544"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 20286226.05,
            "unit": "ns",
            "range": "± 6457974.097454741"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2630038.7333333334,
            "unit": "ns",
            "range": "± 36834.59340943097"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15767325.242424242,
            "unit": "ns",
            "range": "± 2035491.4471728285"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6718633,
            "unit": "ns",
            "range": "± 40290.83391990713"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 46734365.89473684,
            "unit": "ns",
            "range": "± 1031916.0743344229"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 14973094.151515152,
            "unit": "ns",
            "range": "± 3134560.061323368"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 23281521.438271604,
            "unit": "ns",
            "range": "± 5982510.673746058"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13190759.14,
            "unit": "ns",
            "range": "± 339734.2540596841"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 20878109.951219514,
            "unit": "ns",
            "range": "± 4991492.173185384"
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
          "id": "1d389b2378e19d1701c3e4578f18f9a600771c57",
          "message": "Merge pull request #187 from Chris-Wolfgang/release/v0.1.1\n\nRelease v0.1.1",
          "timestamp": "2026-07-04T10:18:39-04:00",
          "tree_id": "853a9e3cbc61351874cb4870bc294651977616ea",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/1d389b2378e19d1701c3e4578f18f9a600771c57"
        },
        "date": 1783174822439,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 596248.1463414634,
            "unit": "ns",
            "range": "± 44308.03172268898"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1496285.2,
            "unit": "ns",
            "range": "± 19884.001771704377"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 864130.625,
            "unit": "ns",
            "range": "± 16917.83328867303"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2926027.3076923075,
            "unit": "ns",
            "range": "± 21502.13400798711"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 722025.2380952381,
            "unit": "ns",
            "range": "± 17177.14779846981"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1797573.7142857143,
            "unit": "ns",
            "range": "± 18796.568623753446"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1639964.1,
            "unit": "ns",
            "range": "± 19728.32842024744"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11241441.25,
            "unit": "ns",
            "range": "± 815911.6335628917"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3424204.846153846,
            "unit": "ns",
            "range": "± 24174.438014309504"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 19413630.36,
            "unit": "ns",
            "range": "± 5371276.740132078"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2617048.3076923075,
            "unit": "ns",
            "range": "± 27697.43950375382"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15878583.717171717,
            "unit": "ns",
            "range": "± 2831687.049202547"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6748725.384615385,
            "unit": "ns",
            "range": "± 20750.750221531995"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 25160097.64,
            "unit": "ns",
            "range": "± 15941410.606296692"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 18310506,
            "unit": "ns",
            "range": "± 157649.33334997745"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22072155.573170733,
            "unit": "ns",
            "range": "± 3687526.636314411"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 10986813.53,
            "unit": "ns",
            "range": "± 2806548.9249750585"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22874467.795454547,
            "unit": "ns",
            "range": "± 7778116.924809958"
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
          "id": "42e884e1febeb4cbefb274ed982f192e621954a4",
          "message": "Merge pull request #191 from Chris-Wolfgang/dependabot/github_actions/github-actions-d1f5a551b2\n\nBump the github-actions group with 4 updates",
          "timestamp": "2026-07-04T10:36:09-04:00",
          "tree_id": "12bf52083d782fa4f26782e807ffde0eed21aebd",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/42e884e1febeb4cbefb274ed982f192e621954a4"
        },
        "date": 1783175879774,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 650070.3505747126,
            "unit": "ns",
            "range": "± 62567.69106828974"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1581198.3666666667,
            "unit": "ns",
            "range": "± 27865.909212991184"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 1077191.8404255318,
            "unit": "ns",
            "range": "± 220303.0844602989"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3803666.4285714286,
            "unit": "ns",
            "range": "± 426147.58130437875"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 862369.3707865168,
            "unit": "ns",
            "range": "± 57420.39877426004"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2001556.8529411764,
            "unit": "ns",
            "range": "± 39147.9580740509"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1698554,
            "unit": "ns",
            "range": "± 27450.351475961947"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11897932.616161617,
            "unit": "ns",
            "range": "± 1375150.3496426863"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3527539.714285714,
            "unit": "ns",
            "range": "± 35582.530746634155"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 19010903.63,
            "unit": "ns",
            "range": "± 5260368.751324146"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2778056.4,
            "unit": "ns",
            "range": "± 47835.521781561925"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 18098477.096153848,
            "unit": "ns",
            "range": "± 741393.0341372421"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 9008065.801075269,
            "unit": "ns",
            "range": "± 508578.7776505184"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26321452.53030303,
            "unit": "ns",
            "range": "± 15007289.582721328"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 18866227.307692308,
            "unit": "ns",
            "range": "± 221267.84832956965"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 23352627.3,
            "unit": "ns",
            "range": "± 5289149.785250019"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 10870495.378787879,
            "unit": "ns",
            "range": "± 2670859.0959381196"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22588766.404761903,
            "unit": "ns",
            "range": "± 6933605.686315082"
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
          "id": "d648af140cf90a486f8488a35f4db4ebec28a7d0",
          "message": "Merge pull request #193 from Chris-Wolfgang/tests/interceptor-sync-to-main\n\nInterceptor sync-path tests (mutation hardening batch 3)",
          "timestamp": "2026-07-04T19:22:55-04:00",
          "tree_id": "a30c2bc22a850fb2381fb9774cea4f9079ec1de1",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/d648af140cf90a486f8488a35f4db4ebec28a7d0"
        },
        "date": 1783207489640,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 745705.3372093023,
            "unit": "ns",
            "range": "± 122227.5793841492"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 2090653.5989010988,
            "unit": "ns",
            "range": "± 289221.3267975105"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 1145638.971264368,
            "unit": "ns",
            "range": "± 120255.3052497776"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 4253746.2105263155,
            "unit": "ns",
            "range": "± 383750.3656531322"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 908826.4623655914,
            "unit": "ns",
            "range": "± 147400.00948030758"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2592385.331578947,
            "unit": "ns",
            "range": "± 295586.08767151076"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 2313609.9139784947,
            "unit": "ns",
            "range": "± 256265.3393481255"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11003667.639175259,
            "unit": "ns",
            "range": "± 774274.5918693319"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 4376767.382716049,
            "unit": "ns",
            "range": "± 374152.0807696239"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 26407182.976190478,
            "unit": "ns",
            "range": "± 557591.7917476564"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 3318632.5425531915,
            "unit": "ns",
            "range": "± 235362.46034678683"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17441401.4,
            "unit": "ns",
            "range": "± 2930951.0544714583"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 7946249.021052632,
            "unit": "ns",
            "range": "± 485487.879019235"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26051393.83,
            "unit": "ns",
            "range": "± 15921836.087511068"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 18416814.625,
            "unit": "ns",
            "range": "± 341570.21686204337"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21355902.807692308,
            "unit": "ns",
            "range": "± 2678721.3632322573"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13831137.192307692,
            "unit": "ns",
            "range": "± 164509.88809510542"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21776555.252941176,
            "unit": "ns",
            "range": "± 5405834.318241175"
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
          "id": "0e72046fb7c944604472dd6b4dbd8a0c710b1ef0",
          "message": "Merge pull request #194 from Chris-Wolfgang/deps/publicapi-analyzers-5\n\nUpgrade PublicApiAnalyzers to 5.6.0 + reconcile PublicAPI manifest",
          "timestamp": "2026-07-04T19:47:01-04:00",
          "tree_id": "94051c19283300c30fe812a760bb446f62a3b2ab",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/0e72046fb7c944604472dd6b4dbd8a0c710b1ef0"
        },
        "date": 1783208904109,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 475820.6595744681,
            "unit": "ns",
            "range": "± 40267.9558053681"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1027147.4333333333,
            "unit": "ns",
            "range": "± 14043.400887792035"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 617175.1304347826,
            "unit": "ns",
            "range": "± 15326.240641771425"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2020469.3333333333,
            "unit": "ns",
            "range": "± 24030.49784178034"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 605348.4516129033,
            "unit": "ns",
            "range": "± 86828.23075982135"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1219436.7666666666,
            "unit": "ns",
            "range": "± 19135.774665967056"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 976533.5333333333,
            "unit": "ns",
            "range": "± 12081.462854109932"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 6952352.775510204,
            "unit": "ns",
            "range": "± 1025638.9939156866"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1886177.3846153845,
            "unit": "ns",
            "range": "± 18984.84397942414"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 13466753.535353536,
            "unit": "ns",
            "range": "± 2233934.777957742"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1459803.7692307692,
            "unit": "ns",
            "range": "± 10826.575937277725"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 10758018.958333334,
            "unit": "ns",
            "range": "± 1119606.5742365122"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3733117.3571428573,
            "unit": "ns",
            "range": "± 14167.575068591515"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 21087005.69,
            "unit": "ns",
            "range": "± 10592773.490147213"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 10752315.621212121,
            "unit": "ns",
            "range": "± 1203039.5075309842"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 16804447.597560976,
            "unit": "ns",
            "range": "± 6810649.6457843995"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 5465548.346153846,
            "unit": "ns",
            "range": "± 27245.272427359312"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23123798.641414143,
            "unit": "ns",
            "range": "± 15045592.651159324"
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
          "id": "623fed341dfda900d8c3a070be8cdb9868d36b72",
          "message": "Merge pull request #196 from Chris-Wolfgang/docs/changelog-perf-note\n\nNote EF Core 9 / SqlClient 7 audit-insert perf regression in CHANGELOG",
          "timestamp": "2026-07-04T20:20:24-04:00",
          "tree_id": "e1828a1898e5c3634dd0d5ebad122a291b73b4ba",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/623fed341dfda900d8c3a070be8cdb9868d36b72"
        },
        "date": 1783210926354,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 534668.0357142857,
            "unit": "ns",
            "range": "± 15271.586702307153"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1336959.642857143,
            "unit": "ns",
            "range": "± 15101.482426504424"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 799564.3846153846,
            "unit": "ns",
            "range": "± 11354.7147295625"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2626987.25,
            "unit": "ns",
            "range": "± 33517.72388162038"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 668976.0666666667,
            "unit": "ns",
            "range": "± 11204.234004968625"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1571722.8666666667,
            "unit": "ns",
            "range": "± 24097.41438076075"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1253503.5714285714,
            "unit": "ns",
            "range": "± 16253.596509526915"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 6851120,
            "unit": "ns",
            "range": "± 38013.76990704098"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2441756,
            "unit": "ns",
            "range": "± 39303.28920986494"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 18119509.106060605,
            "unit": "ns",
            "range": "± 4222499.759826483"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1903110.142857143,
            "unit": "ns",
            "range": "± 12401.806944071577"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 14979302.94,
            "unit": "ns",
            "range": "± 2702549.339980506"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 4909639.928571428,
            "unit": "ns",
            "range": "± 41888.44698530443"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26740068.46,
            "unit": "ns",
            "range": "± 14151158.17566633"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 12148083.8814433,
            "unit": "ns",
            "range": "± 1431397.1217271606"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 18516613.8,
            "unit": "ns",
            "range": "± 4222850.969658765"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 9801267.26,
            "unit": "ns",
            "range": "± 1536891.0052738185"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 27258272.611111112,
            "unit": "ns",
            "range": "± 18077756.31555503"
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
          "id": "0ff67e447d167d3b17ec171fc6735f6b90880fa0",
          "message": "Merge pull request #192 from Chris-Wolfgang/dependabot/nuget/benchmarks/Wolfgang.AuditTrail.EntityFrameworkCore.Benchmarks/dotnet-dependencies-809765b443\n\nBump the dotnet-dependencies group with 14 updates",
          "timestamp": "2026-07-04T20:40:08-04:00",
          "tree_id": "8c70faadc4b1d4de2fa9e27f125963b0b6b92254",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/0ff67e447d167d3b17ec171fc6735f6b90880fa0"
        },
        "date": 1783212113279,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 640416.8440860215,
            "unit": "ns",
            "range": "± 58784.38898183151"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1545610.857142857,
            "unit": "ns",
            "range": "± 14586.546688154613"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 866131,
            "unit": "ns",
            "range": "± 13358.136716373781"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3832435.966666667,
            "unit": "ns",
            "range": "± 408469.1643369935"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 727937,
            "unit": "ns",
            "range": "± 14887.976847946802"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1854537.4166666667,
            "unit": "ns",
            "range": "± 17361.89243171971"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1666583.3333333333,
            "unit": "ns",
            "range": "± 11838.956220079217"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 9242375.423076924,
            "unit": "ns",
            "range": "± 50972.09826375854"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3562067.5714285714,
            "unit": "ns",
            "range": "± 44685.34014763555"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 20025211.520202022,
            "unit": "ns",
            "range": "± 2844982.9313317677"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2645966,
            "unit": "ns",
            "range": "± 17033.079660304702"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17052297.07,
            "unit": "ns",
            "range": "± 3677627.6015031487"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6855609.928571428,
            "unit": "ns",
            "range": "± 29074.916443994727"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 27047945.72,
            "unit": "ns",
            "range": "± 14648060.031080686"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 18216434,
            "unit": "ns",
            "range": "± 175657.83668256877"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22273105.75,
            "unit": "ns",
            "range": "± 4845358.731977315"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11108054.757575758,
            "unit": "ns",
            "range": "± 1850884.103613587"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22600935.941860463,
            "unit": "ns",
            "range": "± 8737447.338244518"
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
          "id": "9a3292d8f76abcae40ffa5af6c255f8f6bbaa67b",
          "message": "Merge pull request #197 from Chris-Wolfgang/fix/per-tfm-dep-alignment\n\nFix #192 fallout: per-TFM DI.Abstractions alignment + S2077 pragma",
          "timestamp": "2026-07-04T21:58:54-04:00",
          "tree_id": "c6424795ec6fc01843f342b5e511787f49d76a24",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/9a3292d8f76abcae40ffa5af6c255f8f6bbaa67b"
        },
        "date": 1783216836932,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 630304.7530864198,
            "unit": "ns",
            "range": "± 62709.4984813965"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1498494.9285714286,
            "unit": "ns",
            "range": "± 16849.77641697948"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 853440.2857142857,
            "unit": "ns",
            "range": "± 13561.16733929626"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2944168,
            "unit": "ns",
            "range": "± 17262.707025439373"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 718735.4666666667,
            "unit": "ns",
            "range": "± 13144.863797950386"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1831829.2666666666,
            "unit": "ns",
            "range": "± 15222.744076201365"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1674365.8666666667,
            "unit": "ns",
            "range": "± 28163.415846161304"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11812456.43939394,
            "unit": "ns",
            "range": "± 1173270.2482516575"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3468476.6923076925,
            "unit": "ns",
            "range": "± 22273.20955911165"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 21255059.313131314,
            "unit": "ns",
            "range": "± 4967194.762522731"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 3552030.194117647,
            "unit": "ns",
            "range": "± 191876.36740998863"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 18563667.28125,
            "unit": "ns",
            "range": "± 577203.655716506"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8570570.663265307,
            "unit": "ns",
            "range": "± 693144.8162999852"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 27397107.26,
            "unit": "ns",
            "range": "± 16150766.645625407"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 18343504.29411765,
            "unit": "ns",
            "range": "± 353637.94050355454"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 23842557.19767442,
            "unit": "ns",
            "range": "± 6643612.456662121"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13193656.25,
            "unit": "ns",
            "range": "± 93272.17087946534"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21111668.404761903,
            "unit": "ns",
            "range": "± 4610088.88188013"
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
          "id": "33909407271985f1c736d59946ff625624700cd7",
          "message": "Merge pull request #198 from Chris-Wolfgang/docs/revert-perf-known-issue\n\nRevert perf-regression Known-issue note (confirmed false alarm)",
          "timestamp": "2026-07-05T19:08:24-04:00",
          "tree_id": "f5f698cbcf91b68d2ac0079f219a65eee2687a93",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/33909407271985f1c736d59946ff625624700cd7"
        },
        "date": 1783293012624,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 533003.9090909091,
            "unit": "ns",
            "range": "± 12969.537172448845"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1752475.925531915,
            "unit": "ns",
            "range": "± 250066.91281509187"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 1192854.141304348,
            "unit": "ns",
            "range": "± 137978.97299589447"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 4099176.4516129033,
            "unit": "ns",
            "range": "± 375241.3534391106"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 909104.7045454546,
            "unit": "ns",
            "range": "± 79517.13475161881"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2414852.484210526,
            "unit": "ns",
            "range": "± 284032.0079008501"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1737650.4845360825,
            "unit": "ns",
            "range": "± 253595.05777847685"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10052831.226804124,
            "unit": "ns",
            "range": "± 1235969.2427120833"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3119670.4680851065,
            "unit": "ns",
            "range": "± 310853.60972009815"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 17611583.41919192,
            "unit": "ns",
            "range": "± 4567995.907883732"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1982944.6666666667,
            "unit": "ns",
            "range": "± 34185.19324976545"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15534676.822033899,
            "unit": "ns",
            "range": "± 683681.9155197894"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 4857749.416666667,
            "unit": "ns",
            "range": "± 43764.61146231016"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 47975899.78947368,
            "unit": "ns",
            "range": "± 1027046.673660646"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 14607746.737373738,
            "unit": "ns",
            "range": "± 1962445.0782598942"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21647986.70238095,
            "unit": "ns",
            "range": "± 6387777.038047706"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 9968065.68367347,
            "unit": "ns",
            "range": "± 1972461.2565809914"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 26349148.670212764,
            "unit": "ns",
            "range": "± 16240830.39796049"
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
          "id": "b9a9e67fa41b833681230be01da5dba588611c5a",
          "message": "Merge pull request #200 from Chris-Wolfgang/release/v0.2.0\n\nRelease v0.2.0",
          "timestamp": "2026-07-05T20:32:05-04:00",
          "tree_id": "4a9c09c3bfd05f27bff0cc317ea72b8d54f9767a",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b9a9e67fa41b833681230be01da5dba588611c5a"
        },
        "date": 1783298032416,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 524576.42,
            "unit": "ns",
            "range": "± 13076.555621034157"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1790389.2777777778,
            "unit": "ns",
            "range": "± 399346.2987623842"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 792879.44,
            "unit": "ns",
            "range": "± 21133.304707025825"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2625616.785714286,
            "unit": "ns",
            "range": "± 30830.79927399915"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 651227.2857142857,
            "unit": "ns",
            "range": "± 15416.675245145621"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1556547.1538461538,
            "unit": "ns",
            "range": "± 24671.232933810967"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1266318.5714285714,
            "unit": "ns",
            "range": "± 16484.56947812471"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 9378336.621621622,
            "unit": "ns",
            "range": "± 468152.24760742346"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2415493.5,
            "unit": "ns",
            "range": "± 35958.4110905063"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 20234475.62,
            "unit": "ns",
            "range": "± 5445831.521698887"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1924665.8,
            "unit": "ns",
            "range": "± 33577.663379523176"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15193407.318181818,
            "unit": "ns",
            "range": "± 2383645.442300658"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 4819968.433333334,
            "unit": "ns",
            "range": "± 35955.692516656956"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26939450.55,
            "unit": "ns",
            "range": "± 12671518.154081935"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 12949505.724489795,
            "unit": "ns",
            "range": "± 1390751.6861318091"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 19278855.64197531,
            "unit": "ns",
            "range": "± 5511629.777316522"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 9159754.318181818,
            "unit": "ns",
            "range": "± 1726072.2585640717"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22480451.798850574,
            "unit": "ns",
            "range": "± 11282257.95415568"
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
          "id": "56cab0b4299307368848977e45b74b8b6422b931",
          "message": "Merge pull request #201 from Chris-Wolfgang/dependabot/nuget/dotnet-dependencies-67c7ece419\n\nBump the dotnet-dependencies group with 2 updates",
          "timestamp": "2026-07-09T16:46:56-04:00",
          "tree_id": "6c1d7526dddc20bfd4b41f8462c3c0563819f583",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/56cab0b4299307368848977e45b74b8b6422b931"
        },
        "date": 1783630128322,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 672559,
            "unit": "ns",
            "range": "± 116036.47604935101"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1773991.6363636365,
            "unit": "ns",
            "range": "± 163507.2761946052"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 864963.6176470588,
            "unit": "ns",
            "range": "± 16639.353153301785"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2693987.3125,
            "unit": "ns",
            "range": "± 47189.91425113174"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 697917.7368421053,
            "unit": "ns",
            "range": "± 14032.700377024554"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2203587.365591398,
            "unit": "ns",
            "range": "± 232599.80336535975"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 2017367.618556701,
            "unit": "ns",
            "range": "± 577231.9566773404"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10120064.459183674,
            "unit": "ns",
            "range": "± 1229850.3574513758"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3524623.647368421,
            "unit": "ns",
            "range": "± 394731.47005867196"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 16574521.333333334,
            "unit": "ns",
            "range": "± 2975104.656694795"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2118024.3571428573,
            "unit": "ns",
            "range": "± 35178.49703048974"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15213862.33,
            "unit": "ns",
            "range": "± 2446967.543778432"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 5116377.923076923,
            "unit": "ns",
            "range": "± 46464.352874832155"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 24834666.94,
            "unit": "ns",
            "range": "± 14135697.997068714"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 14327411.12,
            "unit": "ns",
            "range": "± 1318129.203975761"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20086369.18292683,
            "unit": "ns",
            "range": "± 4465550.628905092"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 10466462.0625,
            "unit": "ns",
            "range": "± 198315.54400028547"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 19379969.30952381,
            "unit": "ns",
            "range": "± 6637840.399528152"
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
          "id": "83ccaa481a9339ecadb1bcfe4e954c96cb2d53ff",
          "message": "Merge pull request #208 from Chris-Wolfgang/fix/pr-yaml-badge-query\n\ndocs(readme): fix PR build badge query so it renders live status",
          "timestamp": "2026-07-23T11:23:09-04:00",
          "tree_id": "7ca488fb97b9bf563b4054556d778765c4a3f103",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/83ccaa481a9339ecadb1bcfe4e954c96cb2d53ff"
        },
        "date": 1784820294117,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 537210.1875,
            "unit": "ns",
            "range": "± 16189.324958406109"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1417980.8095238095,
            "unit": "ns",
            "range": "± 32227.431836277385"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 800617.625,
            "unit": "ns",
            "range": "± 14710.039278782819"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2578855.5,
            "unit": "ns",
            "range": "± 32755.712027417096"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 684264.0789473684,
            "unit": "ns",
            "range": "± 14592.139978296495"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1973972.858974359,
            "unit": "ns",
            "range": "± 185178.72483249864"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1353192.7857142857,
            "unit": "ns",
            "range": "± 13654.718634560399"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10031308.948979592,
            "unit": "ns",
            "range": "± 1083056.5128803765"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2739364.153846154,
            "unit": "ns",
            "range": "± 27894.898702827828"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 21275754.35714286,
            "unit": "ns",
            "range": "± 350928.06097324216"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 3136812.393939394,
            "unit": "ns",
            "range": "± 876715.2996911525"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 14457705.66,
            "unit": "ns",
            "range": "± 1691327.789255236"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 5018003.357142857,
            "unit": "ns",
            "range": "± 78748.969645623"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 22703476.01,
            "unit": "ns",
            "range": "± 12746626.56005167"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 12781248.54040404,
            "unit": "ns",
            "range": "± 1676555.5197853465"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 63952965.5,
            "unit": "ns",
            "range": "± 1112372.335014796"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 9964536.772727273,
            "unit": "ns",
            "range": "± 2143621.6155337743"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 18214747.214285713,
            "unit": "ns",
            "range": "± 7016688.525744625"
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
          "id": "50872244d3649221ea4252f5287e4b1b225cd671",
          "message": "Merge pull request #206 from Chris-Wolfgang/dependabot/github_actions/github-actions-6978980a09\n\nBump the github-actions group across 1 directory with 8 updates",
          "timestamp": "2026-07-24T11:47:59-04:00",
          "tree_id": "17d9e6eff451e80378a534e7be7b7db9d94fa3fa",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/50872244d3649221ea4252f5287e4b1b225cd671"
        },
        "date": 1784908191220,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 679262.4347826086,
            "unit": "ns",
            "range": "± 70490.61602721881"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1926170.3333333333,
            "unit": "ns",
            "range": "± 232491.87367220822"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 1062220.6907216494,
            "unit": "ns",
            "range": "± 155807.52352176927"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2981871.3076923075,
            "unit": "ns",
            "range": "± 44475.22130427349"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 820995.8279569893,
            "unit": "ns",
            "range": "± 71656.23024455992"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1968245.2,
            "unit": "ns",
            "range": "± 31669.72107144073"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 2174560.4375,
            "unit": "ns",
            "range": "± 334954.72602219926"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 12207272.055555556,
            "unit": "ns",
            "range": "± 1024635.0318188184"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 4584847.741935484,
            "unit": "ns",
            "range": "± 349594.78397735255"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 19537912,
            "unit": "ns",
            "range": "± 5052798.332816893"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2705223.9285714286,
            "unit": "ns",
            "range": "± 37551.39718483145"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 18195993.951219514,
            "unit": "ns",
            "range": "± 610855.788205324"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8296146.5,
            "unit": "ns",
            "range": "± 560076.6530440648"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 28726216.19,
            "unit": "ns",
            "range": "± 18440436.48256552"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 15960240.146464646,
            "unit": "ns",
            "range": "± 3715943.980208845"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 23891549.66049383,
            "unit": "ns",
            "range": "± 5739239.332789587"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11194456.51,
            "unit": "ns",
            "range": "± 2691383.6045519565"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23058186.843373492,
            "unit": "ns",
            "range": "± 7184383.993191977"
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
          "id": "18c979513ed29cb1e3d19eb4032cb54051ad0de5",
          "message": "Merge pull request #220 from Chris-Wolfgang/release/v0.2.1-protected-config\n\nci: protected-config for v0.2.1 (admin-bypass split)",
          "timestamp": "2026-07-26T20:08:43-04:00",
          "tree_id": "5b19c397786617d87e81676059b65b0e599d271a",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/18c979513ed29cb1e3d19eb4032cb54051ad0de5"
        },
        "date": 1785111039856,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 721914.8617021276,
            "unit": "ns",
            "range": "± 125136.53600018594"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1545527.3666666667,
            "unit": "ns",
            "range": "± 27921.15729505563"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 860937.125,
            "unit": "ns",
            "range": "± 16167.329121307164"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2987616.3076923075,
            "unit": "ns",
            "range": "± 48069.12811840987"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 740931.6153846154,
            "unit": "ns",
            "range": "± 12116.911649553153"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1874094.5333333334,
            "unit": "ns",
            "range": "± 29709.465949103702"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1666591.5384615385,
            "unit": "ns",
            "range": "± 12162.519904851028"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11617883.747368421,
            "unit": "ns",
            "range": "± 1299319.1000142454"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3577041.346153846,
            "unit": "ns",
            "range": "± 44812.6934265396"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 19269799.15,
            "unit": "ns",
            "range": "± 5449662.236706208"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2752213.923076923,
            "unit": "ns",
            "range": "± 30602.952704658903"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16074777.055555556,
            "unit": "ns",
            "range": "± 1884699.5571127627"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8333990.9421052635,
            "unit": "ns",
            "range": "± 595763.6831613817"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26720706.232323233,
            "unit": "ns",
            "range": "± 15147390.764596915"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 15727830.065656565,
            "unit": "ns",
            "range": "± 3052745.08687754"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22314801.390243903,
            "unit": "ns",
            "range": "± 2795061.915437356"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 10851829.64,
            "unit": "ns",
            "range": "± 2962436.7447853885"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23707925,
            "unit": "ns",
            "range": "± 9351534.46500236"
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
          "id": "22de1759323f32c8e935846e17588ca647c220a1",
          "message": "Merge pull request #219 from Chris-Wolfgang/vNext\n\nRelease v0.2.1 — supply-chain hardening + maintenance",
          "timestamp": "2026-07-27T12:20:48-04:00",
          "tree_id": "de05ba0c55e7e6da3e65b0e62eb5a85e030ad981",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/22de1759323f32c8e935846e17588ca647c220a1"
        },
        "date": 1785169361782,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 554478.5333333333,
            "unit": "ns",
            "range": "± 16520.817608834248"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1533145.5,
            "unit": "ns",
            "range": "± 32390.88043997061"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 857266.1764705882,
            "unit": "ns",
            "range": "± 17209.727341082766"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3736896.694736842,
            "unit": "ns",
            "range": "± 314506.4419615948"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 802886.2333333333,
            "unit": "ns",
            "range": "± 54354.99382142331"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1810237.2,
            "unit": "ns",
            "range": "± 28205.015106739946"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1651806.5666666667,
            "unit": "ns",
            "range": "± 12694.685999980276"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10331490.46875,
            "unit": "ns",
            "range": "± 750767.5619863266"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3480715.1,
            "unit": "ns",
            "range": "± 29043.721506918297"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 18865185.666666668,
            "unit": "ns",
            "range": "± 2826744.773328426"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2682490.0714285714,
            "unit": "ns",
            "range": "± 22027.982426081067"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16498555.04,
            "unit": "ns",
            "range": "± 2137948.9165405678"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6736478.833333333,
            "unit": "ns",
            "range": "± 52450.23727276833"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 25855668.26,
            "unit": "ns",
            "range": "± 14928439.616649454"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 17238571.66,
            "unit": "ns",
            "range": "± 2323360.4621205954"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21913680.833333332,
            "unit": "ns",
            "range": "± 3429801.270863188"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11537427.13,
            "unit": "ns",
            "range": "± 3019452.300763336"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21835421.5,
            "unit": "ns",
            "range": "± 7221212.12637835"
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
          "id": "5722e98e0f26cd70cfd22cb0964cd4cbd828f982",
          "message": "Merge pull request #223 from Chris-Wolfgang/chore/packagevalidation-baseline-0.2.1\n\nchore: advance PackageValidation baseline to 0.2.1",
          "timestamp": "2026-07-27T18:08:15-04:00",
          "tree_id": "d6a46bbcfea719dbee9389b4b96cd09dff2221fe",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/5722e98e0f26cd70cfd22cb0964cd4cbd828f982"
        },
        "date": 1785190210436,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 569699.8478260869,
            "unit": "ns",
            "range": "± 13094.065347632233"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1901778.3953488371,
            "unit": "ns",
            "range": "± 267262.30702259875"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 859715.4166666666,
            "unit": "ns",
            "range": "± 12726.549410642114"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3832365.2688172045,
            "unit": "ns",
            "range": "± 413710.58902705373"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 806416.3139534884,
            "unit": "ns",
            "range": "± 46256.78815158131"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1920441.0714285714,
            "unit": "ns",
            "range": "± 29518.783114027025"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1707253.6666666667,
            "unit": "ns",
            "range": "± 13818.950755021055"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10995555.103092784,
            "unit": "ns",
            "range": "± 660717.8944362884"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3522098.625,
            "unit": "ns",
            "range": "± 77959.9939845473"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 20402129.55,
            "unit": "ns",
            "range": "± 4975704.39301188"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2734585.785714286,
            "unit": "ns",
            "range": "± 38017.05541631904"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17584746.56,
            "unit": "ns",
            "range": "± 3560671.851284992"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8079576.041666667,
            "unit": "ns",
            "range": "± 482996.0090629477"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26828645.77,
            "unit": "ns",
            "range": "± 15871030.542050147"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 16259877.37628866,
            "unit": "ns",
            "range": "± 2172800.8565453086"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21719389.125,
            "unit": "ns",
            "range": "± 2678493.6145812827"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13377381.933333334,
            "unit": "ns",
            "range": "± 388094.3155182534"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 20811155.597560976,
            "unit": "ns",
            "range": "± 5637492.951195127"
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
          "id": "fed12d722f5e2a1da87f654bd1cb6d8c15c9b9a4",
          "message": "Merge pull request #225 from Chris-Wolfgang/dependabot/github_actions/github-actions-2eda05a9c0\n\nchore(deps): bump the github-actions group with 6 updates",
          "timestamp": "2026-08-09T13:27:38-04:00",
          "tree_id": "83201d306f9bbc7e4bac1d44d0340e8abe14a64e",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/fed12d722f5e2a1da87f654bd1cb6d8c15c9b9a4"
        },
        "date": 1786296565610,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 601340.5333333333,
            "unit": "ns",
            "range": "± 51571.42451106039"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1663231.5051546392,
            "unit": "ns",
            "range": "± 191048.664118766"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 784421.8125,
            "unit": "ns",
            "range": "± 15215.976304392478"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2588218.8846153845,
            "unit": "ns",
            "range": "± 26688.981810660058"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 768559.0879120879,
            "unit": "ns",
            "range": "± 72808.89875842382"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1556664.7857142857,
            "unit": "ns",
            "range": "± 19430.31884681801"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1300238.0714285714,
            "unit": "ns",
            "range": "± 20024.387114271383"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10056155.76,
            "unit": "ns",
            "range": "± 1073056.5277516737"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2444185.846153846,
            "unit": "ns",
            "range": "± 25169.916093245633"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 16014121.545454545,
            "unit": "ns",
            "range": "± 2716595.273669928"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1872703.8846153845,
            "unit": "ns",
            "range": "± 20823.300685123795"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 14533128.909090908,
            "unit": "ns",
            "range": "± 2766242.2625930365"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 4961661.6,
            "unit": "ns",
            "range": "± 58123.23758901057"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 24296453.78,
            "unit": "ns",
            "range": "± 13963042.502903417"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 12927671.040816326,
            "unit": "ns",
            "range": "± 1399572.499563186"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 17967133.55,
            "unit": "ns",
            "range": "± 3017104.2564737364"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 9782873.09,
            "unit": "ns",
            "range": "± 1882302.6094250318"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 17362193.096385542,
            "unit": "ns",
            "range": "± 4640352.667591545"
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
          "id": "b1187ac53e1b9efd56a50c7cf03cf70bb030dc25",
          "message": "Merge pull request #228 from Chris-Wolfgang/dependabot/nuget/benchmarks/Wolfgang.AuditTrail.EntityFrameworkCore.Benchmarks/dotnet-dependencies-4618016212\n\nBump the dotnet-dependencies group with 4 updates",
          "timestamp": "2026-08-09T15:50:22-04:00",
          "tree_id": "a6a231f16746a48f5f299c3e1dd260f64790538a",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b1187ac53e1b9efd56a50c7cf03cf70bb030dc25"
        },
        "date": 1786305130519,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 784668.8131313132,
            "unit": "ns",
            "range": "± 187006.77259964583"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1368436.625,
            "unit": "ns",
            "range": "± 25324.41314061723"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 780844.4,
            "unit": "ns",
            "range": "± 17469.201883977355"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3417063.290322581,
            "unit": "ns",
            "range": "± 460710.1502100855"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 761362.1648351648,
            "unit": "ns",
            "range": "± 64461.352509384975"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2109029.755319149,
            "unit": "ns",
            "range": "± 198767.75400287664"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1387763.0625,
            "unit": "ns",
            "range": "± 25641.96849949642"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 9132832.852631578,
            "unit": "ns",
            "range": "± 781388.121602599"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2715675.9615384615,
            "unit": "ns",
            "range": "± 27412.393312196655"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 19609282.32,
            "unit": "ns",
            "range": "± 4812097.983521042"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2081648.642857143,
            "unit": "ns",
            "range": "± 21812.05198475637"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 14340015.976744186,
            "unit": "ns",
            "range": "± 528993.7122008381"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 7019063.520408163,
            "unit": "ns",
            "range": "± 715809.744046879"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 24371550.67,
            "unit": "ns",
            "range": "± 12950896.107780594"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 13083359.540816326,
            "unit": "ns",
            "range": "± 1341378.0196102222"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 19431145.85443038,
            "unit": "ns",
            "range": "± 5248785.3458821215"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11106412.814814815,
            "unit": "ns",
            "range": "± 309578.5395082801"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 18468167.14814815,
            "unit": "ns",
            "range": "± 6488861.427734814"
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
          "id": "7095a68b6742685dc449d07bef81f4c15e9cc3ed",
          "message": "Merge pull request #229 from Chris-Wolfgang/dependabot/github_actions/github-actions-7ce2c5b83e\n\nchore(deps): bump the github-actions group with 5 updates",
          "timestamp": "2026-08-12T11:06:36-04:00",
          "tree_id": "bc38e88d71fb0a56fe6650089ce1c509fa8797e8",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/7095a68b6742685dc449d07bef81f4c15e9cc3ed"
        },
        "date": 1786547311736,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 649729.6818181818,
            "unit": "ns",
            "range": "± 61585.13969948955"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1935051.8406593406,
            "unit": "ns",
            "range": "± 198644.1655210654"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 867043.5142857142,
            "unit": "ns",
            "range": "± 28390.586443574637"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3111288.789473684,
            "unit": "ns",
            "range": "± 68214.24818546907"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 752933.7692307692,
            "unit": "ns",
            "range": "± 11690.366490932083"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2347815.5,
            "unit": "ns",
            "range": "± 188083.16525312522"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1675206.5,
            "unit": "ns",
            "range": "± 30119.392144312227"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10983526.0625,
            "unit": "ns",
            "range": "± 752951.525440554"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3534931.1875,
            "unit": "ns",
            "range": "± 64990.64598665334"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 18984624.954545453,
            "unit": "ns",
            "range": "± 5139969.1045264425"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2775473.8,
            "unit": "ns",
            "range": "± 37957.78013266846"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16181221.772727273,
            "unit": "ns",
            "range": "± 2506430.3087014207"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6983645.961538462,
            "unit": "ns",
            "range": "± 62010.51525025867"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 47103338.04545455,
            "unit": "ns",
            "range": "± 1142602.6682700156"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 18258985.166666668,
            "unit": "ns",
            "range": "± 365227.7357271117"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 27340721.413793102,
            "unit": "ns",
            "range": "± 11780054.685916558"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13728577.388888888,
            "unit": "ns",
            "range": "± 453595.2354033764"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 24499733.11904762,
            "unit": "ns",
            "range": "± 8972406.221128428"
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
          "id": "b6c8cb43bcd46d90bc919356baffcc5c0f4d2bc6",
          "message": "Merge pull request #230 from Chris-Wolfgang/dependabot/nuget/dotnet-dependencies-6f2d80a3ad\n\nBump the dotnet-dependencies group with 3 updates",
          "timestamp": "2026-08-12T12:30:33-04:00",
          "tree_id": "d2bacad8577e29ea43c0a1f2b651d4720bbba87a",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/b6c8cb43bcd46d90bc919356baffcc5c0f4d2bc6"
        },
        "date": 1786552338897,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 560715.1666666666,
            "unit": "ns",
            "range": "± 14014.140674353877"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1508603.5,
            "unit": "ns",
            "range": "± 25756.90984735194"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 844253.2857142857,
            "unit": "ns",
            "range": "± 11513.154512780797"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2927001,
            "unit": "ns",
            "range": "± 19599.467071836418"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 724382.8181818182,
            "unit": "ns",
            "range": "± 17319.63232766123"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1794152.857142857,
            "unit": "ns",
            "range": "± 15083.822870913691"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1651523.0666666667,
            "unit": "ns",
            "range": "± 23792.52067192145"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10896558.43298969,
            "unit": "ns",
            "range": "± 699293.4427027772"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3434440.1666666665,
            "unit": "ns",
            "range": "± 33175.00866329237"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 19066075.686868686,
            "unit": "ns",
            "range": "± 5716711.955202709"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2667019.7333333334,
            "unit": "ns",
            "range": "± 26505.831621056706"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17664008.04,
            "unit": "ns",
            "range": "± 3519365.2788483487"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6697682.142857143,
            "unit": "ns",
            "range": "± 53422.92956696108"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 28465325.64,
            "unit": "ns",
            "range": "± 15573653.381240036"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 17914882.6875,
            "unit": "ns",
            "range": "± 313811.09490067826"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22837728.243902437,
            "unit": "ns",
            "range": "± 5146832.170852744"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13005001,
            "unit": "ns",
            "range": "± 168027.92739761583"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21946983.126506023,
            "unit": "ns",
            "range": "± 6284237.173986158"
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
          "id": "9e7a9ccb757cc03729ae9d3a496eabbc7f401339",
          "message": "Merge pull request #234 from Chris-Wolfgang/dependabot/nuget/benchmarks/Wolfgang.AuditTrail.EntityFrameworkCore.Benchmarks/dotnet-dependencies-7232e83b89\n\nBump the dotnet-dependencies group with 11 updates",
          "timestamp": "2026-08-20T19:32:56-04:00",
          "tree_id": "5ffe74009cae409a85a9e80ac0396a884477d060",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/9e7a9ccb757cc03729ae9d3a496eabbc7f401339"
        },
        "date": 1787268888935,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 677922.0568181818,
            "unit": "ns",
            "range": "± 68273.08405563646"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1810693.831460674,
            "unit": "ns",
            "range": "± 176022.64527645014"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 1003006.2078651686,
            "unit": "ns",
            "range": "± 93472.44058656615"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3004379.8333333335,
            "unit": "ns",
            "range": "± 38390.81393400186"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 742830.0333333333,
            "unit": "ns",
            "range": "± 13743.896712289976"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1887070.875,
            "unit": "ns",
            "range": "± 35263.287778037185"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1694894.0714285714,
            "unit": "ns",
            "range": "± 19432.578871829905"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10989426.042105263,
            "unit": "ns",
            "range": "± 691584.5699218096"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3474045.933333333,
            "unit": "ns",
            "range": "± 30893.812580854315"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 19747144.085858587,
            "unit": "ns",
            "range": "± 5481295.587136346"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2704788,
            "unit": "ns",
            "range": "± 20163.82495543277"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16164481.33,
            "unit": "ns",
            "range": "± 3683453.0870820056"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6934734.033333333,
            "unit": "ns",
            "range": "± 69189.5522737219"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26338266.94,
            "unit": "ns",
            "range": "± 16772996.811147423"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 16501213.742424242,
            "unit": "ns",
            "range": "± 2886716.708343037"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22988464.56097561,
            "unit": "ns",
            "range": "± 4020311.8756674"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 10961504.343434343,
            "unit": "ns",
            "range": "± 2723090.5585938008"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 19757046.685185187,
            "unit": "ns",
            "range": "± 3398946.3946513897"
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
          "id": "f18771cb32e2357f0f5ea1681cd8fa1c07de30ff",
          "message": "Merge pull request #233 from Chris-Wolfgang/dependabot/github_actions/github-actions-98c2f4e11e\n\nchore(deps): bump the github-actions group with 4 updates",
          "timestamp": "2026-08-20T22:43:39-04:00",
          "tree_id": "00ebc7086e5989739c880e9c257c1a9272a2adbb",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/f18771cb32e2357f0f5ea1681cd8fa1c07de30ff"
        },
        "date": 1787280311699,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 402663.5,
            "unit": "ns",
            "range": "± 5222.501135986915"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1025009.8,
            "unit": "ns",
            "range": "± 13060.2791547501"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 623287.7631578947,
            "unit": "ns",
            "range": "± 13773.458618509349"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1996173,
            "unit": "ns",
            "range": "± 24570.263925823332"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 510411.79411764705,
            "unit": "ns",
            "range": "± 10320.596765477676"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1202233.8666666667,
            "unit": "ns",
            "range": "± 19329.715033250402"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 957223.3571428572,
            "unit": "ns",
            "range": "± 7645.966957082093"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7054662.601010101,
            "unit": "ns",
            "range": "± 1145860.7938449546"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1831093.7857142857,
            "unit": "ns",
            "range": "± 11929.887040399977"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 15515049.257575758,
            "unit": "ns",
            "range": "± 3235690.6250480935"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1474779.3333333333,
            "unit": "ns",
            "range": "± 11176.369750930926"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 10489431.464646464,
            "unit": "ns",
            "range": "± 1128042.4671789669"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3625116.066666667,
            "unit": "ns",
            "range": "± 26470.103954317616"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 31318038.57894737,
            "unit": "ns",
            "range": "± 1064083.4176284387"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 9784008.09375,
            "unit": "ns",
            "range": "± 939927.2216793251"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 23581496.71,
            "unit": "ns",
            "range": "± 16105735.576058783"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 5367584.769230769,
            "unit": "ns",
            "range": "± 41936.99093909386"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21508501.57,
            "unit": "ns",
            "range": "± 14247451.640966123"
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
          "id": "6e53d8966a92d272d9e55ef98814c242f8cbe5a8",
          "message": "Merge pull request #224 from Chris-Wolfgang/ci/sourcelink-stepinto\n\nci: SourceLink step-into verification (netcoredbg F11) — Closes #54",
          "timestamp": "2026-08-22T09:37:32-04:00",
          "tree_id": "91f7e5808c7e44179cea6e8c15b2196b253c5399",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/6e53d8966a92d272d9e55ef98814c242f8cbe5a8"
        },
        "date": 1787405959030,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 705660.3350515463,
            "unit": "ns",
            "range": "± 115782.549749401"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 2276391.1414141413,
            "unit": "ns",
            "range": "± 705624.5677711519"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 1081665.4831460675,
            "unit": "ns",
            "range": "± 129485.11125126529"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3776777.4479166665,
            "unit": "ns",
            "range": "± 430552.9655259219"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 868598.7640449438,
            "unit": "ns",
            "range": "± 64468.86751388796"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1935343.9285714286,
            "unit": "ns",
            "range": "± 24924.165035669193"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1740410.2222222222,
            "unit": "ns",
            "range": "± 36613.84892689965"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11505894.01098901,
            "unit": "ns",
            "range": "± 695467.5206570755"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3658938.076923077,
            "unit": "ns",
            "range": "± 39926.60119824364"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 21290236.21,
            "unit": "ns",
            "range": "± 6240702.530215255"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2840661.1,
            "unit": "ns",
            "range": "± 51272.711497024844"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16956746.39,
            "unit": "ns",
            "range": "± 3508081.0239866283"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 7130558.384615385,
            "unit": "ns",
            "range": "± 87881.69761914636"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 46374492.2,
            "unit": "ns",
            "range": "± 1033497.9844384186"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 16576304.736842105,
            "unit": "ns",
            "range": "± 2739675.6990997507"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22722111.549382716,
            "unit": "ns",
            "range": "± 3933012.0630948194"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13392711.083333334,
            "unit": "ns",
            "range": "± 438590.25428351527"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21335791.5625,
            "unit": "ns",
            "range": "± 5803096.825229583"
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
          "id": "044e620bc7ea25f4b61519dbb52c87ea123ed3ff",
          "message": "Merge pull request #237 from Chris-Wolfgang/chore/close-code-scanning-231-workflows\n\nchore: workflow security tightening (protected-file split of #235)",
          "timestamp": "2026-08-22T16:43:41-04:00",
          "tree_id": "b7e5dc91a264d84fba0727c69fef03931765006a",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/044e620bc7ea25f4b61519dbb52c87ea123ed3ff"
        },
        "date": 1787431528608,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 662159.4175824176,
            "unit": "ns",
            "range": "± 70312.53295585453"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1589652.6956521738,
            "unit": "ns",
            "range": "± 165005.89785617954"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 1022545.9896907216,
            "unit": "ns",
            "range": "± 275875.6211650421"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2326204.933333333,
            "unit": "ns",
            "range": "± 37352.606582342254"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 796894.5898876404,
            "unit": "ns",
            "range": "± 54086.684272824416"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1720480.1153846155,
            "unit": "ns",
            "range": "± 165570.81284319994"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1097680.5789473683,
            "unit": "ns",
            "range": "± 24166.988414676078"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7542443.788659794,
            "unit": "ns",
            "range": "± 1418036.6280100245"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2660176.9725274723,
            "unit": "ns",
            "range": "± 392133.44450934447"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 15515617.37,
            "unit": "ns",
            "range": "± 4304604.888334468"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1615035.0714285714,
            "unit": "ns",
            "range": "± 25636.20441264294"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 11424198.545454545,
            "unit": "ns",
            "range": "± 1742625.8508634774"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 5198749.556701031,
            "unit": "ns",
            "range": "± 852659.2383651984"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 20663652.14,
            "unit": "ns",
            "range": "± 10331543.433389876"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 7167966.666666667,
            "unit": "ns",
            "range": "± 110550.11518955666"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20286988.143678162,
            "unit": "ns",
            "range": "± 9921172.189256988"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 8579792.318181818,
            "unit": "ns",
            "range": "± 1315958.947762052"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 25377161.439393938,
            "unit": "ns",
            "range": "± 15831947.849853458"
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
          "id": "3abc939b69a16f87179379535b479d2b2b931dc8",
          "message": "Merge pull request #235 from Chris-Wolfgang/chore/close-code-scanning-231\n\nchore: cut code-scanning alerts on main (#231)",
          "timestamp": "2026-08-22T19:17:07-04:00",
          "tree_id": "36a60cb97b7bc9ca3f42eca2fbbfaea6be341cb8",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/3abc939b69a16f87179379535b479d2b2b931dc8"
        },
        "date": 1787440734484,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 614414.3214285715,
            "unit": "ns",
            "range": "± 42322.27924806108"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1840093.0337078653,
            "unit": "ns",
            "range": "± 167289.327257344"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 1016770.2912087912,
            "unit": "ns",
            "range": "± 95945.21630047435"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3812361.7444444443,
            "unit": "ns",
            "range": "± 384699.72836317896"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 708786.1,
            "unit": "ns",
            "range": "± 16021.95237922349"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1824471.5714285714,
            "unit": "ns",
            "range": "± 23926.122684740934"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1657432.95,
            "unit": "ns",
            "range": "± 36888.58870690016"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10891473.959183674,
            "unit": "ns",
            "range": "± 869954.9156808272"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 4733754.395833333,
            "unit": "ns",
            "range": "± 430405.6953400931"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 25756708.684210528,
            "unit": "ns",
            "range": "± 551165.6577252183"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2782861.3125,
            "unit": "ns",
            "range": "± 53001.965887714956"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16496515.322916666,
            "unit": "ns",
            "range": "± 2195532.4700886332"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 7931895.5,
            "unit": "ns",
            "range": "± 434915.9118888029"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 25865458.67171717,
            "unit": "ns",
            "range": "± 16458853.125480127"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 17316740.974747475,
            "unit": "ns",
            "range": "± 3427305.909333527"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 26049804.005882353,
            "unit": "ns",
            "range": "± 8747303.210454257"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11814404.04,
            "unit": "ns",
            "range": "± 3062230.648451025"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23009068.396551725,
            "unit": "ns",
            "range": "± 7838557.800386641"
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
          "id": "f2d463887d8d6d06a7707e7f93952895214643c7",
          "message": "Merge pull request #238 from Chris-Wolfgang/chore/scorecard-suppress-nuget-pin\n\nci: filter nugetCommand pin findings out of the Scorecard SARIF",
          "timestamp": "2026-08-23T16:45:52-04:00",
          "tree_id": "c224d089d6ab6dca9245e54f5fa5993ce26517c1",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/f2d463887d8d6d06a7707e7f93952895214643c7"
        },
        "date": 1787518065999,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 617785.3,
            "unit": "ns",
            "range": "± 15917.501403067841"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1946540.5625,
            "unit": "ns",
            "range": "± 243609.08122472352"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 1021127.0224719101,
            "unit": "ns",
            "range": "± 118095.18259995908"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3732364.704819277,
            "unit": "ns",
            "range": "± 311560.29778553883"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 815086.3370786516,
            "unit": "ns",
            "range": "± 49194.122573910245"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1880187.2692307692,
            "unit": "ns",
            "range": "± 18695.12199369061"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1677700.25,
            "unit": "ns",
            "range": "± 32274.96348255099"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 9464750.166666666,
            "unit": "ns",
            "range": "± 96271.39860201409"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3507179,
            "unit": "ns",
            "range": "± 41644.75328983747"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 23735239.98214286,
            "unit": "ns",
            "range": "± 987966.7287764114"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2752517.5,
            "unit": "ns",
            "range": "± 34538.76991282273"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16776023.51,
            "unit": "ns",
            "range": "± 1849835.7620983084"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8804613.530927835,
            "unit": "ns",
            "range": "± 721643.889709568"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26928756.78,
            "unit": "ns",
            "range": "± 15819807.542195894"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 15497470.944444444,
            "unit": "ns",
            "range": "± 3051483.0641325368"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21504433.392405063,
            "unit": "ns",
            "range": "± 2533251.3662341963"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11549793.27,
            "unit": "ns",
            "range": "± 3098421.754275915"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 27130341.994623657,
            "unit": "ns",
            "range": "± 14734853.574926428"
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
          "id": "9f729a8a3f6c1baf40c1d67866c5ab22b7cb8665",
          "message": "Merge pull request #239 from Chris-Wolfgang/ci/workflow-security-watch-dependabot-config\n\nci: audit dependabot.yml and zizmor.yml on change, not just weekly",
          "timestamp": "2026-08-23T16:56:03-04:00",
          "tree_id": "ae26857ae78fc3a61e2c2216150fb98f9f3dc525",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/9f729a8a3f6c1baf40c1d67866c5ab22b7cb8665"
        },
        "date": 1787518670571,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 544631.6,
            "unit": "ns",
            "range": "± 12329.897892606625"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1512214.4285714286,
            "unit": "ns",
            "range": "± 13979.280468521347"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 855177.5714285715,
            "unit": "ns",
            "range": "± 20190.098133915617"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2958908.8666666667,
            "unit": "ns",
            "range": "± 33279.57673551811"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 751024.9,
            "unit": "ns",
            "range": "± 21885.37748699519"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1852207.0714285714,
            "unit": "ns",
            "range": "± 20861.333483870938"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1675737.9285714286,
            "unit": "ns",
            "range": "± 17805.827234209184"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11767757.976190476,
            "unit": "ns",
            "range": "± 1015366.5988263808"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3496526.214285714,
            "unit": "ns",
            "range": "± 18824.331903268056"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 19221670.37,
            "unit": "ns",
            "range": "± 5792887.116367353"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2688552.8666666667,
            "unit": "ns",
            "range": "± 18719.980368070697"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17385535.32222222,
            "unit": "ns",
            "range": "± 656455.160968789"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6775137.583333333,
            "unit": "ns",
            "range": "± 32259.193323787797"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26885355.56,
            "unit": "ns",
            "range": "± 14702018.764697567"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 18611139.1875,
            "unit": "ns",
            "range": "± 341927.6244235942"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22672913.012658227,
            "unit": "ns",
            "range": "± 3676394.8308451455"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11792194.28,
            "unit": "ns",
            "range": "± 2975807.8830677024"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21514140.05952381,
            "unit": "ns",
            "range": "± 4659965.8447627155"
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
          "id": "fc6f42320db55767e32076cd8d68355ef44cc1e1",
          "message": "Merge pull request #261 from Chris-Wolfgang/protected/release-0.3.0-workflows\n\nci: workflow updates ahead of release v0.3.0 — protected-only PR",
          "timestamp": "2026-08-25T20:37:42-04:00",
          "tree_id": "4a3facc33baade132e40515e5cb93cf29ed9d7e1",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/fc6f42320db55767e32076cd8d68355ef44cc1e1"
        },
        "date": 1787704770954,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 557581.1785714285,
            "unit": "ns",
            "range": "± 15880.698755625684"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1542177.1538461538,
            "unit": "ns",
            "range": "± 16650.075439499535"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 857272.6111111111,
            "unit": "ns",
            "range": "± 17767.976398860326"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3028008.653846154,
            "unit": "ns",
            "range": "± 29362.005550955793"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 737097.1086956522,
            "unit": "ns",
            "range": "± 18618.387142673408"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1837442.6666666667,
            "unit": "ns",
            "range": "± 26715.045481811147"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1699039.857142857,
            "unit": "ns",
            "range": "± 14358.999722003045"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 12234317.168421052,
            "unit": "ns",
            "range": "± 755458.3285118428"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3481571.2666666666,
            "unit": "ns",
            "range": "± 34300.34936195812"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 20036597.41,
            "unit": "ns",
            "range": "± 5909072.961013813"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2714963.5,
            "unit": "ns",
            "range": "± 32584.02519222069"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15417205.55,
            "unit": "ns",
            "range": "± 2828151.32932328"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8635487.303030303,
            "unit": "ns",
            "range": "± 726018.9539349261"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 27249920.38,
            "unit": "ns",
            "range": "± 16191951.619203927"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 18410411.75,
            "unit": "ns",
            "range": "± 138817.8766337882"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 24296802.035714287,
            "unit": "ns",
            "range": "± 8298531.492263374"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13665546.82051282,
            "unit": "ns",
            "range": "± 473353.6151411582"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21356024.69879518,
            "unit": "ns",
            "range": "± 4786343.079937414"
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
          "id": "24b0df2c86061b676c846ae57701fb8f2670923b",
          "message": "Merge pull request #260 from Chris-Wolfgang/vNext\n\nRelease v0.3.0 — bulk-insert abstraction + full code-review pass",
          "timestamp": "2026-08-26T09:25:19-04:00",
          "tree_id": "a51fe0dd85d11c74d0df18a3f54835cc81890b3b",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/24b0df2c86061b676c846ae57701fb8f2670923b"
        },
        "date": 1787750809663,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 626048.967032967,
            "unit": "ns",
            "range": "± 64791.30271991255"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1433469.8294117646,
            "unit": "ns",
            "range": "± 160228.83037797836"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 814328.3586956522,
            "unit": "ns",
            "range": "± 80581.09867317158"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2110480.966666667,
            "unit": "ns",
            "range": "± 38069.56596410363"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 678754.4545454546,
            "unit": "ns",
            "range": "± 16549.56010558322"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1359982.5,
            "unit": "ns",
            "range": "± 29342.01118419345"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1006572.6666666666,
            "unit": "ns",
            "range": "± 23591.40314252913"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 6827273.535353536,
            "unit": "ns",
            "range": "± 1059159.1616006535"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1813378.8823529412,
            "unit": "ns",
            "range": "± 36431.47848509986"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 15604431.05,
            "unit": "ns",
            "range": "± 3089760.16636053"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1515617.7857142857,
            "unit": "ns",
            "range": "± 26226.78917979322"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 10870571.252525253,
            "unit": "ns",
            "range": "± 1605297.4181133073"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3065056.6428571427,
            "unit": "ns",
            "range": "± 33323.94726043846"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 19270358.44949495,
            "unit": "ns",
            "range": "± 7712601.295979864"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 8944831.857142856,
            "unit": "ns",
            "range": "± 1014652.7046523835"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20443706.577777777,
            "unit": "ns",
            "range": "± 13406511.79158731"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7326687.89,
            "unit": "ns",
            "range": "± 1183975.7251963827"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22137312.25252525,
            "unit": "ns",
            "range": "± 11497209.655238958"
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
          "id": "64e274d5e2412e364f088870a71db54174253257",
          "message": "Merge pull request #264 from Chris-Wolfgang/protected/fix-release-attach-artifacts\n\nfix(ci): release.yaml Attach Artifacts step can't find the repo without a checkout",
          "timestamp": "2026-08-26T09:57:32-04:00",
          "tree_id": "8143de1999ca8e21ac4b8cca0a50eb6a7634a100",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/64e274d5e2412e364f088870a71db54174253257"
        },
        "date": 1787752754105,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 544310.1764705882,
            "unit": "ns",
            "range": "± 11158.982437006152"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1492821.9333333333,
            "unit": "ns",
            "range": "± 26821.60297613705"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 844850.7142857143,
            "unit": "ns",
            "range": "± 10521.021253651199"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3576006.2258064514,
            "unit": "ns",
            "range": "± 336435.73121965973"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 727017.3846153846,
            "unit": "ns",
            "range": "± 17995.167907695493"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2162441.4324324327,
            "unit": "ns",
            "range": "± 72078.89577459957"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1646736.2142857143,
            "unit": "ns",
            "range": "± 9829.558892822837"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10714418.05,
            "unit": "ns",
            "range": "± 972491.4523921976"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3426117.9285714286,
            "unit": "ns",
            "range": "± 28223.418934975278"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 18540670.14,
            "unit": "ns",
            "range": "± 4875661.605648033"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2624198.6428571427,
            "unit": "ns",
            "range": "± 22427.786236675744"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16814844.057142857,
            "unit": "ns",
            "range": "± 550528.12244324"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6667634.214285715,
            "unit": "ns",
            "range": "± 47147.05395344454"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 24903037.14,
            "unit": "ns",
            "range": "± 15308367.792772377"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 18044470.289473683,
            "unit": "ns",
            "range": "± 388543.4912090965"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21958731.74698795,
            "unit": "ns",
            "range": "± 4163996.1209121267"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13159682.28125,
            "unit": "ns",
            "range": "± 401471.03037368145"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21198355.722891565,
            "unit": "ns",
            "range": "± 6326784.407571239"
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
          "id": "a5f244c10e2ab56956d1540d0dd2a053a82ab86c",
          "message": "Merge pull request #265 from Chris-Wolfgang/chore/baseline-0.3.0\n\nchore(pack): advance PackageValidation baseline to 0.3.0",
          "timestamp": "2026-08-26T21:44:24-04:00",
          "tree_id": "3b916424ebf93ab8d58443b4591e553e8ee3674a",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/a5f244c10e2ab56956d1540d0dd2a053a82ab86c"
        },
        "date": 1787795210866,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 796494.1354166666,
            "unit": "ns",
            "range": "± 192337.5751450734"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1946732.1979166667,
            "unit": "ns",
            "range": "± 301131.3704812015"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 1057944.2395833333,
            "unit": "ns",
            "range": "± 155626.1687952217"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3944450.1458333335,
            "unit": "ns",
            "range": "± 484442.81681607594"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 911761.4731182796,
            "unit": "ns",
            "range": "± 118897.36429206416"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2428439.112244898,
            "unit": "ns",
            "range": "± 331154.71563951235"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 2139242.8865979384,
            "unit": "ns",
            "range": "± 263485.18342067464"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 12761183.06,
            "unit": "ns",
            "range": "± 932470.1769592419"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 4146856.0210526315,
            "unit": "ns",
            "range": "± 342741.1506725135"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 18780407.65,
            "unit": "ns",
            "range": "± 5214132.653162459"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 3511924.9591836734,
            "unit": "ns",
            "range": "± 374348.48093647556"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15510714.48,
            "unit": "ns",
            "range": "± 2308959.373063937"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8725160.262626262,
            "unit": "ns",
            "range": "± 777088.2784392423"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 28868846.94,
            "unit": "ns",
            "range": "± 15608293.02942451"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 16374036.914141415,
            "unit": "ns",
            "range": "± 2992969.099160486"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22433872.1125,
            "unit": "ns",
            "range": "± 3655288.145760527"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13544653.805555556,
            "unit": "ns",
            "range": "± 451761.64227703837"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23286139.23255814,
            "unit": "ns",
            "range": "± 6798319.13707194"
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
          "id": "7125c566ec18533d424d4abd8359f7a37fb34b88",
          "message": "Merge pull request #267 from Chris-Wolfgang/docs/third-party-notices-266\n\ndocs: add THIRD-PARTY-NOTICES.md for shipped dependencies",
          "timestamp": "2026-08-27T08:06:54-04:00",
          "tree_id": "681de2f8e0bf87aa3c78127a594d906a14484966",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/7125c566ec18533d424d4abd8359f7a37fb34b88"
        },
        "date": 1787832522302,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 557727.5714285715,
            "unit": "ns",
            "range": "± 16002.638244129834"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1484151.9,
            "unit": "ns",
            "range": "± 18685.529687052338"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 850116.1333333333,
            "unit": "ns",
            "range": "± 8233.485669305963"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2953801.7333333334,
            "unit": "ns",
            "range": "± 18650.969605077476"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 718493.75,
            "unit": "ns",
            "range": "± 18606.82981023249"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1796047.8666666667,
            "unit": "ns",
            "range": "± 32862.042482533085"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1654899.6470588236,
            "unit": "ns",
            "range": "± 32646.99170662815"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11349128.346938776,
            "unit": "ns",
            "range": "± 1063267.2420567446"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3432612,
            "unit": "ns",
            "range": "± 22661.70841546798"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 17622533.545454547,
            "unit": "ns",
            "range": "± 3917272.009830464"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2642182.8666666667,
            "unit": "ns",
            "range": "± 22537.519276171668"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16983148.8,
            "unit": "ns",
            "range": "± 446394.0992950251"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8176959.358823529,
            "unit": "ns",
            "range": "± 793732.2829413962"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 27488957.09,
            "unit": "ns",
            "range": "± 15461335.230481159"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 15278347.010101011,
            "unit": "ns",
            "range": "± 3330381.390950946"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22735880.34939759,
            "unit": "ns",
            "range": "± 5680393.8001059815"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 12886736.844827587,
            "unit": "ns",
            "range": "± 367800.67542316177"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22345783.364705883,
            "unit": "ns",
            "range": "± 7398900.2044042805"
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
          "id": "252263a172327a952d0d8980b2fd1bacc97e1209",
          "message": "Merge pull request #268 from Chris-Wolfgang/protected/npgsql-integration-workflow\n\nci: wire Npgsql bulk-writer integration tests into integration.yaml",
          "timestamp": "2026-08-29T18:47:47-04:00",
          "tree_id": "d6a9b46e88d173a805273059adc562c151fadd05",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/252263a172327a952d0d8980b2fd1bacc97e1209"
        },
        "date": 1788043765901,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 617565.414893617,
            "unit": "ns",
            "range": "± 45909.94554077792"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1529267.9333333333,
            "unit": "ns",
            "range": "± 21210.445551549317"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 844663.5714285715,
            "unit": "ns",
            "range": "± 3382.741075934306"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2959503.8666666667,
            "unit": "ns",
            "range": "± 21531.93118824315"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 701414.1428571428,
            "unit": "ns",
            "range": "± 11121.588921186942"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1827585.3333333333,
            "unit": "ns",
            "range": "± 24537.612524943055"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1675663.5666666667,
            "unit": "ns",
            "range": "± 22692.335809590826"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10715265.8125,
            "unit": "ns",
            "range": "± 661777.4654453789"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3507189.8571428573,
            "unit": "ns",
            "range": "± 27306.990417662833"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 23004220.57843137,
            "unit": "ns",
            "range": "± 928343.4288700244"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2666556.285714286,
            "unit": "ns",
            "range": "± 23373.730380751975"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 18120522.745762713,
            "unit": "ns",
            "range": "± 801247.6831911118"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 7891222.180851064,
            "unit": "ns",
            "range": "± 554800.4572084919"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26639454.6,
            "unit": "ns",
            "range": "± 15711641.605235372"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 15556255.944444444,
            "unit": "ns",
            "range": "± 2870028.496168857"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 26241254.55952381,
            "unit": "ns",
            "range": "± 10069542.65768423"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 12670002.846153846,
            "unit": "ns",
            "range": "± 166738.55758284492"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21315868.23809524,
            "unit": "ns",
            "range": "± 6208383.250813524"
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
          "id": "3000d0847a06d93628dccd9057cb1190cf7e209c",
          "message": "Merge pull request #269 from Chris-Wolfgang/feat/npgsql-bulk-writer-248\n\nfeat: PostgreSQL COPY-protocol bulk writer (Wolfgang.AuditTrail.EntityFrameworkCore.Npgsql)",
          "timestamp": "2026-08-29T19:21:54-04:00",
          "tree_id": "1cb54584cfd72e2489951060322cca17fee99eec",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/3000d0847a06d93628dccd9057cb1190cf7e209c"
        },
        "date": 1788045832899,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 713757.8020833334,
            "unit": "ns",
            "range": "± 128325.86694633642"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1613596.4285714286,
            "unit": "ns",
            "range": "± 27840.70149070432"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 1068587,
            "unit": "ns",
            "range": "± 107595.15756500859"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3054454.6153846155,
            "unit": "ns",
            "range": "± 23255.833080249144"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 739275.1470588235,
            "unit": "ns",
            "range": "± 23564.710445317545"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2121391.7435897435,
            "unit": "ns",
            "range": "± 177683.9911680676"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1675276.6,
            "unit": "ns",
            "range": "± 15417.31446319828"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11386962.285714285,
            "unit": "ns",
            "range": "± 1226995.3403599355"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3460741,
            "unit": "ns",
            "range": "± 24707.063726796838"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 20086951.8,
            "unit": "ns",
            "range": "± 4709276.394706153"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2652257.566666667,
            "unit": "ns",
            "range": "± 24617.6211873489"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16200792.41919192,
            "unit": "ns",
            "range": "± 2981355.119663498"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 7852566.778947368,
            "unit": "ns",
            "range": "± 448342.88431127917"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 25201208.98,
            "unit": "ns",
            "range": "± 16396511.224100277"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 14956060.52020202,
            "unit": "ns",
            "range": "± 3275182.6227326524"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 24975684.475903615,
            "unit": "ns",
            "range": "± 10549088.593069047"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 12867768.26923077,
            "unit": "ns",
            "range": "± 154236.69803376554"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23772467.139534883,
            "unit": "ns",
            "range": "± 10832534.319327818"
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
          "id": "dcf7a63460f9098f09be9f5beb099ee68d003061",
          "message": "Merge pull request #293 from Chris-Wolfgang/protected/wire-provider-benchmarks-into-ci\n\nci: wire ProviderSaveChangesBenchmarks into the main-push trend chart",
          "timestamp": "2026-09-15T12:15:02-04:00",
          "tree_id": "bb15e0c4770c741b818500ac7347a19bce531873",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/dcf7a63460f9098f09be9f5beb099ee68d003061"
        },
        "date": 1789489459768,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 538107.3,
            "unit": "ns",
            "range": "± 9810.678695031393"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1329803.2142857143,
            "unit": "ns",
            "range": "± 16199.214118775457"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 804616.5,
            "unit": "ns",
            "range": "± 12877.210165786926"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2576747.8571428573,
            "unit": "ns",
            "range": "± 29266.646885824834"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 738321.5,
            "unit": "ns",
            "range": "± 55730.85189561514"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1555469.3666666667,
            "unit": "ns",
            "range": "± 25985.629533776293"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1276223.5,
            "unit": "ns",
            "range": "± 18119.070336144563"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 8822664.275510205,
            "unit": "ns",
            "range": "± 887831.3371198823"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2396441.6333333333,
            "unit": "ns",
            "range": "± 33404.89599886876"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 18942788.42,
            "unit": "ns",
            "range": "± 4827902.571972465"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1854341.7307692308,
            "unit": "ns",
            "range": "± 24128.46283663703"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 14760240.5,
            "unit": "ns",
            "range": "± 2679037.819372757"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 4857858.071428572,
            "unit": "ns",
            "range": "± 29901.931233525796"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26879655.44,
            "unit": "ns",
            "range": "± 15807191.111118307"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 12093659.09574468,
            "unit": "ns",
            "range": "± 1593428.3109646165"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21776951.056818184,
            "unit": "ns",
            "range": "± 8455463.485209394"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 9496928.79,
            "unit": "ns",
            "range": "± 1788942.7686353049"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21788783.133333333,
            "unit": "ns",
            "range": "± 11151783.342535274"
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
        "date": 1789490283736,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 675386.686746988,
            "unit": "ns",
            "range": "± 63765.96827881487"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1274939.7333333334,
            "unit": "ns",
            "range": "± 18864.089287270013"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 869360.5786516854,
            "unit": "ns",
            "range": "± 80479.31956610525"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2285842.153846154,
            "unit": "ns",
            "range": "± 35556.05330049572"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 809652.9942528736,
            "unit": "ns",
            "range": "± 54369.72874612576"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1450491.6666666667,
            "unit": "ns",
            "range": "± 26480.508793306464"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1101307.6315789474,
            "unit": "ns",
            "range": "± 24220.52254049245"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7393541.231958763,
            "unit": "ns",
            "range": "± 1228020.9659102976"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1960733.142857143,
            "unit": "ns",
            "range": "± 26750.01315271321"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 15047900.641414141,
            "unit": "ns",
            "range": "± 2754209.590925802"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2135724.8411764707,
            "unit": "ns",
            "range": "± 357100.0277620821"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 11906606.545454545,
            "unit": "ns",
            "range": "± 1710273.2189006954"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3265319.8,
            "unit": "ns",
            "range": "± 21687.976353599377"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 20759289.86,
            "unit": "ns",
            "range": "± 9513441.206753327"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 7020500.928571428,
            "unit": "ns",
            "range": "± 48740.36478464907"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 19913905.258426968,
            "unit": "ns",
            "range": "± 10081095.90738957"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7632942.313131313,
            "unit": "ns",
            "range": "± 1175884.3828839639"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 24752270.36868687,
            "unit": "ns",
            "range": "± 15149242.099330716"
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
        "date": 1789503781385,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 621985.1958762887,
            "unit": "ns",
            "range": "± 56047.15387169525"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1521767.9285714286,
            "unit": "ns",
            "range": "± 19897.39130065619"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 835650,
            "unit": "ns",
            "range": "± 12661.953809966071"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2931686.3076923075,
            "unit": "ns",
            "range": "± 9422.475580446075"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 713126.7272727273,
            "unit": "ns",
            "range": "± 17134.63667526996"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1781275.2307692308,
            "unit": "ns",
            "range": "± 17511.695901852978"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1620271.6666666667,
            "unit": "ns",
            "range": "± 20377.14741941033"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10392707.715789475,
            "unit": "ns",
            "range": "± 642587.8308403445"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3448718.4,
            "unit": "ns",
            "range": "± 35876.681049315106"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 20409328.9,
            "unit": "ns",
            "range": "± 5397980.019294308"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2636658.466666667,
            "unit": "ns",
            "range": "± 22810.239442178678"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15551641.237113401,
            "unit": "ns",
            "range": "± 2504383.1802410646"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8121953.857142857,
            "unit": "ns",
            "range": "± 572878.5163270053"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 28292115.47,
            "unit": "ns",
            "range": "± 16017029.196305372"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 14715568.252525253,
            "unit": "ns",
            "range": "± 2667032.4935109075"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21787102.179012347,
            "unit": "ns",
            "range": "± 3781363.771449852"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 12955842,
            "unit": "ns",
            "range": "± 512724.64500942576"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21688797.921686746,
            "unit": "ns",
            "range": "± 6068986.854994045"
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
        "date": 1789513235329,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 597298.6543209876,
            "unit": "ns",
            "range": "± 37548.187036513664"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1483227.0666666667,
            "unit": "ns",
            "range": "± 16666.88249393589"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 824368.1111111111,
            "unit": "ns",
            "range": "± 17285.273674904307"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2862889.933333333,
            "unit": "ns",
            "range": "± 21032.582609121586"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 715495.8571428572,
            "unit": "ns",
            "range": "± 17030.316401305394"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1783327.2857142857,
            "unit": "ns",
            "range": "± 20998.892143592762"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1637658.9285714286,
            "unit": "ns",
            "range": "± 25258.175786691892"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11120817.863636363,
            "unit": "ns",
            "range": "± 1067939.7003040856"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3377748.1666666665,
            "unit": "ns",
            "range": "± 17884.420479254786"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 22509334.627906978,
            "unit": "ns",
            "range": "± 833837.0268084544"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2607707.6428571427,
            "unit": "ns",
            "range": "± 18365.298010554674"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16990173,
            "unit": "ns",
            "range": "± 360568.9490244387"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6649776,
            "unit": "ns",
            "range": "± 48759.92352624965"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 23564980.666666668,
            "unit": "ns",
            "range": "± 14262189.103532992"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 16937490.233333334,
            "unit": "ns",
            "range": "± 258603.57022821813"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22438668.277777776,
            "unit": "ns",
            "range": "± 5147769.010297067"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13361186.733333332,
            "unit": "ns",
            "range": "± 246064.1141002154"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 20745165.872093022,
            "unit": "ns",
            "range": "± 6724790.3311022725"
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
        "date": 1789524321729,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 636623.21875,
            "unit": "ns",
            "range": "± 79932.73869687703"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1638509.1894736842,
            "unit": "ns",
            "range": "± 184790.2803486304"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 800803.6764705882,
            "unit": "ns",
            "range": "± 15934.971741563011"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2632537.761904762,
            "unit": "ns",
            "range": "± 60321.590038646"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 643228.380952381,
            "unit": "ns",
            "range": "± 14513.625692693715"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1939342.7765957448,
            "unit": "ns",
            "range": "± 168059.1908734567"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1277838.7857142857,
            "unit": "ns",
            "range": "± 18327.446068999576"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 6876476.857142857,
            "unit": "ns",
            "range": "± 48837.47598980669"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2383313.1428571427,
            "unit": "ns",
            "range": "± 30961.183394837983"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 18336479.214285713,
            "unit": "ns",
            "range": "± 2657764.2477243803"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1876515.9285714286,
            "unit": "ns",
            "range": "± 16802.094125272168"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 13441986.015151516,
            "unit": "ns",
            "range": "± 1956777.3627958894"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6904961.204081632,
            "unit": "ns",
            "range": "± 902102.8086559013"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 23708594.06,
            "unit": "ns",
            "range": "± 11793413.255871037"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 12337811.826530613,
            "unit": "ns",
            "range": "± 1447746.0211477976"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21232368.27108434,
            "unit": "ns",
            "range": "± 7658701.51890681"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 9735039.642857144,
            "unit": "ns",
            "range": "± 143752.59526479038"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 27479635.060606062,
            "unit": "ns",
            "range": "± 17653981.154548973"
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
        "date": 1789526067439,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 554813.4375,
            "unit": "ns",
            "range": "± 17222.314358614392"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1511698,
            "unit": "ns",
            "range": "± 19278.622788347322"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 842470.8571428572,
            "unit": "ns",
            "range": "± 11017.271356005902"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2918660.846153846,
            "unit": "ns",
            "range": "± 16329.816098403935"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 726148.6363636364,
            "unit": "ns",
            "range": "± 17251.5994104493"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1806742.4666666666,
            "unit": "ns",
            "range": "± 20750.34684345805"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1669861.9166666667,
            "unit": "ns",
            "range": "± 11099.011614130604"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11359016.122448979,
            "unit": "ns",
            "range": "± 887986.7940644684"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3430047.9285714286,
            "unit": "ns",
            "range": "± 21418.342619619954"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 24838705.51612903,
            "unit": "ns",
            "range": "± 728506.2007109651"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2612908.5,
            "unit": "ns",
            "range": "± 25478.96635915141"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16019516.04040404,
            "unit": "ns",
            "range": "± 3114048.7365544136"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6691934.5,
            "unit": "ns",
            "range": "± 27821.76152680749"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 25038771.75,
            "unit": "ns",
            "range": "± 14037280.452543382"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 17637685.723404255,
            "unit": "ns",
            "range": "± 675208.9940536835"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 24224530.747126438,
            "unit": "ns",
            "range": "± 8548052.756583823"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13052415.78,
            "unit": "ns",
            "range": "± 337441.29442560335"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23918085.931818184,
            "unit": "ns",
            "range": "± 11365975.679086141"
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
        "date": 1789570602364,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 565423.3928571428,
            "unit": "ns",
            "range": "± 15844.146631156149"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1539335.2857142857,
            "unit": "ns",
            "range": "± 22752.279346266594"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 881176.4,
            "unit": "ns",
            "range": "± 16473.335388699263"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3003417.566666667,
            "unit": "ns",
            "range": "± 40267.6911280117"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 834128.3076923077,
            "unit": "ns",
            "range": "± 72305.98874669793"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1877408.4736842106,
            "unit": "ns",
            "range": "± 37837.7611981124"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1633049.4,
            "unit": "ns",
            "range": "± 19590.119356451098"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10928727.278350515,
            "unit": "ns",
            "range": "± 836581.1024409949"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3409658.6333333333,
            "unit": "ns",
            "range": "± 24845.857561793924"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 18665682.98,
            "unit": "ns",
            "range": "± 5592277.87440226"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2637233.75,
            "unit": "ns",
            "range": "± 25268.570280542728"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16093921.606060605,
            "unit": "ns",
            "range": "± 2669965.208158709"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8446748.712121213,
            "unit": "ns",
            "range": "± 604392.8999003078"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 25584956.23,
            "unit": "ns",
            "range": "± 14550475.808438977"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 16308846.166666666,
            "unit": "ns",
            "range": "± 2601487.167358686"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21015972.95,
            "unit": "ns",
            "range": "± 2876451.1045379275"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13186169.07142857,
            "unit": "ns",
            "range": "± 128291.56977802512"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21686519.416666668,
            "unit": "ns",
            "range": "± 6130062.566914159"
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
        "date": 1789572183916,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 419998.6666666667,
            "unit": "ns",
            "range": "± 45419.23772881561"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 814870.0666666667,
            "unit": "ns",
            "range": "± 10880.999195627122"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 536745.1860465116,
            "unit": "ns",
            "range": "± 51426.64900899524"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1586912.9375,
            "unit": "ns",
            "range": "± 29111.143506611006"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 488292.20967741933,
            "unit": "ns",
            "range": "± 14845.119427370842"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 969961.375,
            "unit": "ns",
            "range": "± 17972.98485273569"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 643407.3846153846,
            "unit": "ns",
            "range": "± 8065.718293477871"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 4426153.918367347,
            "unit": "ns",
            "range": "± 880183.0061437221"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1122302.0384615385,
            "unit": "ns",
            "range": "± 10472.719724880324"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 10813770.363636363,
            "unit": "ns",
            "range": "± 2422728.774872821"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 961289.2666666667,
            "unit": "ns",
            "range": "± 12312.988400562268"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 6703121.556701031,
            "unit": "ns",
            "range": "± 1209843.6509212232"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 2018035.5333333334,
            "unit": "ns",
            "range": "± 17094.449365914348"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 18389335.64,
            "unit": "ns",
            "range": "± 4190232.9138122844"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 6288994.989361702,
            "unit": "ns",
            "range": "± 898340.1336577387"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20678751.01,
            "unit": "ns",
            "range": "± 10968748.260663355"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 3009048.7666666666,
            "unit": "ns",
            "range": "± 16062.617770403902"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 19040411.8,
            "unit": "ns",
            "range": "± 11361836.081249157"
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
        "date": 1789573182089,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 707505.4468085107,
            "unit": "ns",
            "range": "± 83736.40838164979"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1896897.5824175824,
            "unit": "ns",
            "range": "± 200264.19739678694"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 1014795.5531914893,
            "unit": "ns",
            "range": "± 88811.14998612143"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2817466.0714285714,
            "unit": "ns",
            "range": "± 48120.73671140491"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 810367.7272727273,
            "unit": "ns",
            "range": "± 44787.60000543236"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2140340.8842105265,
            "unit": "ns",
            "range": "± 230942.18786255084"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 2104486.64893617,
            "unit": "ns",
            "range": "± 533556.7266129579"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 8822713.07142857,
            "unit": "ns",
            "range": "± 793356.1010393444"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2826810.8571428573,
            "unit": "ns",
            "range": "± 36658.67104237968"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 18551565.06,
            "unit": "ns",
            "range": "± 4955133.50310691"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2711970.4468085105,
            "unit": "ns",
            "range": "± 228984.57574225983"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 14489252.338709677,
            "unit": "ns",
            "range": "± 438151.0493176295"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 5332806.642857143,
            "unit": "ns",
            "range": "± 62319.22234580367"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 41176076.583333336,
            "unit": "ns",
            "range": "± 1052571.8897931334"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 12844664.226804124,
            "unit": "ns",
            "range": "± 1751698.7901589186"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20645481.575,
            "unit": "ns",
            "range": "± 7690060.823919388"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 9825127.797979798,
            "unit": "ns",
            "range": "± 1333105.7516182016"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 26100580.28,
            "unit": "ns",
            "range": "± 16218882.352337392"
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
        "date": 1789610103958,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 423330.1875,
            "unit": "ns",
            "range": "± 6892.4203413967725"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1039306.3888888889,
            "unit": "ns",
            "range": "± 16679.567489416113"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 625641.1875,
            "unit": "ns",
            "range": "± 11566.706046342666"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2063091.4666666666,
            "unit": "ns",
            "range": "± 38473.294264364486"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 615183.9523809524,
            "unit": "ns",
            "range": "± 61712.68285025386"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1455855.3617021276,
            "unit": "ns",
            "range": "± 150771.48016440158"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1013990.8888888889,
            "unit": "ns",
            "range": "± 21211.683747375944"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7544124.051020408,
            "unit": "ns",
            "range": "± 1042084.5009577946"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2514159.6,
            "unit": "ns",
            "range": "± 315214.578568628"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 15907022.2,
            "unit": "ns",
            "range": "± 2929365.780089632"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1573077.3076923077,
            "unit": "ns",
            "range": "± 18752.307881896453"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 12322395.826530613,
            "unit": "ns",
            "range": "± 1629239.7617175134"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3888097.6153846155,
            "unit": "ns",
            "range": "± 59557.48599957644"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 32529884.4,
            "unit": "ns",
            "range": "± 1038766.0846178818"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 10624138.404040404,
            "unit": "ns",
            "range": "± 1117499.4468792854"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 17815926.647058822,
            "unit": "ns",
            "range": "± 8911850.792688105"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7476559.989583333,
            "unit": "ns",
            "range": "± 1073767.0814627348"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 20098782.260869566,
            "unit": "ns",
            "range": "± 14224239.395611888"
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
        "date": 1789693333297,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 538577.5476190476,
            "unit": "ns",
            "range": "± 12386.856528095377"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1342031.7222222222,
            "unit": "ns",
            "range": "± 27742.199570977566"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 794132.15,
            "unit": "ns",
            "range": "± 14808.217612901717"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2582264.7333333334,
            "unit": "ns",
            "range": "± 42673.349231553126"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 731443.3294117647,
            "unit": "ns",
            "range": "± 63555.80853983448"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1566012.2857142857,
            "unit": "ns",
            "range": "± 21524.04336185135"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1268899.8076923077,
            "unit": "ns",
            "range": "± 10880.596945822224"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 8852693.257894738,
            "unit": "ns",
            "range": "± 766988.0530692457"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2367139.6666666665,
            "unit": "ns",
            "range": "± 18230.190601882154"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 15594320.081967212,
            "unit": "ns",
            "range": "± 606793.9390495286"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1868581.5,
            "unit": "ns",
            "range": "± 20536.943843305336"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 13057029.483870968,
            "unit": "ns",
            "range": "± 1296971.8016878662"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 4841662.416666667,
            "unit": "ns",
            "range": "± 31837.593426235006"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 22593880.23,
            "unit": "ns",
            "range": "± 12172529.917653218"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 13944750.670103094,
            "unit": "ns",
            "range": "± 1668364.9952563697"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 19627241.30487805,
            "unit": "ns",
            "range": "± 5225131.509370068"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 9441513.714285715,
            "unit": "ns",
            "range": "± 167147.25289635095"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 18964057.925287355,
            "unit": "ns",
            "range": "± 7930667.931469317"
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
        "date": 1789824281424,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 548114.2352941176,
            "unit": "ns",
            "range": "± 10775.420882321789"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1507356.9333333333,
            "unit": "ns",
            "range": "± 20617.39607178735"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 845441.3846153846,
            "unit": "ns",
            "range": "± 11100.931031062675"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2946243.6428571427,
            "unit": "ns",
            "range": "± 16920.825978235054"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 708857.625,
            "unit": "ns",
            "range": "± 13123.026047752859"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1807738.1176470588,
            "unit": "ns",
            "range": "± 36282.645501813866"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1666992,
            "unit": "ns",
            "range": "± 13073.90145407136"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10664119.5,
            "unit": "ns",
            "range": "± 425877.35219580075"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3401813.6666666665,
            "unit": "ns",
            "range": "± 42821.951209408384"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 19692857.833333332,
            "unit": "ns",
            "range": "± 5588957.499452051"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2610693.2,
            "unit": "ns",
            "range": "± 22591.442792728907"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 18884182,
            "unit": "ns",
            "range": "± 832187.1683981162"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6780083.714285715,
            "unit": "ns",
            "range": "± 21597.312042255384"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 24833478.71,
            "unit": "ns",
            "range": "± 15785384.613112126"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 17484971.70588235,
            "unit": "ns",
            "range": "± 708089.7651057327"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20924491.575,
            "unit": "ns",
            "range": "± 2479606.579046493"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13093056.764705881,
            "unit": "ns",
            "range": "± 259214.44204956284"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23421641.465116277,
            "unit": "ns",
            "range": "± 8520955.42930068"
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
        "date": 1789840573958,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 753798.42,
            "unit": "ns",
            "range": "± 177336.79460401862"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1560605.0294117648,
            "unit": "ns",
            "range": "± 31726.626205597495"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 860996.0666666667,
            "unit": "ns",
            "range": "± 15262.979649496765"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2998241.714285714,
            "unit": "ns",
            "range": "± 36603.24915470372"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 714551.875,
            "unit": "ns",
            "range": "± 14004.185626090508"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1781003.7142857143,
            "unit": "ns",
            "range": "± 20538.350013042473"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1669659.8666666667,
            "unit": "ns",
            "range": "± 17520.153757751046"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11597526.93877551,
            "unit": "ns",
            "range": "± 1260531.4162612136"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3487435.7333333334,
            "unit": "ns",
            "range": "± 53389.00863536114"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 23185178.270833332,
            "unit": "ns",
            "range": "± 903473.2426050873"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2709116.4,
            "unit": "ns",
            "range": "± 26684.493897071705"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16849008.18,
            "unit": "ns",
            "range": "± 3343380.1792943478"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 7832270.444444444,
            "unit": "ns",
            "range": "± 619461.3167419395"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 23834590.51,
            "unit": "ns",
            "range": "± 15628227.87945006"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 17185106.146464646,
            "unit": "ns",
            "range": "± 2668065.2068362017"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21405674.615384616,
            "unit": "ns",
            "range": "± 2082624.5451995214"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13173559.368421054,
            "unit": "ns",
            "range": "± 291594.21783880313"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22217622.837349396,
            "unit": "ns",
            "range": "± 7367873.19035277"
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
        "date": 1790096411552,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 700215.8265306122,
            "unit": "ns",
            "range": "± 165128.14566093223"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1969100.3020833333,
            "unit": "ns",
            "range": "± 501418.09958461276"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 923164.8965517242,
            "unit": "ns",
            "range": "± 57319.38013914392"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3582926.11627907,
            "unit": "ns",
            "range": "± 377687.49304011586"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 808213.2954545454,
            "unit": "ns",
            "range": "± 83057.25669918589"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1960329.2470588235,
            "unit": "ns",
            "range": "± 263086.67652414774"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1732601.051020408,
            "unit": "ns",
            "range": "± 309286.8346311763"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 9005835.959183674,
            "unit": "ns",
            "range": "± 799289.9506586939"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3412985.275510204,
            "unit": "ns",
            "range": "± 416993.251938565"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 18221973.93,
            "unit": "ns",
            "range": "± 4019993.2694428284"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2001130.4666666666,
            "unit": "ns",
            "range": "± 34678.82708279067"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 12935581.139784947,
            "unit": "ns",
            "range": "± 1180307.9528118148"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6929705.888888889,
            "unit": "ns",
            "range": "± 931222.3772949263"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 25798259.83,
            "unit": "ns",
            "range": "± 15418667.936101"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 12575791.26923077,
            "unit": "ns",
            "range": "± 159402.24448030515"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 23038039.129411764,
            "unit": "ns",
            "range": "± 10334046.694754928"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 9118297.765306123,
            "unit": "ns",
            "range": "± 1866786.0170042382"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 24380870.10824742,
            "unit": "ns",
            "range": "± 15356638.354282022"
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
        "date": 1790098101620,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 674995.5217391305,
            "unit": "ns",
            "range": "± 54692.84348638217"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1285807.9736842106,
            "unit": "ns",
            "range": "± 23628.309730228324"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 771830.5384615385,
            "unit": "ns",
            "range": "± 7064.517152825387"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2339133.6666666665,
            "unit": "ns",
            "range": "± 45354.97842834118"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 713535.1176470588,
            "unit": "ns",
            "range": "± 14232.08313056434"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1477689.0666666667,
            "unit": "ns",
            "range": "± 27286.861049300078"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1516005.224489796,
            "unit": "ns",
            "range": "± 224536.9718727615"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7690950.611111111,
            "unit": "ns",
            "range": "± 1311101.450170848"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1984642.6333333333,
            "unit": "ns",
            "range": "± 33960.63897864843"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 15159238.649484536,
            "unit": "ns",
            "range": "± 2945499.571435934"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1646298,
            "unit": "ns",
            "range": "± 28681.557715716906"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 12506645.9,
            "unit": "ns",
            "range": "± 1173044.1984094635"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 5096522.8877551025,
            "unit": "ns",
            "range": "± 744213.7138654182"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 21890556.66,
            "unit": "ns",
            "range": "± 9326282.92999471"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 7206928.583333333,
            "unit": "ns",
            "range": "± 63691.056732634745"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20058043.411111113,
            "unit": "ns",
            "range": "± 10918711.914080633"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 8249406.7,
            "unit": "ns",
            "range": "± 1258184.497399127"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 48365415.8125,
            "unit": "ns",
            "range": "± 930762.5191023912"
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
        "date": 1790175488528,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 574016.7666666667,
            "unit": "ns",
            "range": "± 16759.97109480952"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1523864.7333333334,
            "unit": "ns",
            "range": "± 27417.351141897267"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 849718.2666666667,
            "unit": "ns",
            "range": "± 15594.260580953067"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3007059,
            "unit": "ns",
            "range": "± 32493.833963794834"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 716911.1481481482,
            "unit": "ns",
            "range": "± 20063.403915325925"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1838520.9666666666,
            "unit": "ns",
            "range": "± 28173.140960006236"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1677634.1153846155,
            "unit": "ns",
            "range": "± 11427.51301711839"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10919920.583333334,
            "unit": "ns",
            "range": "± 650802.0331433915"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3511635.769230769,
            "unit": "ns",
            "range": "± 48913.14546750843"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 17213203.056818184,
            "unit": "ns",
            "range": "± 2742069.986768459"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2625211.8846153845,
            "unit": "ns",
            "range": "± 26925.62037520665"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16087504.22,
            "unit": "ns",
            "range": "± 2057564.5130733054"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8590242.087628866,
            "unit": "ns",
            "range": "± 677861.3424465453"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 45960992.63333333,
            "unit": "ns",
            "range": "± 807920.0558754796"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 17113812.146464646,
            "unit": "ns",
            "range": "± 2856952.1472864966"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20744728.61728395,
            "unit": "ns",
            "range": "± 2010363.5338613424"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13201121.583333334,
            "unit": "ns",
            "range": "± 68495.48063320851"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23158568.36781609,
            "unit": "ns",
            "range": "± 6870365.452093178"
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
        "date": 1790208789544,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 570360.5,
            "unit": "ns",
            "range": "± 15621.359705864275"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1521262.1,
            "unit": "ns",
            "range": "± 19790.62476383343"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 865494.5,
            "unit": "ns",
            "range": "± 13195.877239326857"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2994446,
            "unit": "ns",
            "range": "± 21603.644503493695"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 731393.1666666666,
            "unit": "ns",
            "range": "± 18734.494701222793"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1801636.4,
            "unit": "ns",
            "range": "± 30383.577161260746"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1705845.2,
            "unit": "ns",
            "range": "± 16331.66965132469"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 9028343.76923077,
            "unit": "ns",
            "range": "± 83518.58704120283"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3597381.066666667,
            "unit": "ns",
            "range": "± 47860.26535576051"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 23911265.785714287,
            "unit": "ns",
            "range": "± 560096.08277171"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2670178.214285714,
            "unit": "ns",
            "range": "± 18097.960833617824"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15382853.016483517,
            "unit": "ns",
            "range": "± 1373724.1091112741"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8099597.47368421,
            "unit": "ns",
            "range": "± 599763.1162447325"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 25866598.262626264,
            "unit": "ns",
            "range": "± 14605752.222075505"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 17697585.807692308,
            "unit": "ns",
            "range": "± 136583.66645295025"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20888877.897435896,
            "unit": "ns",
            "range": "± 1976113.29771236"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11635521.07,
            "unit": "ns",
            "range": "± 2941455.7755958433"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21049579.75,
            "unit": "ns",
            "range": "± 5447282.096687636"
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
        "date": 1790211697277,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 605260.152631579,
            "unit": "ns",
            "range": "± 64810.94252660243"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1352533.6333333333,
            "unit": "ns",
            "range": "± 18923.80529109402"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 791211.9230769231,
            "unit": "ns",
            "range": "± 12515.860574097827"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2605649,
            "unit": "ns",
            "range": "± 40041.66278301354"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 671351.7307692308,
            "unit": "ns",
            "range": "± 18001.321374960655"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1568880.423076923,
            "unit": "ns",
            "range": "± 24425.39039422413"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1275772.7307692308,
            "unit": "ns",
            "range": "± 11343.37756250937"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 9176638.068421053,
            "unit": "ns",
            "range": "± 872040.6093371448"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2394528.3333333335,
            "unit": "ns",
            "range": "± 25198.302920935734"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 17416233.78787879,
            "unit": "ns",
            "range": "± 2924829.3003980774"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1892303.9666666666,
            "unit": "ns",
            "range": "± 21000.503935676898"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 13677676.346153846,
            "unit": "ns",
            "range": "± 1180829.5059946715"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 4859964.714285715,
            "unit": "ns",
            "range": "± 46062.918622965415"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 37854208.38888889,
            "unit": "ns",
            "range": "± 1059878.0982399066"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 12471157.494949495,
            "unit": "ns",
            "range": "± 1224036.7753967112"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21082262.91764706,
            "unit": "ns",
            "range": "± 7310946.112388285"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 9612013.93,
            "unit": "ns",
            "range": "± 1709524.5630769157"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22841570.329545453,
            "unit": "ns",
            "range": "± 12326930.933552383"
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
        "date": 1790214018455,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 606342.126506024,
            "unit": "ns",
            "range": "± 47729.77225311694"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1342636.5384615385,
            "unit": "ns",
            "range": "± 18730.512253252196"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 801982.1470588235,
            "unit": "ns",
            "range": "± 16035.87632443725"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2567187.4,
            "unit": "ns",
            "range": "± 22097.004201604217"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 816429.969072165,
            "unit": "ns",
            "range": "± 163126.2930794505"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1544641.4,
            "unit": "ns",
            "range": "± 25196.44138082088"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1265676.8076923077,
            "unit": "ns",
            "range": "± 15940.235874376804"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 8891773.385416666,
            "unit": "ns",
            "range": "± 824266.544404812"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2376052.1,
            "unit": "ns",
            "range": "± 19334.1724445161"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 16880788.530612245,
            "unit": "ns",
            "range": "± 2640758.858479393"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1873786.5384615385,
            "unit": "ns",
            "range": "± 13306.11501412906"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 12967687.275510205,
            "unit": "ns",
            "range": "± 1388292.8233456744"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 4845923.428571428,
            "unit": "ns",
            "range": "± 27244.618690851414"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 23257631.29,
            "unit": "ns",
            "range": "± 14429560.947586093"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 11900570.75510204,
            "unit": "ns",
            "range": "± 1389929.9443135292"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22002277.547058824,
            "unit": "ns",
            "range": "± 10282523.067786278"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 9437250.23,
            "unit": "ns",
            "range": "± 1694561.34416629"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23204413.833333332,
            "unit": "ns",
            "range": "± 14342822.181057906"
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
        "date": 1790216904352,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 409170.6,
            "unit": "ns",
            "range": "± 10656.49072162126"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1007790.2,
            "unit": "ns",
            "range": "± 14268.665806084124"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 622989.0384615385,
            "unit": "ns",
            "range": "± 16945.863399616483"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1970530.9,
            "unit": "ns",
            "range": "± 22459.191754316158"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 568683.6868131869,
            "unit": "ns",
            "range": "± 47519.51543288109"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1199027.7857142857,
            "unit": "ns",
            "range": "± 20002.842092018866"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 986052.2666666667,
            "unit": "ns",
            "range": "± 13045.24681618704"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7301194.4387755105,
            "unit": "ns",
            "range": "± 946350.4174382355"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1833586.4285714286,
            "unit": "ns",
            "range": "± 26427.42962111754"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 15708106.57,
            "unit": "ns",
            "range": "± 2740032.863166725"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1463573.9333333333,
            "unit": "ns",
            "range": "± 26963.247818536427"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 11471984.525252525,
            "unit": "ns",
            "range": "± 1575260.4374891336"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3767828.5714285714,
            "unit": "ns",
            "range": "± 20975.547814297723"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 19200988.78,
            "unit": "ns",
            "range": "± 9816788.921703996"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 10284920.77173913,
            "unit": "ns",
            "range": "± 949411.5275509794"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 17500614.31395349,
            "unit": "ns",
            "range": "± 8679004.735214336"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 5444886.038461538,
            "unit": "ns",
            "range": "± 25594.22507004065"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21890903.2979798,
            "unit": "ns",
            "range": "± 14591402.378654808"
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
        "date": 1790261474102,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 690801.4791666666,
            "unit": "ns",
            "range": "± 110018.00092903261"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1842460.7325581396,
            "unit": "ns",
            "range": "± 169333.1851992622"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 870411.4,
            "unit": "ns",
            "range": "± 25965.463027472368"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3615307.3988764044,
            "unit": "ns",
            "range": "± 289404.7782205136"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 737718.2,
            "unit": "ns",
            "range": "± 16790.06499501542"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1860210.1153846155,
            "unit": "ns",
            "range": "± 30619.68917090892"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1686516.357142857,
            "unit": "ns",
            "range": "± 21854.276679184095"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10856267.635416666,
            "unit": "ns",
            "range": "± 733657.2660320796"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3502279.875,
            "unit": "ns",
            "range": "± 67315.14299459917"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 23888363.112244897,
            "unit": "ns",
            "range": "± 953008.9287519996"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 3272582.8333333335,
            "unit": "ns",
            "range": "± 264460.96534659073"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16055017.92,
            "unit": "ns",
            "range": "± 2793067.3094887407"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8628858.65625,
            "unit": "ns",
            "range": "± 523195.2212117241"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 27338004.88,
            "unit": "ns",
            "range": "± 16239270.040013988"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 17526196.63207547,
            "unit": "ns",
            "range": "± 726388.2795378007"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21209619.151898734,
            "unit": "ns",
            "range": "± 2220958.906246105"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13086466.833333334,
            "unit": "ns",
            "range": "± 134886.97029218968"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22392271.744186047,
            "unit": "ns",
            "range": "± 7035689.495566567"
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
        "date": 1790275365513,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 538247.8823529412,
            "unit": "ns",
            "range": "± 17139.706467845986"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1050142.8421052631,
            "unit": "ns",
            "range": "± 22447.24442693519"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 705741.6,
            "unit": "ns",
            "range": "± 61274.18363390183"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1835144.625,
            "unit": "ns",
            "range": "± 34303.24477728018"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 654719.9175824176,
            "unit": "ns",
            "range": "± 51631.89799383623"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1614490.8936170214,
            "unit": "ns",
            "range": "± 239990.77667418125"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 885674.5666666667,
            "unit": "ns",
            "range": "± 16107.04424630357"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 5546240.026881721,
            "unit": "ns",
            "range": "± 910854.454084181"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1493602.6,
            "unit": "ns",
            "range": "± 15664.739552802748"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 10388064.424242424,
            "unit": "ns",
            "range": "± 1927484.2381893692"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1270609.6538461538,
            "unit": "ns",
            "range": "± 19054.440002469037"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 8852366.235294119,
            "unit": "ns",
            "range": "± 264385.80863144016"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 2470248.714285714,
            "unit": "ns",
            "range": "± 26666.883355804588"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 19185494.41836735,
            "unit": "ns",
            "range": "± 4721521.738161278"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 5360052.357142857,
            "unit": "ns",
            "range": "± 36606.42393100538"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22346368.01,
            "unit": "ns",
            "range": "± 12938440.054328619"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 6235424.36,
            "unit": "ns",
            "range": "± 991285.3610430108"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 19874769.05,
            "unit": "ns",
            "range": "± 10985247.569809109"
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
        "date": 1790295547076,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 714333.5393258428,
            "unit": "ns",
            "range": "± 77194.25645218576"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 2031584.391304348,
            "unit": "ns",
            "range": "± 192821.30094006425"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 865551.8076923077,
            "unit": "ns",
            "range": "± 13412.258847689896"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3011426.4615384615,
            "unit": "ns",
            "range": "± 27904.223296290307"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 827451.213483146,
            "unit": "ns",
            "range": "± 52904.16538581642"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2231459.675824176,
            "unit": "ns",
            "range": "± 165608.7663308782"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1718126.8157894737,
            "unit": "ns",
            "range": "± 28877.93009674541"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11758989.69587629,
            "unit": "ns",
            "range": "± 1108910.0733949742"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3475558.933333333,
            "unit": "ns",
            "range": "± 30472.76847206996"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 19962264.06,
            "unit": "ns",
            "range": "± 5453784.6644324465"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2824756.5,
            "unit": "ns",
            "range": "± 35783.74935154009"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16359412.196969697,
            "unit": "ns",
            "range": "± 2916888.4168490455"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8787146.103092784,
            "unit": "ns",
            "range": "± 789136.8444509812"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 24932988.808080807,
            "unit": "ns",
            "range": "± 14847741.088475248"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 15266672.409090908,
            "unit": "ns",
            "range": "± 3497798.2787677883"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 23109199.297468353,
            "unit": "ns",
            "range": "± 4787399.367320082"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11561173.877551021,
            "unit": "ns",
            "range": "± 3267947.3732743924"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22123674.578313254,
            "unit": "ns",
            "range": "± 6913854.257553676"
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
        "date": 1790348294150,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 577553.6153846154,
            "unit": "ns",
            "range": "± 15771.455512607385"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1514470.4666666666,
            "unit": "ns",
            "range": "± 18625.434199604842"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 873750.25,
            "unit": "ns",
            "range": "± 16349.897710179514"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2951297,
            "unit": "ns",
            "range": "± 8476.106385277702"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 705541.7619047619,
            "unit": "ns",
            "range": "± 16506.703904489113"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1838422.3333333333,
            "unit": "ns",
            "range": "± 24532.12868192784"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1666004.7333333334,
            "unit": "ns",
            "range": "± 19829.530332550083"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11470669.95959596,
            "unit": "ns",
            "range": "± 1064000.7560402784"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3479158.9285714286,
            "unit": "ns",
            "range": "± 43780.16719178513"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 18100137.01020408,
            "unit": "ns",
            "range": "± 4145552.864468442"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2675148.6428571427,
            "unit": "ns",
            "range": "± 28540.442586879148"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15411855.555555556,
            "unit": "ns",
            "range": "± 2115050.40498209"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6801598.916666667,
            "unit": "ns",
            "range": "± 65663.00031560368"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26592639.26,
            "unit": "ns",
            "range": "± 14874318.629778689"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 15198191.449494949,
            "unit": "ns",
            "range": "± 2688175.964912299"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22094222.06097561,
            "unit": "ns",
            "range": "± 4191407.501467754"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11996937.8,
            "unit": "ns",
            "range": "± 2682708.0207578097"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21053013.54819277,
            "unit": "ns",
            "range": "± 4636577.427940476"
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
        "date": 1791643803811,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 546369.8076923077,
            "unit": "ns",
            "range": "± 14846.415742580377"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1667970.4787234042,
            "unit": "ns",
            "range": "± 388197.1115477492"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 897747.625,
            "unit": "ns",
            "range": "± 214804.65130057858"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2107235.75,
            "unit": "ns",
            "range": "± 41305.47136235909"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 721893.8977272727,
            "unit": "ns",
            "range": "± 52716.70348039599"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1975653.6020408163,
            "unit": "ns",
            "range": "± 502675.04721810756"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 958011.1875,
            "unit": "ns",
            "range": "± 17645.384719405618"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 6994869.1,
            "unit": "ns",
            "range": "± 1355015.5999283593"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2302234.0054945056,
            "unit": "ns",
            "range": "± 302835.17501510703"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 15449486.5,
            "unit": "ns",
            "range": "± 2598112.905263493"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1444974.5833333333,
            "unit": "ns",
            "range": "± 16394.12574096606"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 10505733.917525774,
            "unit": "ns",
            "range": "± 1702809.7819901698"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 2898167.214285714,
            "unit": "ns",
            "range": "± 49757.99559588168"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 20496021.7,
            "unit": "ns",
            "range": "± 7769422.862903341"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 9336732.293814434,
            "unit": "ns",
            "range": "± 1515672.4030283552"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 26204916.95,
            "unit": "ns",
            "range": "± 18874677.794050835"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7323729.313131313,
            "unit": "ns",
            "range": "± 1067837.4993362264"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23107676.515151516,
            "unit": "ns",
            "range": "± 13691138.603045436"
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
        "date": 1791665318484,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 555143.3846153846,
            "unit": "ns",
            "range": "± 15153.225251614054"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1504598.4333333333,
            "unit": "ns",
            "range": "± 23236.135858573714"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 837563,
            "unit": "ns",
            "range": "± 15775.443892328354"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2937389.1333333333,
            "unit": "ns",
            "range": "± 26338.541517454352"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 711779.0882352941,
            "unit": "ns",
            "range": "± 14110.399697824047"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1798035.357142857,
            "unit": "ns",
            "range": "± 17030.40904972922"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1678822.0666666667,
            "unit": "ns",
            "range": "± 23610.926485321117"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11105857.791666666,
            "unit": "ns",
            "range": "± 819558.3372704946"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3899715.265625,
            "unit": "ns",
            "range": "± 178851.22697141973"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 17379949.209302325,
            "unit": "ns",
            "range": "± 2481509.5948504023"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2644070.933333333,
            "unit": "ns",
            "range": "± 20178.96701471491"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15541470.505050505,
            "unit": "ns",
            "range": "± 2457603.486939982"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6776279.416666667,
            "unit": "ns",
            "range": "± 30643.10980378737"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 27099280.19,
            "unit": "ns",
            "range": "± 15607908.191510232"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 15369186.93877551,
            "unit": "ns",
            "range": "± 2644212.3248162386"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22061906.283950616,
            "unit": "ns",
            "range": "± 4549198.753879635"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13065596.090909092,
            "unit": "ns",
            "range": "± 314255.7454662348"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 20227533.234177217,
            "unit": "ns",
            "range": "± 4380286.171297137"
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
        "date": 1791675024714,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 631370.5698924732,
            "unit": "ns",
            "range": "± 50190.979731637955"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1522762.3333333333,
            "unit": "ns",
            "range": "± 27336.859059484053"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 863126.7333333333,
            "unit": "ns",
            "range": "± 9042.116854449727"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2941333.285714286,
            "unit": "ns",
            "range": "± 23461.553906759462"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 722981.1,
            "unit": "ns",
            "range": "± 16658.24552238952"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1782883.0666666667,
            "unit": "ns",
            "range": "± 15565.884140217242"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1665171.9,
            "unit": "ns",
            "range": "± 25324.041453584327"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10730044.333333334,
            "unit": "ns",
            "range": "± 638043.5438793497"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3436884.714285714,
            "unit": "ns",
            "range": "± 33791.596657768605"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 19197386.97,
            "unit": "ns",
            "range": "± 4162439.0181959164"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2674158.2666666666,
            "unit": "ns",
            "range": "± 22496.155057084332"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15976659.21,
            "unit": "ns",
            "range": "± 3228868.1521794465"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6677574.583333333,
            "unit": "ns",
            "range": "± 20700.792015846477"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26538178.59,
            "unit": "ns",
            "range": "± 15150206.724389078"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 14928699.838383839,
            "unit": "ns",
            "range": "± 2909082.934303582"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21277208.172839507,
            "unit": "ns",
            "range": "± 2928193.2038012054"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 12862024.568181818,
            "unit": "ns",
            "range": "± 469810.6855815683"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21447847.14117647,
            "unit": "ns",
            "range": "± 6749369.228958541"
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
        "date": 1791732246057,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 566790.1785714285,
            "unit": "ns",
            "range": "± 15919.925884001983"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1529765.4285714286,
            "unit": "ns",
            "range": "± 21327.327155785133"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 852421.6428571428,
            "unit": "ns",
            "range": "± 9673.469689008996"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2922207.785714286,
            "unit": "ns",
            "range": "± 17237.340787142544"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 713205.2142857143,
            "unit": "ns",
            "range": "± 19986.966183281547"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1824977.7857142857,
            "unit": "ns",
            "range": "± 22558.755070596533"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1654592.9666666666,
            "unit": "ns",
            "range": "± 19954.60100136832"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10939673.785714285,
            "unit": "ns",
            "range": "± 191459.83052173656"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3452972.066666667,
            "unit": "ns",
            "range": "± 31173.929564545408"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 20739422.07,
            "unit": "ns",
            "range": "± 4526682.631161572"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2673067.6428571427,
            "unit": "ns",
            "range": "± 24523.936004857165"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17394495.94,
            "unit": "ns",
            "range": "± 3565541.242217877"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6830149.153846154,
            "unit": "ns",
            "range": "± 59454.21529889779"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 23451089.52,
            "unit": "ns",
            "range": "± 15761942.320212798"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 17888104.022727273,
            "unit": "ns",
            "range": "± 670389.8430408596"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21527107.75,
            "unit": "ns",
            "range": "± 2481259.2798929485"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13582890.80952381,
            "unit": "ns",
            "range": "± 314458.6598161385"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21931214.60714286,
            "unit": "ns",
            "range": "± 6777797.063339532"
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
        "date": 1791735841490,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 690948.8295454546,
            "unit": "ns",
            "range": "± 151785.55368678895"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1533635.9333333333,
            "unit": "ns",
            "range": "± 27350.407344751005"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 834506.4666666667,
            "unit": "ns",
            "range": "± 14934.46548312549"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2943761.5,
            "unit": "ns",
            "range": "± 32412.681349577215"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 908071.1483516484,
            "unit": "ns",
            "range": "± 165625.99599293806"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2726322.724489796,
            "unit": "ns",
            "range": "± 804681.7770788261"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1700551.5,
            "unit": "ns",
            "range": "± 11322.333151784575"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11729732.350515464,
            "unit": "ns",
            "range": "± 1027288.5084802539"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3452012.3,
            "unit": "ns",
            "range": "± 37294.973263736996"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 19368893.01,
            "unit": "ns",
            "range": "± 6874975.949693268"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 3476318.1224489794,
            "unit": "ns",
            "range": "± 398301.39211886394"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17686604.54054054,
            "unit": "ns",
            "range": "± 587841.6081081702"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6811597.25,
            "unit": "ns",
            "range": "± 85718.6849007475"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26023026.12,
            "unit": "ns",
            "range": "± 15259796.92805678"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 17788386.44117647,
            "unit": "ns",
            "range": "± 356283.5581458381"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21823608.6875,
            "unit": "ns",
            "range": "± 3409336.5706760464"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13721792.076923076,
            "unit": "ns",
            "range": "± 179824.3905283993"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21898344.64457831,
            "unit": "ns",
            "range": "± 7008423.937558737"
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
        "date": 1791740006582,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 681698.4880952381,
            "unit": "ns",
            "range": "± 81500.7164444072"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 2173195.829787234,
            "unit": "ns",
            "range": "± 469286.29477887216"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 1005150.051724138,
            "unit": "ns",
            "range": "± 114885.2516223034"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3926357.095744681,
            "unit": "ns",
            "range": "± 510922.2119041755"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 879445.1123595505,
            "unit": "ns",
            "range": "± 103332.05821265979"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2233131.642105263,
            "unit": "ns",
            "range": "± 207401.51872943164"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 2058743.894736842,
            "unit": "ns",
            "range": "± 230120.73055244022"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10538448.576086957,
            "unit": "ns",
            "range": "± 673647.5630427485"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 4327030.7011494255,
            "unit": "ns",
            "range": "± 410573.63710270874"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 19956839.102040816,
            "unit": "ns",
            "range": "± 3011098.646588378"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 3391517.8969072164,
            "unit": "ns",
            "range": "± 382725.53731978545"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17758929.92156863,
            "unit": "ns",
            "range": "± 714326.7897462293"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8730913.989898989,
            "unit": "ns",
            "range": "± 807256.3623517865"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 24786873.101010103,
            "unit": "ns",
            "range": "± 14586216.932393106"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 15529886.214285715,
            "unit": "ns",
            "range": "± 3214836.461383968"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 23981195.890243903,
            "unit": "ns",
            "range": "± 6138837.436431341"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13556272.785714285,
            "unit": "ns",
            "range": "± 233912.72483727068"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23018487.070588235,
            "unit": "ns",
            "range": "± 7071159.7550660465"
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
        "date": 1791763708468,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 421208.24,
            "unit": "ns",
            "range": "± 11009.996205267285"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1008173.2,
            "unit": "ns",
            "range": "± 16594.477670943084"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 610409.8823529412,
            "unit": "ns",
            "range": "± 12241.564533804252"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1966234.7857142857,
            "unit": "ns",
            "range": "± 27314.151266552064"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 571518.5206185566,
            "unit": "ns",
            "range": "± 48974.34909448757"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1183997.5666666667,
            "unit": "ns",
            "range": "± 18687.13467093133"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 974475.7857142857,
            "unit": "ns",
            "range": "± 14227.215979504654"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7381247.755102041,
            "unit": "ns",
            "range": "± 1006803.8291030063"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1813090.9285714286,
            "unit": "ns",
            "range": "± 24714.230499588957"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 14809906.08,
            "unit": "ns",
            "range": "± 3902506.2301486144"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1437844.5333333334,
            "unit": "ns",
            "range": "± 18078.491027685224"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 10772356.35632184,
            "unit": "ns",
            "range": "± 1128441.137786579"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3648661.285714286,
            "unit": "ns",
            "range": "± 24867.861945857785"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 20301701.24,
            "unit": "ns",
            "range": "± 10155149.076218007"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 10593539.31,
            "unit": "ns",
            "range": "± 1230516.629175046"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 17379168.347058825,
            "unit": "ns",
            "range": "± 8332422.677910807"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 5470693,
            "unit": "ns",
            "range": "± 71487.15112394802"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21904012.560606062,
            "unit": "ns",
            "range": "± 14410229.515167488"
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
        "date": 1791768675945,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 761756.052631579,
            "unit": "ns",
            "range": "± 110911.13460817026"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1828810.8258426967,
            "unit": "ns",
            "range": "± 167129.01088977608"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 1000279.5555555555,
            "unit": "ns",
            "range": "± 65880.83383478492"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3456122.494736842,
            "unit": "ns",
            "range": "± 345818.4913444056"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 922083.3541666666,
            "unit": "ns",
            "range": "± 222638.8662227868"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2037091.5561797754,
            "unit": "ns",
            "range": "± 165406.5981060253"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1851842.206521739,
            "unit": "ns",
            "range": "± 152047.92600762632"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 9269729.914893618,
            "unit": "ns",
            "range": "± 669538.3043165561"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2919235.966666667,
            "unit": "ns",
            "range": "± 53420.43360372062"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 17699183.217171717,
            "unit": "ns",
            "range": "± 4726866.85932739"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2883736.6666666665,
            "unit": "ns",
            "range": "± 262738.5880895905"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 14317505.95959596,
            "unit": "ns",
            "range": "± 1933394.9260534123"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6440646.9421052635,
            "unit": "ns",
            "range": "± 545657.199932918"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 40761898.791666664,
            "unit": "ns",
            "range": "± 1039174.6358291517"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 14409828.2,
            "unit": "ns",
            "range": "± 1918675.5070074704"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20715025.56097561,
            "unit": "ns",
            "range": "± 8030259.969129708"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 10672087.916666666,
            "unit": "ns",
            "range": "± 111234.05052856983"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23452988.21111111,
            "unit": "ns",
            "range": "± 13529728.070984555"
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
        "date": 1791773113833,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 562032.4074074074,
            "unit": "ns",
            "range": "± 15581.650683414226"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1516482.6470588236,
            "unit": "ns",
            "range": "± 30594.680828416025"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 858335.4375,
            "unit": "ns",
            "range": "± 16663.67436459218"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3042502.2333333334,
            "unit": "ns",
            "range": "± 27623.610748433162"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 794060.945652174,
            "unit": "ns",
            "range": "± 56509.98051951262"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1820672.8666666667,
            "unit": "ns",
            "range": "± 19297.61750604265"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1679306.7692307692,
            "unit": "ns",
            "range": "± 18105.815143915534"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10712215.274193548,
            "unit": "ns",
            "range": "± 603741.553980065"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3424340.4285714286,
            "unit": "ns",
            "range": "± 44278.11830605807"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 17242416.894117646,
            "unit": "ns",
            "range": "± 2147665.3483117595"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2660557.9285714286,
            "unit": "ns",
            "range": "± 14482.073814065578"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15446721.08080808,
            "unit": "ns",
            "range": "± 2144635.406758105"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6739585.384615385,
            "unit": "ns",
            "range": "± 32581.867149122638"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 25018158.67,
            "unit": "ns",
            "range": "± 14382581.753882585"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 16229947.05,
            "unit": "ns",
            "range": "± 2579429.3525651866"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21223948.221518986,
            "unit": "ns",
            "range": "± 3050223.3692282736"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13180128.666666666,
            "unit": "ns",
            "range": "± 198232.1574134972"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22496275.20238095,
            "unit": "ns",
            "range": "± 8102556.643574271"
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
        "date": 1791807403514,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 552086.425925926,
            "unit": "ns",
            "range": "± 15240.352547219265"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1758440.9444444445,
            "unit": "ns",
            "range": "± 131087.19358521426"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 871087.1666666666,
            "unit": "ns",
            "range": "± 21053.35088972096"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2990451.076923077,
            "unit": "ns",
            "range": "± 31079.987174122027"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 723306.2,
            "unit": "ns",
            "range": "± 16573.880899269123"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1837295.357142857,
            "unit": "ns",
            "range": "± 21706.661418549847"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1700372.7692307692,
            "unit": "ns",
            "range": "± 15876.51751882764"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 8965623.333333334,
            "unit": "ns",
            "range": "± 64969.34833769108"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3462415.4,
            "unit": "ns",
            "range": "± 37364.751334073444"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 23396239.254545454,
            "unit": "ns",
            "range": "± 988761.57078817"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2713305,
            "unit": "ns",
            "range": "± 31521.15712379666"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17398634.94949495,
            "unit": "ns",
            "range": "± 2813624.0807992993"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6818306.083333333,
            "unit": "ns",
            "range": "± 50261.153474913284"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 23694921.19,
            "unit": "ns",
            "range": "± 13674504.326968271"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 16085640.575757576,
            "unit": "ns",
            "range": "± 2296638.2992830314"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21602125.0625,
            "unit": "ns",
            "range": "± 3977091.851140365"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 14405821.357142856,
            "unit": "ns",
            "range": "± 144299.01583163353"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 19320680.01219512,
            "unit": "ns",
            "range": "± 3874939.4500405625"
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
        "date": 1792076349311,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 531894.5204081633,
            "unit": "ns",
            "range": "± 134810.47149577047"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1006962.8461538461,
            "unit": "ns",
            "range": "± 9452.874534995108"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 615990.16,
            "unit": "ns",
            "range": "± 16340.149106010833"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1979229.4333333333,
            "unit": "ns",
            "range": "± 27967.975100273594"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 581287.6111111111,
            "unit": "ns",
            "range": "± 55036.5409678061"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1182309.5,
            "unit": "ns",
            "range": "± 13174.68507870594"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 971529.9666666667,
            "unit": "ns",
            "range": "± 13361.058121414244"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 6959054.104651162,
            "unit": "ns",
            "range": "± 748451.976355103"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1818304.923076923,
            "unit": "ns",
            "range": "± 12582.210851446434"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 12976391.642857144,
            "unit": "ns",
            "range": "± 1989848.5481519287"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1453011.2333333334,
            "unit": "ns",
            "range": "± 10671.931987807126"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 11521002.277777778,
            "unit": "ns",
            "range": "± 1500351.2118418536"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3788626.6428571427,
            "unit": "ns",
            "range": "± 29459.64652735133"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 20492873.77,
            "unit": "ns",
            "range": "± 9232680.42458361"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 7721439.423076923,
            "unit": "ns",
            "range": "± 48546.69031709155"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 16474720.229411764,
            "unit": "ns",
            "range": "± 7183612.792077891"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 5407563.833333333,
            "unit": "ns",
            "range": "± 44253.42477313496"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 19065395.494623657,
            "unit": "ns",
            "range": "± 12955590.045140723"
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
        "date": 1792078687278,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 682129.9886363636,
            "unit": "ns",
            "range": "± 72454.0732399314"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1412388.3666666667,
            "unit": "ns",
            "range": "± 23075.08981832594"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 801161.5,
            "unit": "ns",
            "range": "± 12804.40144127131"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3254870.8157894737,
            "unit": "ns",
            "range": "± 68173.42552071203"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 724974,
            "unit": "ns",
            "range": "± 17724.715235136126"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2067838.2659574468,
            "unit": "ns",
            "range": "± 193868.65771106974"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1383006,
            "unit": "ns",
            "range": "± 13839.210093065283"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 9678117.74489796,
            "unit": "ns",
            "range": "± 1046317.9506378924"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2716804.2,
            "unit": "ns",
            "range": "± 25107.91228221551"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 20788332.84285714,
            "unit": "ns",
            "range": "± 679435.9235388247"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2103160.714285714,
            "unit": "ns",
            "range": "± 20468.170799405263"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 12710585.188888889,
            "unit": "ns",
            "range": "± 881658.6847782753"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 5205347.576923077,
            "unit": "ns",
            "range": "± 51397.61831781303"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 40220015.93478261,
            "unit": "ns",
            "range": "± 989233.4433313332"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 13399865.767676767,
            "unit": "ns",
            "range": "± 1680858.5451234821"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20571501.902439024,
            "unit": "ns",
            "range": "± 5481124.269469678"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 10306886.7,
            "unit": "ns",
            "range": "± 1543932.050874888"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 25640479.94,
            "unit": "ns",
            "range": "± 16227668.50971795"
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
        "date": 1792086284174,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 561692.0357142857,
            "unit": "ns",
            "range": "± 15880.345551987497"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1809061.3735632184,
            "unit": "ns",
            "range": "± 206239.2105023275"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 859412.9375,
            "unit": "ns",
            "range": "± 15524.5480469642"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2955034.785714286,
            "unit": "ns",
            "range": "± 18683.124900988434"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 712332.2352941176,
            "unit": "ns",
            "range": "± 14553.767963698489"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1784511.8076923077,
            "unit": "ns",
            "range": "± 17196.137242535096"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1666642.8333333333,
            "unit": "ns",
            "range": "± 20040.142417039806"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10893096.907216495,
            "unit": "ns",
            "range": "± 756590.7609596222"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3455392.4,
            "unit": "ns",
            "range": "± 35147.444001357646"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 17081650.568181816,
            "unit": "ns",
            "range": "± 3099240.10719024"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2638936.3571428573,
            "unit": "ns",
            "range": "± 31375.361439798933"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15557593.722222222,
            "unit": "ns",
            "range": "± 2486676.7327873255"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6681246.416666667,
            "unit": "ns",
            "range": "± 39912.91359597413"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 27234249.17,
            "unit": "ns",
            "range": "± 15724919.35757676"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 17130714.35,
            "unit": "ns",
            "range": "± 386119.12229971547"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21421677.259259257,
            "unit": "ns",
            "range": "± 3042730.183412545"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 12965182.764705881,
            "unit": "ns",
            "range": "± 224831.71563764347"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 20793008.780487806,
            "unit": "ns",
            "range": "± 5674838.602734113"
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
        "date": 1792151928220,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 469332.21276595746,
            "unit": "ns",
            "range": "± 43138.777274627784"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1030905.2142857143,
            "unit": "ns",
            "range": "± 14041.500101641406"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 705405.6521739131,
            "unit": "ns",
            "range": "± 68816.6870929509"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2037321.5666666667,
            "unit": "ns",
            "range": "± 28241.138452028925"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 517186.875,
            "unit": "ns",
            "range": "± 16045.561162394073"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1183309.2666666666,
            "unit": "ns",
            "range": "± 12220.813530709851"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 986902.1428571428,
            "unit": "ns",
            "range": "± 13179.818335722135"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7211392.066666666,
            "unit": "ns",
            "range": "± 1030907.041134286"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1909621.4117647058,
            "unit": "ns",
            "range": "± 30675.703078859544"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 14321988.929292928,
            "unit": "ns",
            "range": "± 2725641.9299769835"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1471275.5,
            "unit": "ns",
            "range": "± 14408.68858412471"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 12286864,
            "unit": "ns",
            "range": "± 970936.7524459173"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3628299.214285714,
            "unit": "ns",
            "range": "± 35122.51627173432"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 23639607.46,
            "unit": "ns",
            "range": "± 11506751.087141007"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 10034725.56122449,
            "unit": "ns",
            "range": "± 917387.8295211925"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 15343580.5,
            "unit": "ns",
            "range": "± 4503602.9576529395"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7978682.66,
            "unit": "ns",
            "range": "± 1362804.8855449173"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 18852655.15591398,
            "unit": "ns",
            "range": "± 12336491.820989361"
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
        "date": 1792154195965,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 625301.976744186,
            "unit": "ns",
            "range": "± 51612.564286564426"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1503650.7142857143,
            "unit": "ns",
            "range": "± 25171.356873143824"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 852905.8666666667,
            "unit": "ns",
            "range": "± 12780.14149187641"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2917854.285714286,
            "unit": "ns",
            "range": "± 19126.852502250786"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 723097.9137931034,
            "unit": "ns",
            "range": "± 21194.58439001617"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1805553.4666666666,
            "unit": "ns",
            "range": "± 16765.710341845544"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1656506.142857143,
            "unit": "ns",
            "range": "± 25651.351767820805"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11419515.717171717,
            "unit": "ns",
            "range": "± 1434904.461129417"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3467784.5714285714,
            "unit": "ns",
            "range": "± 40211.887767203836"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 21828007.3,
            "unit": "ns",
            "range": "± 5481039.141503736"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2681645.3846153845,
            "unit": "ns",
            "range": "± 25662.644779713246"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17716163.09090909,
            "unit": "ns",
            "range": "± 659582.9779806017"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8690116.347368421,
            "unit": "ns",
            "range": "± 750209.6326161216"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 24988467.53,
            "unit": "ns",
            "range": "± 14447976.71860644"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 19068258.615384616,
            "unit": "ns",
            "range": "± 275901.414432927"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20633779.325,
            "unit": "ns",
            "range": "± 1432040.875964513"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11109968.99,
            "unit": "ns",
            "range": "± 2544190.227357924"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22443753.841463413,
            "unit": "ns",
            "range": "± 7569431.964706182"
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
        "date": 1792159455402,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 640533.0113636364,
            "unit": "ns",
            "range": "± 61454.04073309708"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1548797.6666666667,
            "unit": "ns",
            "range": "± 25848.772246794753"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 845382.0666666667,
            "unit": "ns",
            "range": "± 15253.621492553668"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2949214.1333333333,
            "unit": "ns",
            "range": "± 38248.08485189939"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 719565.1111111111,
            "unit": "ns",
            "range": "± 15258.087703551879"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1823259.2857142857,
            "unit": "ns",
            "range": "± 29340.000800767048"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1658680.857142857,
            "unit": "ns",
            "range": "± 21035.5206719387"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11780958.868686868,
            "unit": "ns",
            "range": "± 829483.1693489363"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3417510.6923076925,
            "unit": "ns",
            "range": "± 37008.60919971779"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 19261473.696969695,
            "unit": "ns",
            "range": "± 4625611.272839832"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2681568.5,
            "unit": "ns",
            "range": "± 26642.101280030158"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17048644.32,
            "unit": "ns",
            "range": "± 3846040.7788065053"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6823182.916666667,
            "unit": "ns",
            "range": "± 34568.48730868341"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 25745809.06,
            "unit": "ns",
            "range": "± 15573816.04659825"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 16363013.843434343,
            "unit": "ns",
            "range": "± 3620717.7231461634"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21703216.475,
            "unit": "ns",
            "range": "± 3742874.738217142"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13253518.833333334,
            "unit": "ns",
            "range": "± 227411.04378248233"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 20901516.214285713,
            "unit": "ns",
            "range": "± 5555674.126831006"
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
        "date": 1792169798509,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 402261.9375,
            "unit": "ns",
            "range": "± 7793.795690323169"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1009707.7692307692,
            "unit": "ns",
            "range": "± 16013.974122381605"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 686268.9444444445,
            "unit": "ns",
            "range": "± 61577.71756270961"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1961705.8666666667,
            "unit": "ns",
            "range": "± 15668.165773160497"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 520041.7051282051,
            "unit": "ns",
            "range": "± 18003.13016961727"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1430873.8139534884,
            "unit": "ns",
            "range": "± 133629.50227810623"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 991129.6470588235,
            "unit": "ns",
            "range": "± 19998.32331078401"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7505193.338383839,
            "unit": "ns",
            "range": "± 1271037.6967106059"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1841291.8333333333,
            "unit": "ns",
            "range": "± 24054.359499940565"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 14799571.58,
            "unit": "ns",
            "range": "± 1286968.078098434"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1430738.357142857,
            "unit": "ns",
            "range": "± 20693.42620572698"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 10785554.097826088,
            "unit": "ns",
            "range": "± 1113552.949103894"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3643472.466666667,
            "unit": "ns",
            "range": "± 29512.397738351705"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 22452653.49,
            "unit": "ns",
            "range": "± 11122751.123998072"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 9792569.530612245,
            "unit": "ns",
            "range": "± 937803.7113980454"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 23649945.38,
            "unit": "ns",
            "range": "± 15367243.803420896"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7304928.568421053,
            "unit": "ns",
            "range": "± 815278.5156227243"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22089055.29292929,
            "unit": "ns",
            "range": "± 15028286.352278195"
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
        "date": 1792176016566,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 398812.85714285716,
            "unit": "ns",
            "range": "± 5808.001229830646"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1293865.7604166667,
            "unit": "ns",
            "range": "± 218842.30959616593"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 720677.6538461539,
            "unit": "ns",
            "range": "± 100507.1271835345"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1981280.642857143,
            "unit": "ns",
            "range": "± 22060.927962235517"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 581227.459770115,
            "unit": "ns",
            "range": "± 42615.567356445405"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1206365,
            "unit": "ns",
            "range": "± 14416.918682842472"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 974385.4333333333,
            "unit": "ns",
            "range": "± 15436.78277207984"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7445854.326530612,
            "unit": "ns",
            "range": "± 1232617.616475044"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2408605.43814433,
            "unit": "ns",
            "range": "± 330699.1985286571"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 14697368.479166666,
            "unit": "ns",
            "range": "± 1560927.2384617175"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1465336.4705882352,
            "unit": "ns",
            "range": "± 29647.42535220733"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 10707648.747311829,
            "unit": "ns",
            "range": "± 987214.401220365"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3614563.230769231,
            "unit": "ns",
            "range": "± 42599.808657930706"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 31745747.075757574,
            "unit": "ns",
            "range": "± 1002173.5298440096"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 7638014.807692308,
            "unit": "ns",
            "range": "± 46443.93776081836"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 17092417.11445783,
            "unit": "ns",
            "range": "± 6420160.870135788"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7199269.282828283,
            "unit": "ns",
            "range": "± 844605.6112459131"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22100283.848484848,
            "unit": "ns",
            "range": "± 15923783.69760644"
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
        "date": 1792190157607,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 715504.489010989,
            "unit": "ns",
            "range": "± 70268.55687977762"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1588903.711111111,
            "unit": "ns",
            "range": "± 154132.06311198583"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 902086.9893617021,
            "unit": "ns",
            "range": "± 80079.98466476184"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3092205.782608696,
            "unit": "ns",
            "range": "± 320258.21341171954"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 836590.8493975904,
            "unit": "ns",
            "range": "± 63369.66107312532"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1884039.5869565217,
            "unit": "ns",
            "range": "± 204696.540610845"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1520492.6666666667,
            "unit": "ns",
            "range": "± 227359.7620471045"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 8070936.555555556,
            "unit": "ns",
            "range": "± 1382080.8040351525"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2069197.6923076923,
            "unit": "ns",
            "range": "± 32208.957277400896"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 15761551.07,
            "unit": "ns",
            "range": "± 3421580.554974821"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2362416.2916666665,
            "unit": "ns",
            "range": "± 299649.1234082716"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 13184445.489795918,
            "unit": "ns",
            "range": "± 1725402.2827328956"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 5358559.882022472,
            "unit": "ns",
            "range": "± 1037796.6639710076"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 22527362.151515152,
            "unit": "ns",
            "range": "± 8536809.968563255"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 10937210.153061224,
            "unit": "ns",
            "range": "± 1440224.0761299604"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22728191.983146068,
            "unit": "ns",
            "range": "± 13551649.891027695"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 8525026.18,
            "unit": "ns",
            "range": "± 1410853.639621195"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 18723709.155172415,
            "unit": "ns",
            "range": "± 9390648.517536562"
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
        "date": 1792192019356,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 542134,
            "unit": "ns",
            "range": "± 10497.051744815462"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1530123.125,
            "unit": "ns",
            "range": "± 29450.55753603543"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 844685.7,
            "unit": "ns",
            "range": "± 12730.176635515649"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2908215.423076923,
            "unit": "ns",
            "range": "± 17171.874249585853"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 719774.1875,
            "unit": "ns",
            "range": "± 22002.944676004678"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1822364.2142857143,
            "unit": "ns",
            "range": "± 21144.040976955297"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1685334.9666666666,
            "unit": "ns",
            "range": "± 12684.990736336878"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10702992.418367347,
            "unit": "ns",
            "range": "± 879384.231591124"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3450712.1428571427,
            "unit": "ns",
            "range": "± 31694.959273717915"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 18941906.63,
            "unit": "ns",
            "range": "± 3383449.6399635584"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2645012.3,
            "unit": "ns",
            "range": "± 33642.32275869192"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17352748.42,
            "unit": "ns",
            "range": "± 700891.2437039727"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6693333.142857143,
            "unit": "ns",
            "range": "± 46948.98405816048"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26738019.34,
            "unit": "ns",
            "range": "± 14807611.676625242"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 15367119.47979798,
            "unit": "ns",
            "range": "± 3189176.077770882"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22061317.3125,
            "unit": "ns",
            "range": "± 4446823.982379196"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13104956.081081081,
            "unit": "ns",
            "range": "± 438512.66715920146"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21087966.740963854,
            "unit": "ns",
            "range": "± 6105110.6767941285"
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
        "date": 1792195998789,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 497846.4569892473,
            "unit": "ns",
            "range": "± 59287.04398167517"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1027043.6428571428,
            "unit": "ns",
            "range": "± 17064.509240873824"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 609418.5238095238,
            "unit": "ns",
            "range": "± 14041.104470870685"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1977665.6333333333,
            "unit": "ns",
            "range": "± 28838.55253170328"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 536821.4722222222,
            "unit": "ns",
            "range": "± 17733.172159198642"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1225153.2,
            "unit": "ns",
            "range": "± 21037.525551126153"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 980537.7,
            "unit": "ns",
            "range": "± 8468.527694604636"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 6870507.734693877,
            "unit": "ns",
            "range": "± 921981.8784988032"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1803125.5714285714,
            "unit": "ns",
            "range": "± 8849.409241163075"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 14212057.68,
            "unit": "ns",
            "range": "± 2115062.0296988133"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1456550.0333333334,
            "unit": "ns",
            "range": "± 25640.413393331874"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 11448522.916666666,
            "unit": "ns",
            "range": "± 1480508.830340972"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3746315.4285714286,
            "unit": "ns",
            "range": "± 25620.962768538055"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 19802666.17,
            "unit": "ns",
            "range": "± 9665753.044158472"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 10018460.273195876,
            "unit": "ns",
            "range": "± 870825.8958255104"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 17665879.411764707,
            "unit": "ns",
            "range": "± 8178201.635482708"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 5474905,
            "unit": "ns",
            "range": "± 36443.77108892298"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21691007.72,
            "unit": "ns",
            "range": "± 14543683.064893285"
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
        "date": 1792197928787,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 743363.5106382979,
            "unit": "ns",
            "range": "± 122277.29362727866"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1868967.847826087,
            "unit": "ns",
            "range": "± 230412.56028163267"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 954297.2727272727,
            "unit": "ns",
            "range": "± 79310.81643901805"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3781805.5425531915,
            "unit": "ns",
            "range": "± 463997.4045534951"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 746750.4285714285,
            "unit": "ns",
            "range": "± 10858.58982708929"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2286897.2588235294,
            "unit": "ns",
            "range": "± 316623.64508326474"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1659758.357142857,
            "unit": "ns",
            "range": "± 14014.834122386965"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 9070872.583333334,
            "unit": "ns",
            "range": "± 122450.6055298576"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 4084480.652173913,
            "unit": "ns",
            "range": "± 102297.3276708673"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 19233877.93,
            "unit": "ns",
            "range": "± 4246914.084429912"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2715690.5,
            "unit": "ns",
            "range": "± 39065.49902358267"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15559181.07,
            "unit": "ns",
            "range": "± 2129123.1741219615"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 7932088.221052632,
            "unit": "ns",
            "range": "± 454127.40804585966"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 29210543.15,
            "unit": "ns",
            "range": "± 18329386.359608434"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 15196627.93939394,
            "unit": "ns",
            "range": "± 3137231.398091785"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 23072853.19047619,
            "unit": "ns",
            "range": "± 5033490.0436606"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11788029.72,
            "unit": "ns",
            "range": "± 3278240.294126925"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 20605855.024390243,
            "unit": "ns",
            "range": "± 4791140.276688939"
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
        "date": 1792201154612,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 425293.5,
            "unit": "ns",
            "range": "± 9430.917882436637"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1013981.7777777778,
            "unit": "ns",
            "range": "± 20245.78291762787"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 618182.5,
            "unit": "ns",
            "range": "± 11008.816830159361"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1985887.357142857,
            "unit": "ns",
            "range": "± 26562.8116375772"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 621326.3478260869,
            "unit": "ns",
            "range": "± 108969.39206512313"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1193549.3333333333,
            "unit": "ns",
            "range": "± 25545.750043678847"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 977789.8333333334,
            "unit": "ns",
            "range": "± 7421.152432354589"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7141023.090909091,
            "unit": "ns",
            "range": "± 1244473.8666610762"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1832856,
            "unit": "ns",
            "range": "± 11761.26762529644"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 14508687.724489795,
            "unit": "ns",
            "range": "± 1500292.512287148"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1461044.2857142857,
            "unit": "ns",
            "range": "± 21530.10578211382"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 10719811.81521739,
            "unit": "ns",
            "range": "± 1034554.0029535682"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3735738.3571428573,
            "unit": "ns",
            "range": "± 25185.62833353468"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 19899250.55,
            "unit": "ns",
            "range": "± 9926010.82300753"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 10351519.570707072,
            "unit": "ns",
            "range": "± 1126003.208014744"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 16385185.170731707,
            "unit": "ns",
            "range": "± 6337477.989844678"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7216868.12244898,
            "unit": "ns",
            "range": "± 1099180.8756988207"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21873631.515151516,
            "unit": "ns",
            "range": "± 14503465.695406856"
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
        "date": 1792205304485,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 766847,
            "unit": "ns",
            "range": "± 174733.71645867996"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1574053.388888889,
            "unit": "ns",
            "range": "± 33004.08870194346"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 873489.9333333333,
            "unit": "ns",
            "range": "± 15128.80714052625"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3692474.2303370787,
            "unit": "ns",
            "range": "± 249139.35340336064"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 910398.1836734693,
            "unit": "ns",
            "range": "± 177289.88132810037"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2215337.987804878,
            "unit": "ns",
            "range": "± 179183.47284054238"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1677922.9117647058,
            "unit": "ns",
            "range": "± 22486.17458033609"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10724292.104166666,
            "unit": "ns",
            "range": "± 682376.1950152759"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3442183.8571428573,
            "unit": "ns",
            "range": "± 37254.473407915706"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 20354971.69,
            "unit": "ns",
            "range": "± 5942084.01370995"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2655287.1428571427,
            "unit": "ns",
            "range": "± 19622.748995282698"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17506844.51,
            "unit": "ns",
            "range": "± 3489724.027456735"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8606485.788659794,
            "unit": "ns",
            "range": "± 846611.5693205198"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 27950915.45,
            "unit": "ns",
            "range": "± 17958968.68586336"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 16454410.479591837,
            "unit": "ns",
            "range": "± 2177307.834527675"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21654759.87804878,
            "unit": "ns",
            "range": "± 2687435.8950845827"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11875303.56,
            "unit": "ns",
            "range": "± 2545984.6089418326"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21978715.333333332,
            "unit": "ns",
            "range": "± 6443655.248006701"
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
        "date": 1792255260966,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 535672.3913043478,
            "unit": "ns",
            "range": "± 13434.49399100935"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1607091.8068181819,
            "unit": "ns",
            "range": "± 162783.8501158775"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 903519.959770115,
            "unit": "ns",
            "range": "± 66843.8830216652"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2611286.846153846,
            "unit": "ns",
            "range": "± 24863.96332327221"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 665313.8571428572,
            "unit": "ns",
            "range": "± 15657.745097189809"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1983391.8131868131,
            "unit": "ns",
            "range": "± 170841.28277067986"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1248224.3,
            "unit": "ns",
            "range": "± 16003.469040001475"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 9828380.142857144,
            "unit": "ns",
            "range": "± 1283141.3234708945"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2432106.3666666667,
            "unit": "ns",
            "range": "± 36498.86053968313"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 17723076.939393938,
            "unit": "ns",
            "range": "± 4087345.075855739"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1905031.3846153845,
            "unit": "ns",
            "range": "± 24148.913421168185"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 14617152.891752576,
            "unit": "ns",
            "range": "± 2093302.2829641413"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 4787087.923076923,
            "unit": "ns",
            "range": "± 34048.2062901546"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 22434607.6,
            "unit": "ns",
            "range": "± 14521056.648068469"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 13770120.54,
            "unit": "ns",
            "range": "± 1689516.876788916"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 18109796.25,
            "unit": "ns",
            "range": "± 3744826.374923443"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 10117847.96,
            "unit": "ns",
            "range": "± 1966066.3235778948"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 16234966.376543209,
            "unit": "ns",
            "range": "± 4551339.945555881"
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
        "date": 1792260602619,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 547775.5952380953,
            "unit": "ns",
            "range": "± 12687.429747213428"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1504650.2857142857,
            "unit": "ns",
            "range": "± 24142.806350733357"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 845871.2142857143,
            "unit": "ns",
            "range": "± 11907.495617199545"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2946061.6666666665,
            "unit": "ns",
            "range": "± 20230.79564261706"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 711227.4375,
            "unit": "ns",
            "range": "± 13231.59406858574"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1832891.3333333333,
            "unit": "ns",
            "range": "± 19266.459978294875"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1670737.2666666666,
            "unit": "ns",
            "range": "± 13575.668125976954"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11490383.447916666,
            "unit": "ns",
            "range": "± 1017605.6467683696"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3391043.9285714286,
            "unit": "ns",
            "range": "± 33259.35512052161"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 21582907.083333332,
            "unit": "ns",
            "range": "± 924372.5229520228"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2641319,
            "unit": "ns",
            "range": "± 22116.73454127509"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15860536.81,
            "unit": "ns",
            "range": "± 3026127.5290073203"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6725568.961538462,
            "unit": "ns",
            "range": "± 41312.08203341847"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 27923460.04,
            "unit": "ns",
            "range": "± 16828217.830732618"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 17231577.42857143,
            "unit": "ns",
            "range": "± 176395.51674431667"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20992855.1125,
            "unit": "ns",
            "range": "± 3228366.111696834"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11607363.3,
            "unit": "ns",
            "range": "± 2863847.2801845795"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22619086.11627907,
            "unit": "ns",
            "range": "± 7621691.693462791"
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
        "date": 1793636839796,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 435589.59523809527,
            "unit": "ns",
            "range": "± 15608.059230081515"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1484022.4736842106,
            "unit": "ns",
            "range": "± 331130.5635795453"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 618749.8125,
            "unit": "ns",
            "range": "± 11848.38176415525"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2036049.8666666667,
            "unit": "ns",
            "range": "± 33878.141285804806"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 530736.4827586206,
            "unit": "ns",
            "range": "± 15016.03861024388"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1263890.4285714286,
            "unit": "ns",
            "range": "± 21345.94502913406"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1002320.3518518518,
            "unit": "ns",
            "range": "± 27052.078098341102"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 5365055.857142857,
            "unit": "ns",
            "range": "± 48919.577722573864"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1896975.4285714286,
            "unit": "ns",
            "range": "± 14398.561191282997"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 15183418.61,
            "unit": "ns",
            "range": "± 3600773.939327699"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1496814,
            "unit": "ns",
            "range": "± 19395.831478200907"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 11143034.245454546,
            "unit": "ns",
            "range": "± 466211.5671747395"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3758984.0833333335,
            "unit": "ns",
            "range": "± 16576.886803116362"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 19297750.71,
            "unit": "ns",
            "range": "± 10375732.445805006"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 10203145.752688171,
            "unit": "ns",
            "range": "± 994626.8486025371"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 16145771.219512194,
            "unit": "ns",
            "range": "± 5740501.332322002"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7400344.765957447,
            "unit": "ns",
            "range": "± 999013.2375818836"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21590399.17525773,
            "unit": "ns",
            "range": "± 15702949.081119815"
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
        "date": 1793644852453,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 646720.0107526882,
            "unit": "ns",
            "range": "± 62877.73386320171"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1512096.5,
            "unit": "ns",
            "range": "± 14157.222058831914"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 857982.4285714285,
            "unit": "ns",
            "range": "± 11574.133313386534"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2985863.1666666665,
            "unit": "ns",
            "range": "± 37443.642976891984"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 883480.411111111,
            "unit": "ns",
            "range": "± 87040.91352168034"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2426527.168421053,
            "unit": "ns",
            "range": "± 535838.2377591614"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1685834.7,
            "unit": "ns",
            "range": "± 24480.017055316188"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11769816.377551021,
            "unit": "ns",
            "range": "± 1098374.0826091703"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3482523.466666667,
            "unit": "ns",
            "range": "± 39514.3638347711"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 24115428.79411765,
            "unit": "ns",
            "range": "± 348684.0435752267"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2646508.846153846,
            "unit": "ns",
            "range": "± 13037.709978150264"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17558380.09,
            "unit": "ns",
            "range": "± 3531361.3387168474"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 7930549.282608695,
            "unit": "ns",
            "range": "± 445213.3835284282"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26758661.9,
            "unit": "ns",
            "range": "± 16322147.151806718"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 18134557.076923076,
            "unit": "ns",
            "range": "± 218617.14702551792"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 24470556.56976744,
            "unit": "ns",
            "range": "± 8617744.67904494"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13334304.733333332,
            "unit": "ns",
            "range": "± 354371.2913031193"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23161416.362068966,
            "unit": "ns",
            "range": "± 9140165.714661308"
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
        "date": 1793649147672,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 581221.695652174,
            "unit": "ns",
            "range": "± 14190.489643146671"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1499466.142857143,
            "unit": "ns",
            "range": "± 22533.269604186273"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 844346.8571428572,
            "unit": "ns",
            "range": "± 12242.607024129002"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3055998,
            "unit": "ns",
            "range": "± 40834.98400181603"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 735838.65,
            "unit": "ns",
            "range": "± 16443.472614016016"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1910645.0666666667,
            "unit": "ns",
            "range": "± 30865.298388936644"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 2069426.0111111111,
            "unit": "ns",
            "range": "± 179901.99019069498"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10494200.621951219,
            "unit": "ns",
            "range": "± 552187.3363406189"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3448608.9285714286,
            "unit": "ns",
            "range": "± 29401.87630188639"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 23432565,
            "unit": "ns",
            "range": "± 357743.46135362517"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2651483.7333333334,
            "unit": "ns",
            "range": "± 23532.771063430027"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16028747.106060605,
            "unit": "ns",
            "range": "± 2151441.999992904"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6807356.666666667,
            "unit": "ns",
            "range": "± 85248.40018635736"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 24580558.085858587,
            "unit": "ns",
            "range": "± 14168213.528663862"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 16151907.141414141,
            "unit": "ns",
            "range": "± 2399145.618094398"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21083885.7125,
            "unit": "ns",
            "range": "± 2789251.414946104"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13859215.235294119,
            "unit": "ns",
            "range": "± 277437.1195639494"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21868208.31707317,
            "unit": "ns",
            "range": "± 7809994.186249407"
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
        "date": 1793655752628,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 533428.4166666666,
            "unit": "ns",
            "range": "± 4722.685820172734"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1559930.7142857143,
            "unit": "ns",
            "range": "± 22133.3599179664"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 835530.5,
            "unit": "ns",
            "range": "± 12798.516645820067"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2951242.1428571427,
            "unit": "ns",
            "range": "± 13946.202844707024"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 712899.2727272727,
            "unit": "ns",
            "range": "± 17109.901349335207"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2266159.287234043,
            "unit": "ns",
            "range": "± 291804.8304687486"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1666919.4285714286,
            "unit": "ns",
            "range": "± 7654.487770776503"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10239131.642105263,
            "unit": "ns",
            "range": "± 746155.2979074959"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3424380.785714286,
            "unit": "ns",
            "range": "± 45040.576405620624"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 20841153.24,
            "unit": "ns",
            "range": "± 6122690.703990653"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2646856.1428571427,
            "unit": "ns",
            "range": "± 18615.97768608437"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 18123764.57142857,
            "unit": "ns",
            "range": "± 426444.6147092927"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6707590.916666667,
            "unit": "ns",
            "range": "± 29094.86393431082"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 25969688.96,
            "unit": "ns",
            "range": "± 13910682.755196778"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 15968538.848484848,
            "unit": "ns",
            "range": "± 2398176.7716241777"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21251829.85,
            "unit": "ns",
            "range": "± 2806878.49241297"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11310497.69,
            "unit": "ns",
            "range": "± 3267941.4997918475"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22267815.726190478,
            "unit": "ns",
            "range": "± 8127063.545780652"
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
        "date": 1793672331332,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 427848.48387096776,
            "unit": "ns",
            "range": "± 63954.27433562149"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1021433.8315789474,
            "unit": "ns",
            "range": "± 138296.23654689657"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 638144.7789473684,
            "unit": "ns",
            "range": "± 191146.24739517938"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1923926.6,
            "unit": "ns",
            "range": "± 274776.0078804627"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 499242.14130434784,
            "unit": "ns",
            "range": "± 49162.50492272049"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1290197.0303030303,
            "unit": "ns",
            "range": "± 334649.0443711434"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 609739.1052631579,
            "unit": "ns",
            "range": "± 13415.476472652921"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 4210087.736263736,
            "unit": "ns",
            "range": "± 791615.6485720666"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1125239.8125,
            "unit": "ns",
            "range": "± 21319.124219719564"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 10488944.136363637,
            "unit": "ns",
            "range": "± 1983034.424600465"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 901535.6923076923,
            "unit": "ns",
            "range": "± 5174.8955929019385"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 6535408.072916667,
            "unit": "ns",
            "range": "± 1039242.2350929371"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 2903159.2448979593,
            "unit": "ns",
            "range": "± 476532.8096192643"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 16094776.039325843,
            "unit": "ns",
            "range": "± 2282559.1189851128"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 6235189.653061224,
            "unit": "ns",
            "range": "± 918896.1417225925"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22880726.97,
            "unit": "ns",
            "range": "± 15918847.132366646"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 4457435.838383839,
            "unit": "ns",
            "range": "± 661038.3465779613"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 19312338.31,
            "unit": "ns",
            "range": "± 9978889.572781615"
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
        "date": 1793758616637,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 345127.5,
            "unit": "ns",
            "range": "± 7387.4156290593655"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 772332.9090909091,
            "unit": "ns",
            "range": "± 17961.11646932549"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 444817.25757575757,
            "unit": "ns",
            "range": "± 14057.450035546772"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1452701.5625,
            "unit": "ns",
            "range": "± 27873.320089214943"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 432700.7894736842,
            "unit": "ns",
            "range": "± 9300.447244795077"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 885135.0666666667,
            "unit": "ns",
            "range": "± 15618.390732295906"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 595682.1428571428,
            "unit": "ns",
            "range": "± 7680.406648460372"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 3831720.2448979593,
            "unit": "ns",
            "range": "± 788271.09709986"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1077592.5,
            "unit": "ns",
            "range": "± 13673.680134790759"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 10425981.091836736,
            "unit": "ns",
            "range": "± 2134000.021548609"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 932458.8461538461,
            "unit": "ns",
            "range": "± 10656.85876048968"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 6987019.90625,
            "unit": "ns",
            "range": "± 1229621.1981314823"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 1877544.2142857143,
            "unit": "ns",
            "range": "± 16775.511553261986"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 15873822.73,
            "unit": "ns",
            "range": "± 3466940.857309015"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 3910228.3333333335,
            "unit": "ns",
            "range": "± 22978.350808506428"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20521130.3,
            "unit": "ns",
            "range": "± 13312973.6861654"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 4538887.5,
            "unit": "ns",
            "range": "± 735358.3491049372"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 18576377.58,
            "unit": "ns",
            "range": "± 10575229.666576149"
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
        "date": 1793972860984,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 539616.2631578947,
            "unit": "ns",
            "range": "± 11536.175988034362"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1332067.625,
            "unit": "ns",
            "range": "± 24540.13203679502"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 819693.36,
            "unit": "ns",
            "range": "± 21138.837042041832"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2601278.2666666666,
            "unit": "ns",
            "range": "± 31562.41461763086"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 677914.52,
            "unit": "ns",
            "range": "± 17537.080114051674"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1596863.888888889,
            "unit": "ns",
            "range": "± 32259.844720622772"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1265352.142857143,
            "unit": "ns",
            "range": "± 21137.51772726234"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 9760831.638297873,
            "unit": "ns",
            "range": "± 1489741.580363397"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2435340.785714286,
            "unit": "ns",
            "range": "± 35155.691947893225"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 15749170.232558139,
            "unit": "ns",
            "range": "± 1668432.5975420193"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1919417.2142857143,
            "unit": "ns",
            "range": "± 21037.178731688593"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 13214888.324742269,
            "unit": "ns",
            "range": "± 860461.6723206164"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 4852245.615384615,
            "unit": "ns",
            "range": "± 43572.8281033384"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 40442791.84,
            "unit": "ns",
            "range": "± 1077123.7098616962"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 12396878.153846154,
            "unit": "ns",
            "range": "± 177009.4176213261"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 18831728.4375,
            "unit": "ns",
            "range": "± 4380698.587397929"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 9678898.09,
            "unit": "ns",
            "range": "± 1835360.216422445"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23963181.891304348,
            "unit": "ns",
            "range": "± 15010107.2918592"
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
        "date": 1793980422298,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 397209,
            "unit": "ns",
            "range": "± 43553.871035134885"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 774389.8095238095,
            "unit": "ns",
            "range": "± 18317.035610652307"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 476369.24324324325,
            "unit": "ns",
            "range": "± 15999.248606324203"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1445900,
            "unit": "ns",
            "range": "± 16124.016274433048"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 435974.1956521739,
            "unit": "ns",
            "range": "± 10988.053200200426"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 914352.6,
            "unit": "ns",
            "range": "± 24217.568402573645"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 627045.9230769231,
            "unit": "ns",
            "range": "± 4281.411088678172"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 4012238.4105263157,
            "unit": "ns",
            "range": "± 849926.7228360199"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1051397.55,
            "unit": "ns",
            "range": "± 20788.59717419751"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 10101239.909090908,
            "unit": "ns",
            "range": "± 2324660.025923576"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 910233.4666666667,
            "unit": "ns",
            "range": "± 9175.083821078124"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 6672712.4387755105,
            "unit": "ns",
            "range": "± 1207695.2842740994"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 1908972.4666666666,
            "unit": "ns",
            "range": "± 30508.252630270075"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 18661709.03030303,
            "unit": "ns",
            "range": "± 4215052.472887152"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 4060462.5384615385,
            "unit": "ns",
            "range": "± 48933.1435832187"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22776307.95,
            "unit": "ns",
            "range": "± 16872630.421905722"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 2929568.785714286,
            "unit": "ns",
            "range": "± 16027.748501504275"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 19708955.72,
            "unit": "ns",
            "range": "± 10501360.078050215"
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
        "date": 1794002706354,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 415272.09523809527,
            "unit": "ns",
            "range": "± 57623.40950383137"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 922970.9444444445,
            "unit": "ns",
            "range": "± 102240.91905788136"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 531073.1612903225,
            "unit": "ns",
            "range": "± 60361.131541798575"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1470210,
            "unit": "ns",
            "range": "± 16504.743341513396"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 459585.9864864865,
            "unit": "ns",
            "range": "± 15522.689428384827"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 932595.4285714285,
            "unit": "ns",
            "range": "± 15708.393472742702"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 652100.1333333333,
            "unit": "ns",
            "range": "± 6013.891536228751"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 4173921.5707070706,
            "unit": "ns",
            "range": "± 968489.3804278049"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1084828.5,
            "unit": "ns",
            "range": "± 13979.340260376546"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 10002176.422680411,
            "unit": "ns",
            "range": "± 2187907.0645130905"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 953733.7142857143,
            "unit": "ns",
            "range": "± 14830.982323545486"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 7475204.7272727275,
            "unit": "ns",
            "range": "± 1523210.1047537979"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 1965128.2,
            "unit": "ns",
            "range": "± 28761.691543738227"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 15959952.494949495,
            "unit": "ns",
            "range": "± 3822690.7017718614"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 4145603.8571428573,
            "unit": "ns",
            "range": "± 50375.56694677282"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 19775893.92,
            "unit": "ns",
            "range": "± 11322063.553186057"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 3109581.076923077,
            "unit": "ns",
            "range": "± 38605.46522938071"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 18405523.17,
            "unit": "ns",
            "range": "± 10850401.18091325"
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
        "date": 1794021423786,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 657520.4893617021,
            "unit": "ns",
            "range": "± 78611.583774241"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1531455.5714285714,
            "unit": "ns",
            "range": "± 17067.10266842341"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 854663.9411764706,
            "unit": "ns",
            "range": "± 16708.03203354074"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2935657.4615384615,
            "unit": "ns",
            "range": "± 37065.66515122269"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 724481.1764705882,
            "unit": "ns",
            "range": "± 14571.361369289138"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1833031.923076923,
            "unit": "ns",
            "range": "± 28717.001243344617"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1656421.857142857,
            "unit": "ns",
            "range": "± 13541.581806575472"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11711459.322916666,
            "unit": "ns",
            "range": "± 1216408.3898547695"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3391759.1666666665,
            "unit": "ns",
            "range": "± 27256.560897376265"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 20911551.25,
            "unit": "ns",
            "range": "± 6600643.800534626"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2655835.4166666665,
            "unit": "ns",
            "range": "± 18201.036101668567"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16617652.47,
            "unit": "ns",
            "range": "± 3499248.75329854"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8497032.732323233,
            "unit": "ns",
            "range": "± 735834.3262888986"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26481853.91,
            "unit": "ns",
            "range": "± 15054268.158358654"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 19069873.730769232,
            "unit": "ns",
            "range": "± 774330.7304796332"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20572688.9,
            "unit": "ns",
            "range": "± 1481245.8375529326"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11226843.6,
            "unit": "ns",
            "range": "± 2579644.2924725027"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22291526.976744186,
            "unit": "ns",
            "range": "± 7566422.13342127"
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
        "date": 1794061047525,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 488927.51075268816,
            "unit": "ns",
            "range": "± 63632.86617752869"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1018150.3333333334,
            "unit": "ns",
            "range": "± 15294.478152339196"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 735365.7804878049,
            "unit": "ns",
            "range": "± 63475.69724599171"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2004487.5714285714,
            "unit": "ns",
            "range": "± 17388.749954913535"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 515704.90625,
            "unit": "ns",
            "range": "± 15565.114814368566"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1211912.205882353,
            "unit": "ns",
            "range": "± 24224.78018931417"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 979660.6428571428,
            "unit": "ns",
            "range": "± 13665.064910803882"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 6826013.263157895,
            "unit": "ns",
            "range": "± 921783.8476091174"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1845252.7142857143,
            "unit": "ns",
            "range": "± 23025.69937525851"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 13239982.79,
            "unit": "ns",
            "range": "± 1827225.5397741832"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1467330.8,
            "unit": "ns",
            "range": "± 12722.252822739936"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 11142484.041666666,
            "unit": "ns",
            "range": "± 547420.7943566655"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3727417.9615384615,
            "unit": "ns",
            "range": "± 22962.306038430987"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 29168879.328571428,
            "unit": "ns",
            "range": "± 951956.4648351213"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 7821210.428571428,
            "unit": "ns",
            "range": "± 34240.7662246094"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 15507636.090361446,
            "unit": "ns",
            "range": "± 5104251.456921109"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7167153.230769231,
            "unit": "ns",
            "range": "± 70860.40573215511"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21933763.388888888,
            "unit": "ns",
            "range": "± 14988699.251804711"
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
        "date": 1794064413016,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 486607.23913043475,
            "unit": "ns",
            "range": "± 11952.500207135787"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 999928.3461538461,
            "unit": "ns",
            "range": "± 13819.952543612164"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 679801.0730337079,
            "unit": "ns",
            "range": "± 57564.298246689425"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1761327.3666666667,
            "unit": "ns",
            "range": "± 25003.479337503257"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 714626.5268817204,
            "unit": "ns",
            "range": "± 56513.05583160321"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1161151.4117647058,
            "unit": "ns",
            "range": "± 23112.03151515143"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 846923.6153846154,
            "unit": "ns",
            "range": "± 13856.593656321536"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 5539066.97,
            "unit": "ns",
            "range": "± 1164840.1851363017"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1485112.5714285714,
            "unit": "ns",
            "range": "± 22731.58125642786"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 11540686.884615384,
            "unit": "ns",
            "range": "± 172358.32019156028"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1207782.2692307692,
            "unit": "ns",
            "range": "± 9156.439220150358"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 7912745.456521739,
            "unit": "ns",
            "range": "± 909091.1776208924"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 2478909.1,
            "unit": "ns",
            "range": "± 21518.27097342429"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 16487484.94,
            "unit": "ns",
            "range": "± 6169735.729617191"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 5237316.285714285,
            "unit": "ns",
            "range": "± 43331.60644189371"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20161306.89,
            "unit": "ns",
            "range": "± 12757090.780676149"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 6982422.621212121,
            "unit": "ns",
            "range": "± 1446172.434387282"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21444179,
            "unit": "ns",
            "range": "± 15497191.368203796"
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
        "date": 1794100486801,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 677733.9736842106,
            "unit": "ns",
            "range": "± 100448.72982017242"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1549089.4,
            "unit": "ns",
            "range": "± 22941.785585009973"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 859928.2333333333,
            "unit": "ns",
            "range": "± 15714.445631177643"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2877644.1666666665,
            "unit": "ns",
            "range": "± 43921.97979958499"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 717553.25,
            "unit": "ns",
            "range": "± 11438.58675711296"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1792657.2666666666,
            "unit": "ns",
            "range": "± 22095.94497855292"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1681898.3,
            "unit": "ns",
            "range": "± 18652.647671883704"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11836578.715789475,
            "unit": "ns",
            "range": "± 673966.3471845855"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3398874.4285714286,
            "unit": "ns",
            "range": "± 30773.86889120325"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 17236389.93,
            "unit": "ns",
            "range": "± 5002604.60905374"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2600727.714285714,
            "unit": "ns",
            "range": "± 22631.084652032754"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16964679.75471698,
            "unit": "ns",
            "range": "± 706335.6988465708"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8042992.197916667,
            "unit": "ns",
            "range": "± 547377.7607452043"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 24570273.6,
            "unit": "ns",
            "range": "± 14291281.836048644"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 17149911.31,
            "unit": "ns",
            "range": "± 2865255.8906276273"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20648415.746913582,
            "unit": "ns",
            "range": "± 2596643.7156863404"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13544360.538461538,
            "unit": "ns",
            "range": "± 125650.6490576255"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 19706510.49382716,
            "unit": "ns",
            "range": "± 4147963.2657075063"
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
        "date": 1794445640423,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 569585.3333333334,
            "unit": "ns",
            "range": "± 10376.732507095358"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1460405.1333333333,
            "unit": "ns",
            "range": "± 19092.23983292938"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 822794.7142857143,
            "unit": "ns",
            "range": "± 14120.316783483791"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2920374.466666667,
            "unit": "ns",
            "range": "± 37303.81050215852"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 704422.4117647059,
            "unit": "ns",
            "range": "± 13698.081147823332"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2128938.6363636362,
            "unit": "ns",
            "range": "± 119692.70332634068"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1634821.8461538462,
            "unit": "ns",
            "range": "± 11629.199842394959"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11457344.689473685,
            "unit": "ns",
            "range": "± 1193402.9895667327"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3424435.785714286,
            "unit": "ns",
            "range": "± 20900.893592154127"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 16965564.05,
            "unit": "ns",
            "range": "± 4562075.219964078"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2613016.4285714286,
            "unit": "ns",
            "range": "± 27111.339278879335"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17067972.905660376,
            "unit": "ns",
            "range": "± 707813.5695136295"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 7578368.21978022,
            "unit": "ns",
            "range": "± 433711.6907007798"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 25214628.21,
            "unit": "ns",
            "range": "± 13803409.697450718"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 17895646.583333332,
            "unit": "ns",
            "range": "± 224219.59974034317"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20976788.5625,
            "unit": "ns",
            "range": "± 2572798.1612730436"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11627359.94,
            "unit": "ns",
            "range": "± 2735526.8008537325"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 20246533.7625,
            "unit": "ns",
            "range": "± 4950671.354675521"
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
        "date": 1794489197190,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 553176.1,
            "unit": "ns",
            "range": "± 12558.403841336894"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1512185.2333333334,
            "unit": "ns",
            "range": "± 24924.017700851942"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 867237.5,
            "unit": "ns",
            "range": "± 19970.803237410568"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2961649.4285714286,
            "unit": "ns",
            "range": "± 29536.08209452475"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 702166,
            "unit": "ns",
            "range": "± 8577.84906022483"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1813280.857142857,
            "unit": "ns",
            "range": "± 27702.583408709077"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1661870.0333333334,
            "unit": "ns",
            "range": "± 18767.683466406772"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10408737.06185567,
            "unit": "ns",
            "range": "± 870785.091462438"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3385182.785714286,
            "unit": "ns",
            "range": "± 37220.84811619708"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 19745332.93,
            "unit": "ns",
            "range": "± 6715622.506301405"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2646457.423076923,
            "unit": "ns",
            "range": "± 26089.22721629734"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 14803598.823232323,
            "unit": "ns",
            "range": "± 2934162.72913827"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8449475.42857143,
            "unit": "ns",
            "range": "± 508238.96540146397"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 24926251.22,
            "unit": "ns",
            "range": "± 13945789.260492848"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 17422292.884615384,
            "unit": "ns",
            "range": "± 267222.0909747603"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22019227.217948716,
            "unit": "ns",
            "range": "± 3681504.905413925"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11603858.27,
            "unit": "ns",
            "range": "± 3029424.2954132548"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22828755.827586208,
            "unit": "ns",
            "range": "± 7467596.356461557"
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
        "date": 1794493130803,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 540227.7068965518,
            "unit": "ns",
            "range": "± 75617.76870307082"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1384664.6914893617,
            "unit": "ns",
            "range": "± 244929.17112499903"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 813258.0104166666,
            "unit": "ns",
            "range": "± 193049.5661399177"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1967069.3076923077,
            "unit": "ns",
            "range": "± 25079.018529388984"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 592654.5054945055,
            "unit": "ns",
            "range": "± 59910.68629317656"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1229036.0454545454,
            "unit": "ns",
            "range": "± 29577.88741848702"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 995510.3333333334,
            "unit": "ns",
            "range": "± 23657.605515633517"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7113235.212121212,
            "unit": "ns",
            "range": "± 335019.03217980434"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1864753.7333333334,
            "unit": "ns",
            "range": "± 18858.046529898307"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 12757893.989795918,
            "unit": "ns",
            "range": "± 1836105.3600757476"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1510528.9705882352,
            "unit": "ns",
            "range": "± 26144.950595472656"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 11918298.656565657,
            "unit": "ns",
            "range": "± 1295383.7449380935"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3729739.1666666665,
            "unit": "ns",
            "range": "± 50542.79404953127"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 37118868.058823526,
            "unit": "ns",
            "range": "± 754481.812586913"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 10906084.54,
            "unit": "ns",
            "range": "± 1457320.7098319293"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 17564578.517647058,
            "unit": "ns",
            "range": "± 8343622.191365144"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7197292.6122448975,
            "unit": "ns",
            "range": "± 878279.1749193082"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22390283.641414143,
            "unit": "ns",
            "range": "± 13929498.760733264"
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
        "date": 1794496245486,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 642128.7989690722,
            "unit": "ns",
            "range": "± 166935.01973991535"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1443288.0425531915,
            "unit": "ns",
            "range": "± 254544.7375638299"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 768104.9347826086,
            "unit": "ns",
            "range": "± 120659.21642467052"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2583616.787234043,
            "unit": "ns",
            "range": "± 310030.68263058155"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 637532.4065934066,
            "unit": "ns",
            "range": "± 101036.78177629485"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1588021.84375,
            "unit": "ns",
            "range": "± 166661.3582088149"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1007198.4193548387,
            "unit": "ns",
            "range": "± 30265.988415793498"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7428960.8,
            "unit": "ns",
            "range": "± 413114.76494284207"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1835887.2142857143,
            "unit": "ns",
            "range": "± 32367.314567865604"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 14487389.984848484,
            "unit": "ns",
            "range": "± 2095105.9519843557"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1446767.7,
            "unit": "ns",
            "range": "± 18431.286929721275"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 10407571.474226804,
            "unit": "ns",
            "range": "± 1064635.4148231242"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 5031003.595238095,
            "unit": "ns",
            "range": "± 607684.0538525274"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 19872566.16,
            "unit": "ns",
            "range": "± 9768938.92378254"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 8011679.666666667,
            "unit": "ns",
            "range": "± 65343.48679142095"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 24050906.70707071,
            "unit": "ns",
            "range": "± 13638181.242221491"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 8013574.91,
            "unit": "ns",
            "range": "± 1037780.6622332069"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22585126.035353534,
            "unit": "ns",
            "range": "± 13933446.487670608"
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
        "date": 1794502318368,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 369851.38095238095,
            "unit": "ns",
            "range": "± 8609.279409312898"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 828198.3461538461,
            "unit": "ns",
            "range": "± 22613.148286237913"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 486550.9,
            "unit": "ns",
            "range": "± 11196.442909762858"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1510330.0714285714,
            "unit": "ns",
            "range": "± 17506.362559693218"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 450283.8846153846,
            "unit": "ns",
            "range": "± 11714.073144135384"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 953393.875,
            "unit": "ns",
            "range": "± 24316.89604014406"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 652148,
            "unit": "ns",
            "range": "± 10798.111800751947"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 4425432.646464647,
            "unit": "ns",
            "range": "± 881277.2388909472"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1110088.8461538462,
            "unit": "ns",
            "range": "± 8169.580648623219"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 9949447.53125,
            "unit": "ns",
            "range": "± 2038583.513179856"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 940988.7,
            "unit": "ns",
            "range": "± 10467.953881114632"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 7437304.367346939,
            "unit": "ns",
            "range": "± 1406205.593715828"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 2970932.8723404254,
            "unit": "ns",
            "range": "± 352181.90458374796"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 16475760.11,
            "unit": "ns",
            "range": "± 4436090.419512723"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 4242553,
            "unit": "ns",
            "range": "± 69897.53704837225"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21352925.73,
            "unit": "ns",
            "range": "± 15249894.276481492"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 2988976.785714286,
            "unit": "ns",
            "range": "± 42486.66950971178"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 19158363.57,
            "unit": "ns",
            "range": "± 10155940.078625174"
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
        "date": 1794511252032,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 461924.6595744681,
            "unit": "ns",
            "range": "± 85148.72227879181"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1143370.5957446808,
            "unit": "ns",
            "range": "± 266562.55311205995"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 710760.0102040817,
            "unit": "ns",
            "range": "± 247347.9036406258"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2380464.936170213,
            "unit": "ns",
            "range": "± 530043.4277011194"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 665559.1808510638,
            "unit": "ns",
            "range": "± 134116.3395332785"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1521557.8709677418,
            "unit": "ns",
            "range": "± 197492.504791251"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 906380,
            "unit": "ns",
            "range": "± 132189.54551232693"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 4577534.464705883,
            "unit": "ns",
            "range": "± 965435.4051115566"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1171480.1538461538,
            "unit": "ns",
            "range": "± 13986.280824711492"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 12210088.070707072,
            "unit": "ns",
            "range": "± 1508981.3309107195"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 959438.9615384615,
            "unit": "ns",
            "range": "± 7873.976172762448"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 7714079.52,
            "unit": "ns",
            "range": "± 1310009.3700267177"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 1925472.923076923,
            "unit": "ns",
            "range": "± 14103.038085589564"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 17941389.136363637,
            "unit": "ns",
            "range": "± 5431527.342027288"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 6300453.170103093,
            "unit": "ns",
            "range": "± 1167212.6808097386"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21679021.05,
            "unit": "ns",
            "range": "± 15287991.002942346"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 4608747.478947368,
            "unit": "ns",
            "range": "± 701828.0439530902"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 18803305.01,
            "unit": "ns",
            "range": "± 10012329.303582614"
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
        "date": 1794627672996,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 429082.94680851063,
            "unit": "ns",
            "range": "± 86215.55050521047"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 756275.9615384615,
            "unit": "ns",
            "range": "± 20519.40564535098"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 443201.4666666667,
            "unit": "ns",
            "range": "± 13027.945802914523"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1407072.7272727273,
            "unit": "ns",
            "range": "± 33926.08793663046"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 429240.76470588235,
            "unit": "ns",
            "range": "± 8715.818726096619"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 876092.3571428572,
            "unit": "ns",
            "range": "± 13713.230724417162"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 618125.9523809524,
            "unit": "ns",
            "range": "± 14362.81767786596"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 3818563.5515463916,
            "unit": "ns",
            "range": "± 827038.3220032213"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1029115.5,
            "unit": "ns",
            "range": "± 6813.911457170092"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 10421559.94736842,
            "unit": "ns",
            "range": "± 2388313.1409607218"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 866101.8461538461,
            "unit": "ns",
            "range": "± 6336.2930520159525"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 6794417.444444444,
            "unit": "ns",
            "range": "± 1213357.26963226"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 1776397.3666666667,
            "unit": "ns",
            "range": "± 14994.91969619171"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 17651876.4,
            "unit": "ns",
            "range": "± 745443.2848877286"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 3874314,
            "unit": "ns",
            "range": "± 29655.61882438373"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 19892201.3,
            "unit": "ns",
            "range": "± 12998842.200113468"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 2789763.4,
            "unit": "ns",
            "range": "± 39700.15375968785"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 18385546.17,
            "unit": "ns",
            "range": "± 10368401.05954764"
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
        "date": 1794629781392,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 708800.1086956522,
            "unit": "ns",
            "range": "± 85840.9352807748"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 2010100.8260869565,
            "unit": "ns",
            "range": "± 322220.12107068143"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 956303.5340909091,
            "unit": "ns",
            "range": "± 75993.26650985536"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3709694.8263157895,
            "unit": "ns",
            "range": "± 341673.12794433325"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 818563.0752688173,
            "unit": "ns",
            "range": "± 65212.11375484394"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2487526.5833333335,
            "unit": "ns",
            "range": "± 509967.3073133148"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 2048308.873493976,
            "unit": "ns",
            "range": "± 210930.37687250806"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 12816917.204081632,
            "unit": "ns",
            "range": "± 2896689.2218690873"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3485490.6428571427,
            "unit": "ns",
            "range": "± 52342.08918790829"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 18539414.34,
            "unit": "ns",
            "range": "± 5363065.469284669"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2742043.785714286,
            "unit": "ns",
            "range": "± 46157.194694082886"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16464761.09,
            "unit": "ns",
            "range": "± 3744755.9003384258"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6971337.714285715,
            "unit": "ns",
            "range": "± 84504.63447320834"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 27092851.09,
            "unit": "ns",
            "range": "± 17037575.44260425"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 17345465.35714286,
            "unit": "ns",
            "range": "± 297616.9201914556"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 23981501.55421687,
            "unit": "ns",
            "range": "± 6192501.8402853105"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 14895955,
            "unit": "ns",
            "range": "± 184581.0265022258"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23371952.244186047,
            "unit": "ns",
            "range": "± 8241742.284691661"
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
        "date": 1794660207447,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 578750.9382022471,
            "unit": "ns",
            "range": "± 67182.26793394948"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1104922.7173913044,
            "unit": "ns",
            "range": "± 27940.966723622732"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 725616.6235955056,
            "unit": "ns",
            "range": "± 70214.60732960384"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1924390.923076923,
            "unit": "ns",
            "range": "± 30980.47789458586"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 673036.4175824176,
            "unit": "ns",
            "range": "± 39730.53788909761"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1526941.8368421053,
            "unit": "ns",
            "range": "± 164658.40085194373"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 908822.1052631579,
            "unit": "ns",
            "range": "± 20020.758479623477"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 5632164.585858586,
            "unit": "ns",
            "range": "± 888392.7488001087"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1594784.1666666667,
            "unit": "ns",
            "range": "± 21096.184240848143"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 12925553.303030303,
            "unit": "ns",
            "range": "± 3057996.683985953"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1326970.8235294118,
            "unit": "ns",
            "range": "± 27014.09020130813"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 10107798.453608247,
            "unit": "ns",
            "range": "± 1078798.7837123715"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 2699180.933333333,
            "unit": "ns",
            "range": "± 38282.436535135355"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 18628917.67,
            "unit": "ns",
            "range": "± 7597699.225236749"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 5781334.1,
            "unit": "ns",
            "range": "± 43266.010611762475"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20070466.94,
            "unit": "ns",
            "range": "± 12768378.094479658"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 4280420.533333333,
            "unit": "ns",
            "range": "± 34008.231730119755"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 19545856.15,
            "unit": "ns",
            "range": "± 10616421.26231462"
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
        "date": 1794663175840,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 769627.4278350516,
            "unit": "ns",
            "range": "± 157321.72305900784"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1340112,
            "unit": "ns",
            "range": "± 14943.358442647841"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 913067.4235294118,
            "unit": "ns",
            "range": "± 66307.59569187781"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2449835.6666666665,
            "unit": "ns",
            "range": "± 49837.11797593295"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 822893.3595505618,
            "unit": "ns",
            "range": "± 51687.32608770285"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2000417.305263158,
            "unit": "ns",
            "range": "± 214972.80252009092"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1145805.5714285714,
            "unit": "ns",
            "range": "± 19345.77347883784"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 5069375.428571428,
            "unit": "ns",
            "range": "± 37433.49258138571"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2030685.3,
            "unit": "ns",
            "range": "± 21810.53723776652"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 16071222.69,
            "unit": "ns",
            "range": "± 4705358.722842194"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1662433.1923076923,
            "unit": "ns",
            "range": "± 22492.267887671296"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 12228727.74226804,
            "unit": "ns",
            "range": "± 1646860.9307501833"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3514985.3333333335,
            "unit": "ns",
            "range": "± 42142.883950875614"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 20593733.21212121,
            "unit": "ns",
            "range": "± 7884183.113888824"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 7467427.230769231,
            "unit": "ns",
            "range": "± 116814.74801878532"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 23520980.285714287,
            "unit": "ns",
            "range": "± 14918995.233754443"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 8101498.075757576,
            "unit": "ns",
            "range": "± 1632064.5358935196"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23353807.326530613,
            "unit": "ns",
            "range": "± 13607413.978375815"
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
        "date": 1794703577398,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 412716.42307692306,
            "unit": "ns",
            "range": "± 11144.887689602176"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1012909.5666666667,
            "unit": "ns",
            "range": "± 17956.42232687103"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 618776.6590909091,
            "unit": "ns",
            "range": "± 23172.584354615607"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2939615.948979592,
            "unit": "ns",
            "range": "± 657205.8217863123"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 585076.5,
            "unit": "ns",
            "range": "± 62640.85379532192"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1184950.7333333334,
            "unit": "ns",
            "range": "± 19034.79893123069"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 969243.7333333333,
            "unit": "ns",
            "range": "± 11905.351434584045"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7274449.39,
            "unit": "ns",
            "range": "± 1293865.7823234499"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1855288.4666666666,
            "unit": "ns",
            "range": "± 22826.316738319725"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 15183696.29,
            "unit": "ns",
            "range": "± 4003903.0610801824"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1444905.642857143,
            "unit": "ns",
            "range": "± 12693.506811371304"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 9965109.895833334,
            "unit": "ns",
            "range": "± 970594.3273486389"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3692523,
            "unit": "ns",
            "range": "± 42686.893905187426"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 20424662.85,
            "unit": "ns",
            "range": "± 9714143.982708005"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 7637128.769230769,
            "unit": "ns",
            "range": "± 66266.91889391198"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21719003.8125,
            "unit": "ns",
            "range": "± 11981077.29917155"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7062980.131313131,
            "unit": "ns",
            "range": "± 965996.4980580739"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21114774.05050505,
            "unit": "ns",
            "range": "± 13035613.864424013"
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
        "date": 1794705574426,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 496387.0301204819,
            "unit": "ns",
            "range": "± 53606.08857422579"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1363323.1049382717,
            "unit": "ns",
            "range": "± 132541.91614567436"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 848888.6684210526,
            "unit": "ns",
            "range": "± 245468.6473292076"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3098495.556701031,
            "unit": "ns",
            "range": "± 824898.2010381137"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 639662.5326086957,
            "unit": "ns",
            "range": "± 96007.56749803129"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1242342.8076923077,
            "unit": "ns",
            "range": "± 19474.657016169396"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1195719.1626506024,
            "unit": "ns",
            "range": "± 154025.38773703296"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 5247730.230769231,
            "unit": "ns",
            "range": "± 76281.08828335046"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1830000.2857142857,
            "unit": "ns",
            "range": "± 25959.37624422072"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 13638385.282828283,
            "unit": "ns",
            "range": "± 2819884.20543168"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2072546.2323232323,
            "unit": "ns",
            "range": "± 253823.64508645775"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 9942180.295698924,
            "unit": "ns",
            "range": "± 950532.6042282656"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3843699.8571428573,
            "unit": "ns",
            "range": "± 39369.52128791459"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 19579145.07,
            "unit": "ns",
            "range": "± 9501133.051008016"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 10459393.02020202,
            "unit": "ns",
            "range": "± 1024896.932843722"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20453007.663043477,
            "unit": "ns",
            "range": "± 11333371.630913075"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7370043.25,
            "unit": "ns",
            "range": "± 905678.8422838382"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22834802.530612245,
            "unit": "ns",
            "range": "± 14763255.386016421"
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
        "date": 1795055596310,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 393348.5747126437,
            "unit": "ns",
            "range": "± 42905.4512885078"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 744448.7333333333,
            "unit": "ns",
            "range": "± 12207.462187804093"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 461532.2962962963,
            "unit": "ns",
            "range": "± 12833.889616093116"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1402035.5,
            "unit": "ns",
            "range": "± 12723.098562789708"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 420951.5625,
            "unit": "ns",
            "range": "± 7977.075779747446"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 856774.125,
            "unit": "ns",
            "range": "± 10464.604173912488"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 603417.5714285715,
            "unit": "ns",
            "range": "± 10533.523347384298"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 2660627.3571428573,
            "unit": "ns",
            "range": "± 24547.548007292495"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1051490.2666666666,
            "unit": "ns",
            "range": "± 14564.79704859174"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 10062168.9,
            "unit": "ns",
            "range": "± 2253067.7755742143"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 877449.9230769231,
            "unit": "ns",
            "range": "± 4677.6496673282845"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 6717510.17,
            "unit": "ns",
            "range": "± 1189257.0943171533"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 1744874.7333333334,
            "unit": "ns",
            "range": "± 9338.568278662318"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 15793718.391752576,
            "unit": "ns",
            "range": "± 2749936.2240405823"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 3844148.1333333333,
            "unit": "ns",
            "range": "± 22952.7089838049"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 18907920.73,
            "unit": "ns",
            "range": "± 8998252.790795466"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 2798801.533333333,
            "unit": "ns",
            "range": "± 17625.27714419049"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 20125955.19,
            "unit": "ns",
            "range": "± 8790893.336349705"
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
        "date": 1795219253626,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 330934.0333333333,
            "unit": "ns",
            "range": "± 9777.556723517855"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 722117.0333333333,
            "unit": "ns",
            "range": "± 12841.525509437102"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 447599.3333333333,
            "unit": "ns",
            "range": "± 9165.088806090718"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1407990.0666666667,
            "unit": "ns",
            "range": "± 11947.068932029591"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 412200.21428571426,
            "unit": "ns",
            "range": "± 6761.107933542475"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 843926.8235294118,
            "unit": "ns",
            "range": "± 16401.9699930957"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 593373.380952381,
            "unit": "ns",
            "range": "± 14009.123446797768"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 2595784.0384615385,
            "unit": "ns",
            "range": "± 13131.95881945635"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1041614.25,
            "unit": "ns",
            "range": "± 12426.252672357532"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 10081729.867346939,
            "unit": "ns",
            "range": "± 2288714.3964392547"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 880554.2857142857,
            "unit": "ns",
            "range": "± 12925.398541265544"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 5956291.527472528,
            "unit": "ns",
            "range": "± 940810.9686365664"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 1787990.9333333333,
            "unit": "ns",
            "range": "± 17476.42015674944"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 16038464.384615384,
            "unit": "ns",
            "range": "± 656056.7624631226"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 3817338.285714286,
            "unit": "ns",
            "range": "± 15413.203767342673"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21083106.24,
            "unit": "ns",
            "range": "± 12936933.043420764"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 2781804.1333333333,
            "unit": "ns",
            "range": "± 19774.86349913758"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 19026591.28,
            "unit": "ns",
            "range": "± 9097764.683024006"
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
        "date": 1795292066633,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 537434.8947368421,
            "unit": "ns",
            "range": "± 11867.384518993114"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1472247.2666666666,
            "unit": "ns",
            "range": "± 19200.018688482967"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 841068.125,
            "unit": "ns",
            "range": "± 15938.333371152707"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2895083.8,
            "unit": "ns",
            "range": "± 50114.5942760903"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 722829.125,
            "unit": "ns",
            "range": "± 18633.32580016246"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2175225.112359551,
            "unit": "ns",
            "range": "± 190225.75178458352"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1653946.4333333333,
            "unit": "ns",
            "range": "± 10159.991946472248"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11160867.020618556,
            "unit": "ns",
            "range": "± 1209422.4778033437"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3331616.785714286,
            "unit": "ns",
            "range": "± 23566.0026910625"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 22927551.702127658,
            "unit": "ns",
            "range": "± 884736.7794555796"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2635085.785714286,
            "unit": "ns",
            "range": "± 35596.29160715086"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 14945692.104166666,
            "unit": "ns",
            "range": "± 2814400.2830732986"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6604071.692307692,
            "unit": "ns",
            "range": "± 50345.63851414972"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26129441.05,
            "unit": "ns",
            "range": "± 14629447.260354972"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 16188920.40425532,
            "unit": "ns",
            "range": "± 2250450.107038777"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 25368921.792134833,
            "unit": "ns",
            "range": "± 9814343.296816556"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 12508352.714285715,
            "unit": "ns",
            "range": "± 166093.5744768262"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 20481856.7375,
            "unit": "ns",
            "range": "± 6406975.115290033"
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
        "date": 1795294608004,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 791490.4141414141,
            "unit": "ns",
            "range": "± 165166.3263431565"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1923250.5206185568,
            "unit": "ns",
            "range": "± 468855.9371181039"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 897567.5348837209,
            "unit": "ns",
            "range": "± 60250.88724046705"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2378729.5833333335,
            "unit": "ns",
            "range": "± 33351.447697781856"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 748479.1923076923,
            "unit": "ns",
            "range": "± 7568.38004886796"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1542157.375,
            "unit": "ns",
            "range": "± 28665.672966982653"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1578603,
            "unit": "ns",
            "range": "± 236638.1885691439"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 8255237.795918368,
            "unit": "ns",
            "range": "± 1386857.8859503535"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2092492.4666666666,
            "unit": "ns",
            "range": "± 38675.61230444593"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 17401367.64,
            "unit": "ns",
            "range": "± 4813043.106557519"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2371443.311111111,
            "unit": "ns",
            "range": "± 313190.95462007634"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 12164135.388888888,
            "unit": "ns",
            "range": "± 2298214.896987322"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3541085.1666666665,
            "unit": "ns",
            "range": "± 22552.871741485134"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 21466108.19,
            "unit": "ns",
            "range": "± 9998718.22341185"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 10320374.76923077,
            "unit": "ns",
            "range": "± 129604.90409069778"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21093099.155555554,
            "unit": "ns",
            "range": "± 11242730.882809633"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7800501.04040404,
            "unit": "ns",
            "range": "± 1007497.5326956261"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 18421843.477272727,
            "unit": "ns",
            "range": "± 9604001.444889715"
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
        "date": 1795392527806,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 533522.56,
            "unit": "ns",
            "range": "± 13717.534162766524"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1077217.625,
            "unit": "ns",
            "range": "± 27553.776324966864"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 757522.5,
            "unit": "ns",
            "range": "± 62359.77460794616"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1920915,
            "unit": "ns",
            "range": "± 39207.903583014995"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 631648.84,
            "unit": "ns",
            "range": "± 16861.47080545862"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1239796,
            "unit": "ns",
            "range": "± 15704.359427829635"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 915293.4130434783,
            "unit": "ns",
            "range": "± 22982.106753086777"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 6145894.45,
            "unit": "ns",
            "range": "± 962874.670762403"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1619384.8,
            "unit": "ns",
            "range": "± 20540.135217248622"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 11058475.202020202,
            "unit": "ns",
            "range": "± 2575914.0103068626"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1340776.55,
            "unit": "ns",
            "range": "± 29308.004249737503"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 10028259.989898989,
            "unit": "ns",
            "range": "± 981773.3278009946"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3750509.6565656564,
            "unit": "ns",
            "range": "± 665685.0968271856"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 18805438.21,
            "unit": "ns",
            "range": "± 7425658.592778936"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 5792779.2,
            "unit": "ns",
            "range": "± 55699.89788167095"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 16824512.522727273,
            "unit": "ns",
            "range": "± 10516252.869505955"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 6179573.530612245,
            "unit": "ns",
            "range": "± 815366.457949477"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 18753819.16,
            "unit": "ns",
            "range": "± 10530760.099571524"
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
        "date": 1795478353436,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 407835.2571428571,
            "unit": "ns",
            "range": "± 13368.033797399052"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1025656.8,
            "unit": "ns",
            "range": "± 13995.764074482373"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 622131.9615384615,
            "unit": "ns",
            "range": "± 17033.326515348126"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1963825.2857142857,
            "unit": "ns",
            "range": "± 19741.122905395583"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 573806.7692307692,
            "unit": "ns",
            "range": "± 43672.83557677683"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1193776.4285714286,
            "unit": "ns",
            "range": "± 14249.089491636276"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 977638.0333333333,
            "unit": "ns",
            "range": "± 13670.44814223454"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7417828.895833333,
            "unit": "ns",
            "range": "± 1276914.6677209295"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1851153.5714285714,
            "unit": "ns",
            "range": "± 12737.434053361621"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 13071605.762626262,
            "unit": "ns",
            "range": "± 1952330.6011243074"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1443216.0714285714,
            "unit": "ns",
            "range": "± 17603.708925041406"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 10324309.92631579,
            "unit": "ns",
            "range": "± 1179933.4825737337"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 4825665.390243903,
            "unit": "ns",
            "range": "± 481354.99930436234"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 19181878.9,
            "unit": "ns",
            "range": "± 9537138.277330255"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 7811065.916666667,
            "unit": "ns",
            "range": "± 59398.42102807774"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 17276927.10714286,
            "unit": "ns",
            "range": "± 8356404.094072894"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 5430865.166666667,
            "unit": "ns",
            "range": "± 80742.51059142302"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21366749.737373736,
            "unit": "ns",
            "range": "± 13674973.745854957"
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
        "date": 1795613183995,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 553207.2727272727,
            "unit": "ns",
            "range": "± 13576.237994700321"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1348865.3333333333,
            "unit": "ns",
            "range": "± 27398.01673157255"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 796708.552631579,
            "unit": "ns",
            "range": "± 17287.25290969455"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2526987.6,
            "unit": "ns",
            "range": "± 38395.11520976892"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 673039.1,
            "unit": "ns",
            "range": "± 10522.539398833344"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1626323.857142857,
            "unit": "ns",
            "range": "± 18115.47457862452"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1387192.9,
            "unit": "ns",
            "range": "± 17304.86787335534"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 8717984.380434783,
            "unit": "ns",
            "range": "± 568089.7251076221"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2724246,
            "unit": "ns",
            "range": "± 17421.673764860563"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 18714040.96153846,
            "unit": "ns",
            "range": "± 763723.6374244815"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2122716.4615384615,
            "unit": "ns",
            "range": "± 24723.77359147596"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 14359350,
            "unit": "ns",
            "range": "± 485304.18969924527"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6347444.073033708,
            "unit": "ns",
            "range": "± 536029.0236986597"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 21408683.77,
            "unit": "ns",
            "range": "± 11142740.873557514"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 13227170.641414141,
            "unit": "ns",
            "range": "± 1330310.8739861352"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 17697342.3875,
            "unit": "ns",
            "range": "± 2054775.4432479443"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 9117443.505050505,
            "unit": "ns",
            "range": "± 1701696.6485395636"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 18649081.69047619,
            "unit": "ns",
            "range": "± 8047991.520365269"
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
        "date": 1795615902425,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 526285.26,
            "unit": "ns",
            "range": "± 13478.383354715306"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1126452.5588235294,
            "unit": "ns",
            "range": "± 22955.371096626244"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 765993.0340909091,
            "unit": "ns",
            "range": "± 53277.24278734601"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2819024.975,
            "unit": "ns",
            "range": "± 344967.0362409799"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 717754.5222222222,
            "unit": "ns",
            "range": "± 42249.282963991354"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1312958.625,
            "unit": "ns",
            "range": "± 25384.602983895573"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1006170.3888888889,
            "unit": "ns",
            "range": "± 20817.784563540543"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 6109312.1736842105,
            "unit": "ns",
            "range": "± 934513.9831915641"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1715623.142857143,
            "unit": "ns",
            "range": "± 14938.302003482617"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 12518095.186868686,
            "unit": "ns",
            "range": "± 2971847.650818432"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1446079.8666666667,
            "unit": "ns",
            "range": "± 16542.651617935408"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 10141674.666666666,
            "unit": "ns",
            "range": "± 235366.37929817702"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 2930145.730769231,
            "unit": "ns",
            "range": "± 45702.575259595316"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 22571109.95,
            "unit": "ns",
            "range": "± 9570209.904352255"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 6302747,
            "unit": "ns",
            "range": "± 78872.07864522262"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 24389545.25,
            "unit": "ns",
            "range": "± 12021110.416559776"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 6856732.045454546,
            "unit": "ns",
            "range": "± 892269.3232572463"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22410936.242424242,
            "unit": "ns",
            "range": "± 14877196.09132767"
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
        "date": 1795785837717,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 513550.5164835165,
            "unit": "ns",
            "range": "± 34632.02127972275"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1445300.059139785,
            "unit": "ns",
            "range": "± 284364.86875776114"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 738989.869047619,
            "unit": "ns",
            "range": "± 72523.69187247688"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2713139.1494252873,
            "unit": "ns",
            "range": "± 394870.0033125276"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 607289.268292683,
            "unit": "ns",
            "range": "± 82586.03514619086"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1253471.923076923,
            "unit": "ns",
            "range": "± 12463.172011046106"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1335841.505376344,
            "unit": "ns",
            "range": "± 192359.02647323563"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7432778.129213483,
            "unit": "ns",
            "range": "± 1217343.0125674915"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1845943.5333333334,
            "unit": "ns",
            "range": "± 28522.034829901164"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 14280758.651515152,
            "unit": "ns",
            "range": "± 2422694.2353981016"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1504781.6333333333,
            "unit": "ns",
            "range": "± 22176.028444074043"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 11792626.959183674,
            "unit": "ns",
            "range": "± 1354763.5934578334"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3876711.433333333,
            "unit": "ns",
            "range": "± 44609.233194592394"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 32508456.285714287,
            "unit": "ns",
            "range": "± 902983.4761447788"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 10279157.117021276,
            "unit": "ns",
            "range": "± 928621.0594569847"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21827519.346938774,
            "unit": "ns",
            "range": "± 12121650.757410245"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7914298.03,
            "unit": "ns",
            "range": "± 1220650.2481099647"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21780220.36734694,
            "unit": "ns",
            "range": "± 14162613.486758852"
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
        "date": 1795791933020,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 494296.65168539324,
            "unit": "ns",
            "range": "± 85282.51292443748"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1372064.7127659575,
            "unit": "ns",
            "range": "± 192541.36210828414"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 633681.0666666667,
            "unit": "ns",
            "range": "± 18775.751390324287"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2690435.0736842104,
            "unit": "ns",
            "range": "± 376504.36456214637"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 591666.8111111111,
            "unit": "ns",
            "range": "± 55966.02253914029"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1449756.3414634147,
            "unit": "ns",
            "range": "± 128881.40030278"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1230571.6421052632,
            "unit": "ns",
            "range": "± 150103.2971139085"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7793653.642857143,
            "unit": "ns",
            "range": "± 1070750.0556271723"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1923135.5333333334,
            "unit": "ns",
            "range": "± 29739.345486761344"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 14172065.631313132,
            "unit": "ns",
            "range": "± 3020617.1018823576"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1510413.357142857,
            "unit": "ns",
            "range": "± 21869.81267411998"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 10751900.673684211,
            "unit": "ns",
            "range": "± 1189374.3746741745"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3856615.2333333334,
            "unit": "ns",
            "range": "± 54236.2811349781"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 19811360.84,
            "unit": "ns",
            "range": "± 9184548.21326554"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 11260176.136363637,
            "unit": "ns",
            "range": "± 1102548.2317347936"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 16839067.12195122,
            "unit": "ns",
            "range": "± 8187099.47613217"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7945058.58,
            "unit": "ns",
            "range": "± 1050049.4953894652"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21728155.20707071,
            "unit": "ns",
            "range": "± 15081536.914333656"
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
        "date": 1795878010613,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 333265.375,
            "unit": "ns",
            "range": "± 9566.077386500494"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 722735.1428571428,
            "unit": "ns",
            "range": "± 12801.165677733854"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 440221.93333333335,
            "unit": "ns",
            "range": "± 8144.55318836431"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1344262.857142857,
            "unit": "ns",
            "range": "± 10904.847276870416"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 431869.96,
            "unit": "ns",
            "range": "± 11316.391196254513"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 862665.5,
            "unit": "ns",
            "range": "± 13103.113844753523"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 605321.0333333333,
            "unit": "ns",
            "range": "± 10183.327675783636"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 2635999.076923077,
            "unit": "ns",
            "range": "± 10811.813110833435"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1027541,
            "unit": "ns",
            "range": "± 12421.162710347331"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 9294801.232323233,
            "unit": "ns",
            "range": "± 1609036.8575827312"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 862818.6538461539,
            "unit": "ns",
            "range": "± 3575.998831239412"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 5825127.659340659,
            "unit": "ns",
            "range": "± 919603.793371583"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 1774049.7333333334,
            "unit": "ns",
            "range": "± 24456.012767727247"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 14569716.783505155,
            "unit": "ns",
            "range": "± 2152304.4279524474"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 3837477.714285714,
            "unit": "ns",
            "range": "± 22872.426710001622"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 19421643.48,
            "unit": "ns",
            "range": "± 9034752.427951796"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 2800017.533333333,
            "unit": "ns",
            "range": "± 16048.484890065687"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 18806523.35,
            "unit": "ns",
            "range": "± 9794398.56546987"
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
        "date": 1795897934343,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 526894.1428571428,
            "unit": "ns",
            "range": "± 15011.975140149467"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1110508.1333333333,
            "unit": "ns",
            "range": "± 18596.739003179588"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 733009.0903614458,
            "unit": "ns",
            "range": "± 38893.31592679349"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2530859.295698925,
            "unit": "ns",
            "range": "± 238980.15154253872"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 619671.96875,
            "unit": "ns",
            "range": "± 18751.428822091388"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1277300.4333333333,
            "unit": "ns",
            "range": "± 20216.04563023663"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 921225.4705882353,
            "unit": "ns",
            "range": "± 18534.28633680579"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 6133021.540816327,
            "unit": "ns",
            "range": "± 1073357.482412272"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1587930.7142857143,
            "unit": "ns",
            "range": "± 22253.22535111422"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 12289674.55,
            "unit": "ns",
            "range": "± 540617.8984586793"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1342318.6875,
            "unit": "ns",
            "range": "± 24520.804996896684"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 9479032.58,
            "unit": "ns",
            "range": "± 1001249.5829313312"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 2712774.4,
            "unit": "ns",
            "range": "± 33248.56836832012"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 23783758.153846152,
            "unit": "ns",
            "range": "± 355586.76952605305"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 7724708.755319149,
            "unit": "ns",
            "range": "± 849801.0251744251"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20776698.639784947,
            "unit": "ns",
            "range": "± 15686722.987272186"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 4354419.25,
            "unit": "ns",
            "range": "± 26316.779839365536"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 19202550.848484848,
            "unit": "ns",
            "range": "± 10755982.744591767"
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
        "date": 1795902509120,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 397324.8064516129,
            "unit": "ns",
            "range": "± 43439.72043815131"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1088644.84375,
            "unit": "ns",
            "range": "± 328737.14291467215"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 633319.3453608247,
            "unit": "ns",
            "range": "± 186468.2022694788"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1408852,
            "unit": "ns",
            "range": "± 20287.073379560992"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 430603.7,
            "unit": "ns",
            "range": "± 9426.855386830253"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 904189.1666666666,
            "unit": "ns",
            "range": "± 16411.50912215774"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 617094.5,
            "unit": "ns",
            "range": "± 21872.55711077474"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 4046983.4791666665,
            "unit": "ns",
            "range": "± 808196.1370628705"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1049701.9444444445,
            "unit": "ns",
            "range": "± 18749.725612022798"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 8344551.108695652,
            "unit": "ns",
            "range": "± 1546944.5007020861"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 910976.8333333334,
            "unit": "ns",
            "range": "± 20898.37868192969"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 6456030.384210526,
            "unit": "ns",
            "range": "± 1130292.0835897683"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 1788038.1538461538,
            "unit": "ns",
            "range": "± 20501.36714484408"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 15938048.82,
            "unit": "ns",
            "range": "± 5090021.078706832"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 3873338.3571428573,
            "unit": "ns",
            "range": "± 23684.037284496208"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 18904897.22,
            "unit": "ns",
            "range": "± 10223870.778213369"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 2940172.25,
            "unit": "ns",
            "range": "± 41203.702812699645"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 19943364.01,
            "unit": "ns",
            "range": "± 11431674.996594943"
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
        "date": 1796143156331,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 440213.65591397847,
            "unit": "ns",
            "range": "± 82813.53054571176"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 781380.5333333333,
            "unit": "ns",
            "range": "± 14222.994490144003"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 628520.6914893617,
            "unit": "ns",
            "range": "± 175215.00311701695"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1460524.3076923077,
            "unit": "ns",
            "range": "± 18189.270616605347"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 455020.625,
            "unit": "ns",
            "range": "± 8799.268574716878"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 925324.9285714285,
            "unit": "ns",
            "range": "± 11196.184375555298"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 642524.8,
            "unit": "ns",
            "range": "± 9787.347059195503"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 4407566.957446809,
            "unit": "ns",
            "range": "± 837658.0740239058"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1097185.6,
            "unit": "ns",
            "range": "± 12934.277901319863"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 11030413.56122449,
            "unit": "ns",
            "range": "± 2257172.2342045824"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 967491.5789473684,
            "unit": "ns",
            "range": "± 18872.170482002177"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 6434155.955555555,
            "unit": "ns",
            "range": "± 957172.9722112466"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 1922579.142857143,
            "unit": "ns",
            "range": "± 20612.23879755066"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 18647355.29292929,
            "unit": "ns",
            "range": "± 4814970.911160589"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 4133652.933333333,
            "unit": "ns",
            "range": "± 34334.38224800879"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21675653.89,
            "unit": "ns",
            "range": "± 14580852.882898683"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 2970867.285714286,
            "unit": "ns",
            "range": "± 16145.454627939627"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 19086827.4,
            "unit": "ns",
            "range": "± 11935727.766891126"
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
        "date": 1796150109387,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 679521.9555555555,
            "unit": "ns",
            "range": "± 80872.90194394586"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1779130.9080459771,
            "unit": "ns",
            "range": "± 120883.31017696482"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 984093.1117647059,
            "unit": "ns",
            "range": "± 67007.37142979728"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 4043706.1379310344,
            "unit": "ns",
            "range": "± 459555.972444539"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 825674.713483146,
            "unit": "ns",
            "range": "± 65063.58081601128"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1810868.2857142857,
            "unit": "ns",
            "range": "± 19235.933243756117"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 2083806.094117647,
            "unit": "ns",
            "range": "± 331619.118604843"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11568120.828282828,
            "unit": "ns",
            "range": "± 1441117.2253362734"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3516963.933333333,
            "unit": "ns",
            "range": "± 64518.51020495332"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 21532540.16,
            "unit": "ns",
            "range": "± 6377994.777352065"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2643953.0833333335,
            "unit": "ns",
            "range": "± 35500.344685799966"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17278598.15,
            "unit": "ns",
            "range": "± 751283.3152142287"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6776944.466666667,
            "unit": "ns",
            "range": "± 118092.70488589321"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 25033291.58,
            "unit": "ns",
            "range": "± 16241282.333389742"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 15425013.227272727,
            "unit": "ns",
            "range": "± 3047332.3035642365"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 24792760.916666668,
            "unit": "ns",
            "range": "± 8132374.030374642"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13055555.75,
            "unit": "ns",
            "range": "± 104308.64177406396"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21671395.91860465,
            "unit": "ns",
            "range": "± 5863026.940148181"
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
        "date": 1796154003354,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 721033.0977011494,
            "unit": "ns",
            "range": "± 73738.58096058304"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1963493.912087912,
            "unit": "ns",
            "range": "± 302885.08608119754"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 1000413.7901234567,
            "unit": "ns",
            "range": "± 94310.34864010365"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3775707.795698925,
            "unit": "ns",
            "range": "± 492495.5987983781"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 844866.5340909091,
            "unit": "ns",
            "range": "± 62018.80838618636"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2464313.380952381,
            "unit": "ns",
            "range": "± 228005.87060609006"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 2157600.1315789474,
            "unit": "ns",
            "range": "± 261052.5481251202"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11888409.69587629,
            "unit": "ns",
            "range": "± 1611921.9874517915"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 4054409.3255813955,
            "unit": "ns",
            "range": "± 313462.15953033656"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 17182629.770833332,
            "unit": "ns",
            "range": "± 2843008.9617959517"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 3418802.6145833335,
            "unit": "ns",
            "range": "± 254156.92063360216"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15634167.93939394,
            "unit": "ns",
            "range": "± 2405223.811034742"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8059665.752688172,
            "unit": "ns",
            "range": "± 590927.5830005786"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 28197170.62,
            "unit": "ns",
            "range": "± 16820300.752446543"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 16002149.953608247,
            "unit": "ns",
            "range": "± 2536663.3325815853"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22340744.80120482,
            "unit": "ns",
            "range": "± 3850010.897469315"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11187064.92857143,
            "unit": "ns",
            "range": "± 1582054.2667514274"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23930326.886363637,
            "unit": "ns",
            "range": "± 8351927.688231002"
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
        "date": 1796158160672,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 628644.78125,
            "unit": "ns",
            "range": "± 67659.64061803884"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1406636.7717391304,
            "unit": "ns",
            "range": "± 147068.31822503693"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 768680.904494382,
            "unit": "ns",
            "range": "± 64069.31330061056"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2884287.2916666665,
            "unit": "ns",
            "range": "± 435742.86764512653"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 730371.9941176471,
            "unit": "ns",
            "range": "± 41571.209073973165"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1318031.5952380951,
            "unit": "ns",
            "range": "± 30708.53006072541"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 986016.119047619,
            "unit": "ns",
            "range": "± 22313.19967301012"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 6611942.479591837,
            "unit": "ns",
            "range": "± 1300311.3778234872"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1751850.3333333333,
            "unit": "ns",
            "range": "± 35126.60459135849"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 14488366.44,
            "unit": "ns",
            "range": "± 3504008.3650270333"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1447106.3666666667,
            "unit": "ns",
            "range": "± 19866.321083923005"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 9463742.366666667,
            "unit": "ns",
            "range": "± 1205174.7346915728"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 2916822.3571428573,
            "unit": "ns",
            "range": "± 19384.37366245591"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 20647718.54,
            "unit": "ns",
            "range": "± 8673963.57377992"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 9380780.07142857,
            "unit": "ns",
            "range": "± 1391168.0535901012"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20023534.04347826,
            "unit": "ns",
            "range": "± 13314811.648164166"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 6429741.224489796,
            "unit": "ns",
            "range": "± 1006110.5065299688"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22483950.111111112,
            "unit": "ns",
            "range": "± 14450384.782668669"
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
        "date": 1796162774695,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 658734.8333333334,
            "unit": "ns",
            "range": "± 133194.89147907443"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1449883.2705882352,
            "unit": "ns",
            "range": "± 144902.29588451824"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 790210.840425532,
            "unit": "ns",
            "range": "± 86179.14104799356"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2137027.1666666665,
            "unit": "ns",
            "range": "± 24368.27983944155"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 644442.3076923077,
            "unit": "ns",
            "range": "± 7878.357119186455"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1357274.25,
            "unit": "ns",
            "range": "± 30820.349516230857"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1309689.25,
            "unit": "ns",
            "range": "± 207072.27548416413"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 4276820.423076923,
            "unit": "ns",
            "range": "± 27725.23588857132"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1718644.3125,
            "unit": "ns",
            "range": "± 31187.356057049252"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 14888333.030303031,
            "unit": "ns",
            "range": "± 4984083.740716671"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2020760.1397849463,
            "unit": "ns",
            "range": "± 257327.89968682034"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 10323993.030612245,
            "unit": "ns",
            "range": "± 1551228.870187752"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 2900014.066666667,
            "unit": "ns",
            "range": "± 34654.211107674026"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 22250991.46,
            "unit": "ns",
            "range": "± 9326634.740976755"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 8654022.145833334,
            "unit": "ns",
            "range": "± 933832.1027527264"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 16861120.224137932,
            "unit": "ns",
            "range": "± 8781478.858358465"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7357251.58,
            "unit": "ns",
            "range": "± 1154201.7673437155"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 19336588.126262628,
            "unit": "ns",
            "range": "± 12258189.341231953"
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
        "date": 1796173116169,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 475573.0052631579,
            "unit": "ns",
            "range": "± 57761.181697420434"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1066489.4,
            "unit": "ns",
            "range": "± 18825.195266678413"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 622471.4,
            "unit": "ns",
            "range": "± 13797.674698830122"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2128240.3333333335,
            "unit": "ns",
            "range": "± 36453.88100574412"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 566550.7956989247,
            "unit": "ns",
            "range": "± 46724.45910835862"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1245084.5,
            "unit": "ns",
            "range": "± 26433.400954095938"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1012780,
            "unit": "ns",
            "range": "± 9887.657019402186"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7187251.078947368,
            "unit": "ns",
            "range": "± 772238.1688646427"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1880482.2666666666,
            "unit": "ns",
            "range": "± 21449.834916003652"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 14316447.838383839,
            "unit": "ns",
            "range": "± 2990852.351268057"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1529253.1666666667,
            "unit": "ns",
            "range": "± 19796.281049251458"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 11426508.606060605,
            "unit": "ns",
            "range": "± 523067.98563007475"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3728112.933333333,
            "unit": "ns",
            "range": "± 37292.675346443546"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 21272039.33,
            "unit": "ns",
            "range": "± 9865402.358526612"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 10920515.02,
            "unit": "ns",
            "range": "± 1392077.5330965805"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 19042513.35955056,
            "unit": "ns",
            "range": "± 9950741.135667823"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7838205.656565657,
            "unit": "ns",
            "range": "± 1280778.344217011"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 23088278.222222224,
            "unit": "ns",
            "range": "± 15975774.727410395"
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
        "date": 1796178839864,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 401949.54545454547,
            "unit": "ns",
            "range": "± 9874.106665932693"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1046272.4705882353,
            "unit": "ns",
            "range": "± 20750.943433726232"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 621205.8125,
            "unit": "ns",
            "range": "± 12082.983700056593"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2609747.8958333335,
            "unit": "ns",
            "range": "± 245060.0954271583"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 569740.0645161291,
            "unit": "ns",
            "range": "± 44626.85635398568"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1228706.7333333334,
            "unit": "ns",
            "range": "± 16742.83566384938"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 969947.2777777778,
            "unit": "ns",
            "range": "± 20084.00254389066"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7641854.691919192,
            "unit": "ns",
            "range": "± 1206746.011956591"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1827082.5,
            "unit": "ns",
            "range": "± 15574.466607732818"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 15883887.17,
            "unit": "ns",
            "range": "± 3830011.465365047"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1458669,
            "unit": "ns",
            "range": "± 11810.851861415742"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 10493893.851063829,
            "unit": "ns",
            "range": "± 1174737.7693334501"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3717520.653846154,
            "unit": "ns",
            "range": "± 33596.12553020103"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 18918131.19,
            "unit": "ns",
            "range": "± 12311484.55909163"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 7627162.285714285,
            "unit": "ns",
            "range": "± 46035.34832550472"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 17246489.56976744,
            "unit": "ns",
            "range": "± 8687968.306017552"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 5346694.083333333,
            "unit": "ns",
            "range": "± 52645.8235682019"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 20635909.8,
            "unit": "ns",
            "range": "± 12801204.53271487"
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
        "date": 1796329578692,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 560908.9090909091,
            "unit": "ns",
            "range": "± 38448.351891089755"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1081069.6333333333,
            "unit": "ns",
            "range": "± 32241.437829165654"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 755637.6989247312,
            "unit": "ns",
            "range": "± 78156.1055410462"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1998030.9523809524,
            "unit": "ns",
            "range": "± 45863.57777090247"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 729601.5879120879,
            "unit": "ns",
            "range": "± 96403.70310864026"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1270409.9375,
            "unit": "ns",
            "range": "± 23788.454764076207"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1188486.49,
            "unit": "ns",
            "range": "± 172333.4605122029"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 6497867.918367347,
            "unit": "ns",
            "range": "± 910743.0742798175"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1600566.7,
            "unit": "ns",
            "range": "± 29738.777641322115"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 12992476.14,
            "unit": "ns",
            "range": "± 2889053.7956553707"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1329275.2,
            "unit": "ns",
            "range": "± 23424.263934768886"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 9807415.247474747,
            "unit": "ns",
            "range": "± 1502282.5180465123"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 2649459.285714286,
            "unit": "ns",
            "range": "± 27712.70691169714"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 18171275.39,
            "unit": "ns",
            "range": "± 6780445.5065409"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 8400011.848484848,
            "unit": "ns",
            "range": "± 1068156.1984543728"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 17465314.98888889,
            "unit": "ns",
            "range": "± 10025457.737648658"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 4284063.357142857,
            "unit": "ns",
            "range": "± 17846.377843469192"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 18875328.24,
            "unit": "ns",
            "range": "± 11037869.667254807"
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
        "date": 1796487564388,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 562560.2692307692,
            "unit": "ns",
            "range": "± 5698.056878647991"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1586759.6666666667,
            "unit": "ns",
            "range": "± 31777.82186895908"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 883058.25,
            "unit": "ns",
            "range": "± 20888.020376261855"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3797924.3720930233,
            "unit": "ns",
            "range": "± 406183.48065477103"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 724217.7857142857,
            "unit": "ns",
            "range": "± 9082.265501671769"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2569184.711340206,
            "unit": "ns",
            "range": "± 516297.78984917706"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1690077.5,
            "unit": "ns",
            "range": "± 22236.724361013523"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11186134.25,
            "unit": "ns",
            "range": "± 791605.3852075378"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 4250336.798969072,
            "unit": "ns",
            "range": "± 338859.8808193122"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 17663481.23,
            "unit": "ns",
            "range": "± 4199786.614017893"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2749144.214285714,
            "unit": "ns",
            "range": "± 39731.323758036735"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17447876.57142857,
            "unit": "ns",
            "range": "± 689291.9343561006"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6827590.416666667,
            "unit": "ns",
            "range": "± 65528.717326428494"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 25218739.646464646,
            "unit": "ns",
            "range": "± 13992551.182999311"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 15306114.030612245,
            "unit": "ns",
            "range": "± 2323074.940205096"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22448607.402439024,
            "unit": "ns",
            "range": "± 3828404.5579740102"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 12911622.857142856,
            "unit": "ns",
            "range": "± 227245.93209208632"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22658048.70588235,
            "unit": "ns",
            "range": "± 7577684.681547705"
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
        "date": 1796492219853,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 372683.39024390245,
            "unit": "ns",
            "range": "± 13438.801112595664"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 812640.3,
            "unit": "ns",
            "range": "± 17789.219305079427"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 531737.2640449438,
            "unit": "ns",
            "range": "± 40370.95002739157"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1579245.7333333334,
            "unit": "ns",
            "range": "± 23015.483494709344"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 448672.21428571426,
            "unit": "ns",
            "range": "± 10324.27217358617"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 937649.9285714285,
            "unit": "ns",
            "range": "± 9546.112446470519"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 650493.5333333333,
            "unit": "ns",
            "range": "± 8156.403399141303"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 2913831.5384615385,
            "unit": "ns",
            "range": "± 10660.558049928597"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1096107.3461538462,
            "unit": "ns",
            "range": "± 11411.976573218693"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 10088770.449438203,
            "unit": "ns",
            "range": "± 1540171.3852474415"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 923670.6,
            "unit": "ns",
            "range": "± 11700.177347862236"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 7489870.515151516,
            "unit": "ns",
            "range": "± 1372749.1479619623"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 1890902.9285714286,
            "unit": "ns",
            "range": "± 8408.973398096234"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 15659483.41919192,
            "unit": "ns",
            "range": "± 3100100.032896265"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 6328650.37755102,
            "unit": "ns",
            "range": "± 936374.1455179023"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21908431.65,
            "unit": "ns",
            "range": "± 14786778.936963169"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 2897414.2,
            "unit": "ns",
            "range": "± 38797.861075432644"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 19713644.141414143,
            "unit": "ns",
            "range": "± 9404493.091349332"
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
        "date": 1796686615270,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 389309.6451612903,
            "unit": "ns",
            "range": "± 41242.15021980735"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 761672.2142857143,
            "unit": "ns",
            "range": "± 12587.018625299097"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 450739.82857142854,
            "unit": "ns",
            "range": "± 14176.532423621202"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1467711.4285714286,
            "unit": "ns",
            "range": "± 19488.397907332077"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 420023.7916666667,
            "unit": "ns",
            "range": "± 10780.656164910115"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 874172.9285714285,
            "unit": "ns",
            "range": "± 12201.435014685052"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 643091.947368421,
            "unit": "ns",
            "range": "± 13945.323666510672"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 3857625.3085106383,
            "unit": "ns",
            "range": "± 733214.5395689536"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1033591.9166666666,
            "unit": "ns",
            "range": "± 6090.783476373184"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 9771154.5625,
            "unit": "ns",
            "range": "± 755395.1943292881"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 860612.4285714285,
            "unit": "ns",
            "range": "± 7833.577642866201"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 7369650.2105263155,
            "unit": "ns",
            "range": "± 895630.4721632819"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 1814691.9333333333,
            "unit": "ns",
            "range": "± 21283.655061594854"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 15677197.929292928,
            "unit": "ns",
            "range": "± 3880584.043588303"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 3894392.466666667,
            "unit": "ns",
            "range": "± 39790.36677364198"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 19582413,
            "unit": "ns",
            "range": "± 9792122.808452075"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 2799974.7333333334,
            "unit": "ns",
            "range": "± 19723.91247578383"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 18292119.04,
            "unit": "ns",
            "range": "± 9219398.310472274"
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
        "date": 1796695020801,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 530131,
            "unit": "ns",
            "range": "± 7520.059604919263"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1536963.9666666666,
            "unit": "ns",
            "range": "± 22653.05915912168"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 837935.3333333334,
            "unit": "ns",
            "range": "± 17088.934446009207"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3048590.1428571427,
            "unit": "ns",
            "range": "± 36015.78836610227"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 712386.2777777778,
            "unit": "ns",
            "range": "± 14839.856412043393"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2166022.1363636362,
            "unit": "ns",
            "range": "± 136554.5629322337"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1671097.619047619,
            "unit": "ns",
            "range": "± 37802.967028364576"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 9039978.5,
            "unit": "ns",
            "range": "± 103706.44351595166"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3432003.1666666665,
            "unit": "ns",
            "range": "± 28127.224751796883"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 18075793.76804124,
            "unit": "ns",
            "range": "± 4300753.717820901"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2611606.5714285714,
            "unit": "ns",
            "range": "± 22403.062186689105"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16822609.863636363,
            "unit": "ns",
            "range": "± 531185.1992369173"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 7876076.051546392,
            "unit": "ns",
            "range": "± 600406.9454958128"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 24128333.2,
            "unit": "ns",
            "range": "± 12976494.937563123"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 17333403.804347824,
            "unit": "ns",
            "range": "± 658666.3777089994"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 21099278.35897436,
            "unit": "ns",
            "range": "± 3152841.714393758"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11484918.49,
            "unit": "ns",
            "range": "± 3050784.3429899393"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 20566997.024096385,
            "unit": "ns",
            "range": "± 4509661.906294744"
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
        "date": 1796700640272,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 608436.7586206896,
            "unit": "ns",
            "range": "± 17746.532521785717"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 2039503.5113636365,
            "unit": "ns",
            "range": "± 247181.93168530345"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 889023.6875,
            "unit": "ns",
            "range": "± 17037.43722402228"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3188758.285714286,
            "unit": "ns",
            "range": "± 29974.265758450896"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 821605.4130434783,
            "unit": "ns",
            "range": "± 51027.28639059656"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 2772737.909090909,
            "unit": "ns",
            "range": "± 685124.4859812139"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1710000.3823529412,
            "unit": "ns",
            "range": "± 34096.691915936564"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11225331.479166666,
            "unit": "ns",
            "range": "± 734427.8787391182"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3550265.1428571427,
            "unit": "ns",
            "range": "± 42578.37922784672"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 18304142.22,
            "unit": "ns",
            "range": "± 5802094.576345868"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2703215.6666666665,
            "unit": "ns",
            "range": "± 26229.41982002725"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15724154.616161617,
            "unit": "ns",
            "range": "± 3779019.71733742"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6985939.153846154,
            "unit": "ns",
            "range": "± 75778.13083694415"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 26883653.34,
            "unit": "ns",
            "range": "± 16486396.716274152"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 15459393.373737374,
            "unit": "ns",
            "range": "± 2624933.511348441"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22592615.907407407,
            "unit": "ns",
            "range": "± 3683032.1824792908"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 13366856.307692308,
            "unit": "ns",
            "range": "± 147454.33509021509"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22295763,
            "unit": "ns",
            "range": "± 6734049.714287493"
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
        "date": 1796763069946,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 340915.77777777775,
            "unit": "ns",
            "range": "± 11194.548608550786"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 760523.4375,
            "unit": "ns",
            "range": "± 14724.106883922253"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 527876.8488372093,
            "unit": "ns",
            "range": "± 58481.2187483685"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 1592379.5,
            "unit": "ns",
            "range": "± 25820.8429729421"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 496990.9673913043,
            "unit": "ns",
            "range": "± 41208.0307870999"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1171898.2951807228,
            "unit": "ns",
            "range": "± 135044.76029899725"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 607869.2666666667,
            "unit": "ns",
            "range": "± 17721.67840709135"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 4306854.570707071,
            "unit": "ns",
            "range": "± 971711.7569771173"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1033637.2857142857,
            "unit": "ns",
            "range": "± 8054.065484906665"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 9737121.895604396,
            "unit": "ns",
            "range": "± 796922.320270369"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 938449.6333333333,
            "unit": "ns",
            "range": "± 14598.975770662166"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 7136264.2191011235,
            "unit": "ns",
            "range": "± 574975.543814118"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 1870599.9285714286,
            "unit": "ns",
            "range": "± 14142.810240348466"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 16511550.43877551,
            "unit": "ns",
            "range": "± 5370113.48067487"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 4025883,
            "unit": "ns",
            "range": "± 31589.25388604364"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 19520876.59090909,
            "unit": "ns",
            "range": "± 10462049.362012811"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 2818144.1666666665,
            "unit": "ns",
            "range": "± 23801.558428095846"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 19048507.78787879,
            "unit": "ns",
            "range": "± 9055680.173971353"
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
        "date": 1796867955959,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 413980.80555555556,
            "unit": "ns",
            "range": "± 13767.591119975397"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1049835.2307692308,
            "unit": "ns",
            "range": "± 9828.490602612439"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 614945.619047619,
            "unit": "ns",
            "range": "± 13903.970675588289"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2069525.4285714286,
            "unit": "ns",
            "range": "± 18963.269053272783"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 508196.8461538461,
            "unit": "ns",
            "range": "± 13563.309338630623"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1242602.5,
            "unit": "ns",
            "range": "± 19535.803014684894"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 972458.3333333334,
            "unit": "ns",
            "range": "± 14404.33403858846"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7426368.021052632,
            "unit": "ns",
            "range": "± 1318177.6240538266"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1819281.2142857143,
            "unit": "ns",
            "range": "± 11314.293908276253"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 13182882.969696969,
            "unit": "ns",
            "range": "± 2025553.7429795996"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1448912.5333333334,
            "unit": "ns",
            "range": "± 13282.84471396237"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 10632055.808510639,
            "unit": "ns",
            "range": "± 1027122.9053254841"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3622592.9615384615,
            "unit": "ns",
            "range": "± 33078.17481264493"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 18858934.5,
            "unit": "ns",
            "range": "± 9579462.997064466"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 7760842.166666667,
            "unit": "ns",
            "range": "± 61775.43807634073"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 14590877.9375,
            "unit": "ns",
            "range": "± 4173105.793185895"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7101602.257575758,
            "unit": "ns",
            "range": "± 1104712.9551546741"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21651083.5,
            "unit": "ns",
            "range": "± 15312095.403593192"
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
        "date": 1797096665290,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 551946.2727272727,
            "unit": "ns",
            "range": "± 13430.366882134851"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1839920.043478261,
            "unit": "ns",
            "range": "± 174675.91584850661"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 866679.3571428572,
            "unit": "ns",
            "range": "± 8710.697868864318"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3920203.688888889,
            "unit": "ns",
            "range": "± 351496.2962274105"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 721812.4090909091,
            "unit": "ns",
            "range": "± 16829.42550559837"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1895086.6153846155,
            "unit": "ns",
            "range": "± 29784.699306127135"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1749255.1333333333,
            "unit": "ns",
            "range": "± 31770.403722572337"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 11182841.721649485,
            "unit": "ns",
            "range": "± 906113.5840545039"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3477026.7666666666,
            "unit": "ns",
            "range": "± 62075.91235100394"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 18319699.88,
            "unit": "ns",
            "range": "± 6192094.087130701"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2601895.1333333333,
            "unit": "ns",
            "range": "± 25100.205402878015"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 15833241.907216495,
            "unit": "ns",
            "range": "± 2328369.687948357"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8291324.170588235,
            "unit": "ns",
            "range": "± 593571.4908019644"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 28386270.5,
            "unit": "ns",
            "range": "± 17519883.4090658"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 18726431.12162162,
            "unit": "ns",
            "range": "± 619424.588968681"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22107218.6375,
            "unit": "ns",
            "range": "± 2905240.009660741"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11344177.22,
            "unit": "ns",
            "range": "± 3181319.8693979285"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21325116.1375,
            "unit": "ns",
            "range": "± 6595803.933334713"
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
        "date": 1797388997543,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 508034.6210526316,
            "unit": "ns",
            "range": "± 72244.9810087957"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1110238.2413793104,
            "unit": "ns",
            "range": "± 31525.40423515066"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 634337.4583333334,
            "unit": "ns",
            "range": "± 16058.843349921528"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2212330.4545454546,
            "unit": "ns",
            "range": "± 53536.46099864783"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 569700.25,
            "unit": "ns",
            "range": "± 7961.274442575133"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1527778.047368421,
            "unit": "ns",
            "range": "± 136194.57047061727"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1018747.7333333333,
            "unit": "ns",
            "range": "± 15341.612447693953"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 5470356.285714285,
            "unit": "ns",
            "range": "± 88310.29151296239"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1906364.3333333333,
            "unit": "ns",
            "range": "± 31775.622814322545"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 14465075.252525253,
            "unit": "ns",
            "range": "± 3783354.472023918"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1486844.6666666667,
            "unit": "ns",
            "range": "± 26112.712647473523"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 12112123.72,
            "unit": "ns",
            "range": "± 1886102.9974800537"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3668499.033333333,
            "unit": "ns",
            "range": "± 25361.3317103777"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 20353995.54,
            "unit": "ns",
            "range": "± 11138686.517256433"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 7924940.653846154,
            "unit": "ns",
            "range": "± 92382.7431665371"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 17182901.976190478,
            "unit": "ns",
            "range": "± 7123498.783487807"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7359736.589473684,
            "unit": "ns",
            "range": "± 659956.9437641044"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 20647751.152631577,
            "unit": "ns",
            "range": "± 13400832.614088137"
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
        "date": 1797394372531,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 540219.2105263158,
            "unit": "ns",
            "range": "± 11987.136344056245"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1521512.6666666667,
            "unit": "ns",
            "range": "± 15375.19403207028"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 845392.8888888889,
            "unit": "ns",
            "range": "± 13823.309810048215"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3032705.785714286,
            "unit": "ns",
            "range": "± 27454.7828267851"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 696384.2333333333,
            "unit": "ns",
            "range": "± 12255.446925852233"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1796973.4666666666,
            "unit": "ns",
            "range": "± 16241.595263250409"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1633793.642857143,
            "unit": "ns",
            "range": "± 19712.080527148606"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 10514943.852631578,
            "unit": "ns",
            "range": "± 659291.8735318424"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 3893729.3294117646,
            "unit": "ns",
            "range": "± 270336.5779760829"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 26192241.85714286,
            "unit": "ns",
            "range": "± 354688.58043942135"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2628423.1666666665,
            "unit": "ns",
            "range": "± 33218.85961891155"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 17446862,
            "unit": "ns",
            "range": "± 159916.65966797716"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 6636456.153846154,
            "unit": "ns",
            "range": "± 37326.561040913286"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 25941224.77,
            "unit": "ns",
            "range": "± 16710756.32498642"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 14936945.9,
            "unit": "ns",
            "range": "± 2895454.194475068"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 22676777.120481927,
            "unit": "ns",
            "range": "± 4907738.038680906"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 11484157.747474747,
            "unit": "ns",
            "range": "± 2993569.9507039376"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22543652.22891566,
            "unit": "ns",
            "range": "± 8764251.10858374"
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
        "date": 1797395931813,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 596389.3021978022,
            "unit": "ns",
            "range": "± 47944.11503713226"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1111401.1666666667,
            "unit": "ns",
            "range": "± 23142.253714160775"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 737864.8571428572,
            "unit": "ns",
            "range": "± 53772.96261439148"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2001698.6923076923,
            "unit": "ns",
            "range": "± 31677.514807784963"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 631378.8571428572,
            "unit": "ns",
            "range": "± 9553.798902950699"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1506974.4240506329,
            "unit": "ns",
            "range": "± 114665.02505691024"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 938204.4,
            "unit": "ns",
            "range": "± 16627.63243519654"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 3972414.6923076925,
            "unit": "ns",
            "range": "± 20351.51889247506"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1619916.5333333334,
            "unit": "ns",
            "range": "± 21749.395633201486"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 12678515.595959596,
            "unit": "ns",
            "range": "± 1988518.8913414774"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1640554.1290322582,
            "unit": "ns",
            "range": "± 154649.70749112932"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 9547387.797979798,
            "unit": "ns",
            "range": "± 1482375.0780089293"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 2646136.2,
            "unit": "ns",
            "range": "± 38948.449202943695"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 19131780.36,
            "unit": "ns",
            "range": "± 4502912.775997569"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 8080601.108695652,
            "unit": "ns",
            "range": "± 903002.3700731063"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20134050.102150537,
            "unit": "ns",
            "range": "± 14074180.369630799"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 6113406.989795919,
            "unit": "ns",
            "range": "± 752912.5779856483"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 19830439.626262628,
            "unit": "ns",
            "range": "± 13204537.958438864"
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
        "date": 1797608120797,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 765585.8541666666,
            "unit": "ns",
            "range": "± 194641.5465678806"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1244142.2365591398,
            "unit": "ns",
            "range": "± 210052.4922851531"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 670291.1348314607,
            "unit": "ns",
            "range": "± 77213.28601410027"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2594452.2741935486,
            "unit": "ns",
            "range": "± 453452.76693259785"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 578827.0444444445,
            "unit": "ns",
            "range": "± 89961.7213228738"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1342443.4252873564,
            "unit": "ns",
            "range": "± 81834.30179227202"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 735296.8947368421,
            "unit": "ns",
            "range": "± 15819.917968935857"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 3679217.3,
            "unit": "ns",
            "range": "± 55316.60998832087"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1653247,
            "unit": "ns",
            "range": "± 343331.9324207769"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 11335181.197916666,
            "unit": "ns",
            "range": "± 1986847.65958837"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1007590.1818181818,
            "unit": "ns",
            "range": "± 24425.45071307378"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 8205296.914141414,
            "unit": "ns",
            "range": "± 1396240.5383397902"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 2788952.051020408,
            "unit": "ns",
            "range": "± 532850.3938893821"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 17318889.525252525,
            "unit": "ns",
            "range": "± 5441084.273580616"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 4408745.2,
            "unit": "ns",
            "range": "± 45850.533605245146"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 20951534.75,
            "unit": "ns",
            "range": "± 11332184.928612983"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 5435178.25,
            "unit": "ns",
            "range": "± 1081882.7526664704"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21300228.21,
            "unit": "ns",
            "range": "± 12854058.395018652"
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
        "date": 1797613007176,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 680063.8901098901,
            "unit": "ns",
            "range": "± 99522.3638773886"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 2112498.585106383,
            "unit": "ns",
            "range": "± 217085.31191358005"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 982105.7954545454,
            "unit": "ns",
            "range": "± 81287.47788426741"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3159985.769230769,
            "unit": "ns",
            "range": "± 42456.675504082676"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 755844.6111111111,
            "unit": "ns",
            "range": "± 15849.747506390751"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1883985.4285714286,
            "unit": "ns",
            "range": "± 32765.07333089796"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1722724.5588235294,
            "unit": "ns",
            "range": "± 33205.69887735874"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 12267243.273195876,
            "unit": "ns",
            "range": "± 1278821.0566624156"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 4294867.597938145,
            "unit": "ns",
            "range": "± 370713.02147136733"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 20238212.66,
            "unit": "ns",
            "range": "± 7100629.048921734"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 2704442.875,
            "unit": "ns",
            "range": "± 51199.66152866638"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 16174391.818181818,
            "unit": "ns",
            "range": "± 3094813.2243409883"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 8280315.860465116,
            "unit": "ns",
            "range": "± 564741.4446747064"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 25321245.12121212,
            "unit": "ns",
            "range": "± 15214179.321029305"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 19246127.3,
            "unit": "ns",
            "range": "± 775430.227691337"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 24272969.530864198,
            "unit": "ns",
            "range": "± 6104660.523901716"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 10805605.77,
            "unit": "ns",
            "range": "± 2819428.9760374553"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22374192.69047619,
            "unit": "ns",
            "range": "± 6848847.033816385"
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
        "date": 1797623045049,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 466933.72222222225,
            "unit": "ns",
            "range": "± 56545.49607210065"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1087347.2666666666,
            "unit": "ns",
            "range": "± 20128.32879112942"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 699393.6853932585,
            "unit": "ns",
            "range": "± 57852.254147486354"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 2103247.3571428573,
            "unit": "ns",
            "range": "± 30571.902903979164"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 611364.3258426966,
            "unit": "ns",
            "range": "± 99310.71142983239"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1292560.0384615385,
            "unit": "ns",
            "range": "± 18933.598159600588"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 988348.1904761905,
            "unit": "ns",
            "range": "± 22397.374130953493"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 8005082.695876288,
            "unit": "ns",
            "range": "± 850671.6223386091"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 1894683.125,
            "unit": "ns",
            "range": "± 36254.74572682405"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 17022743.31,
            "unit": "ns",
            "range": "± 4023730.700009445"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1512596.6923076923,
            "unit": "ns",
            "range": "± 13750.538591782599"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 11679066.724489795,
            "unit": "ns",
            "range": "± 1533577.3958671987"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 3907312.533333333,
            "unit": "ns",
            "range": "± 43952.60615687029"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 21967838.01,
            "unit": "ns",
            "range": "± 10543393.79234746"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 10332628.414141415,
            "unit": "ns",
            "range": "± 1135569.1196230412"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 19472997.488636363,
            "unit": "ns",
            "range": "± 10344422.761621712"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 7021680.843434343,
            "unit": "ns",
            "range": "± 989108.6176531151"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 22096851.83,
            "unit": "ns",
            "range": "± 14191584.840687048"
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
        "date": 1797631212588,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 1)",
            "value": 554741.5465116279,
            "unit": "ns",
            "range": "± 52362.88277725806"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 1)",
            "value": 1484083.456521739,
            "unit": "ns",
            "range": "± 215151.05194686883"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 1)",
            "value": 850700.2307692308,
            "unit": "ns",
            "range": "± 187875.83841209105"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 1)",
            "value": 3173697.4631578946,
            "unit": "ns",
            "range": "± 479720.1753157729"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 1)",
            "value": 694565.0164835164,
            "unit": "ns",
            "range": "± 93809.89543828195"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 1)",
            "value": 1615208.7967032967,
            "unit": "ns",
            "range": "± 152062.5590367694"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 10)",
            "value": 1390976.8829787234,
            "unit": "ns",
            "range": "± 212610.79707234737"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 10)",
            "value": 7447528.762886598,
            "unit": "ns",
            "range": "± 881982.9910173978"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 10)",
            "value": 2465086.711340206,
            "unit": "ns",
            "range": "± 300766.79231136874"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 10)",
            "value": 16157513.59,
            "unit": "ns",
            "range": "± 3885985.573127474"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 10)",
            "value": 1466598.8666666667,
            "unit": "ns",
            "range": "± 25690.17733316615"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 10)",
            "value": 11030920.505494505,
            "unit": "ns",
            "range": "± 1158380.867144427"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_without_audit(BatchSize: 50)",
            "value": 5096413.429292929,
            "unit": "ns",
            "range": "± 766869.1040704676"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Insert_with_audit(BatchSize: 50)",
            "value": 22069086.44,
            "unit": "ns",
            "range": "± 11859950.539847696"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_without_audit(BatchSize: 50)",
            "value": 10809647.58080808,
            "unit": "ns",
            "range": "± 1198431.846112028"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.Lifecycle_with_audit(BatchSize: 50)",
            "value": 25361537.35,
            "unit": "ns",
            "range": "± 16755577.279281657"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_without_audit(BatchSize: 50)",
            "value": 8168728.67,
            "unit": "ns",
            "range": "± 1187551.5172392281"
          },
          {
            "name": "Wolfgang.AuditTrail.Benchmarks.SaveChangesBenchmarks.MixedStates_per_save_with_audit(BatchSize: 50)",
            "value": 21261939.364583332,
            "unit": "ns",
            "range": "± 13842136.638330668"
          }
        ]
      }
    ]
  }
}