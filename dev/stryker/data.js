window.BENCHMARK_DATA = {
  "lastUpdate": 1797142100194,
  "repoUrl": "https://github.com/Chris-Wolfgang/AuditTrail",
  "entries": {
    "Mutation score": [
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "48992e6b8cacd10eb3f1e70e630e06d5de0f155d",
          "message": "build: pin the .NET SDK to the 10.0 major in global.json (#517)\n\nUbuntu runner image 20261111.196 preinstalls SDK 11.0.100. Without a\nglobal.json the build takes the newest installed SDK, so Linux and Windows\ncan compile with different SDKs (cross-OS reproducible-build mismatch seen on\nEtl-DbClient main 07871c1). Pin the 10.0 major with latestFeature roll-forward,\nas the fleet reproducible-builds standard specifies.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-12T18:52:27Z",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/48992e6b8cacd10eb3f1e70e630e06d5de0f155d"
        },
        "date": 1794617363481,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit)",
            "value": 77.14,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "08fb302ff602b7defca3bffb3e414a643b5be4e9",
          "message": "ci(benchmarks): retry the SQLite trend check once before failing the run (#509)\n\nThe push-to-main SQLite trend gate failed 4 of 13 runs this week (11-02, 11-06,\n11-07, 11-08). The unaudited baselines slowed as much as the audited benchmarks\nand the commits in between only touched docs, examples and templates, which\npoints at shared-runner noise (#404 records the same pattern twice before).\n\nThe action stores its data point before it evaluates the alert, so a plain\nrerun would compare against the noisy point and pass on a real regression.\nCheck attempt 1 with auto-push off, discard the local gh-pages commit, re-run\nthe benchmark only if it alerted, and store the run that decides the outcome.\nTwo alerts in a row still fail the run and file the tracking issue.\n\nCo-authored-by: Claude Sonnet 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-15T01:09:59Z",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/08fb302ff602b7defca3bffb3e414a643b5be4e9"
        },
        "date": 1794748246864,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit)",
            "value": 77.14,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "cb92b98bdc576e931531fab43c8ab0ee18c91e5e",
          "message": "docs: describe the canonical reproducible-build gate in the verifier doc (#543)\n\n#507: docs/REPRODUCIBLE-BUILD.md described the old hand-edited workflow\n(build on Ubuntu and Windows, gate on cross-OS identity). State what the\ncanonical workflow does: same-commit double pack on Ubuntu gates\n(.dll/.pdb byte-identical, packages entry by entry), Windows reports.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T20:46:46Z",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/cb92b98bdc576e931531fab43c8ab0ee18c91e5e"
        },
        "date": 1795355249703,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit)",
            "value": 77.14,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "61a225189df8b94e5657a053dad028148828785b",
          "message": "build: add net11.0 to the integration suites and the benchmarks (#556)\n\nTests.Integration, Schema.Tests.Integration and the Benchmarks project were\nthe last multi-TFM lists without net11.0 (#513). The net11.0 slot reuses the\nnet10.0 slot's EF Core 10 provider packages and Compile Remove items (the\nproviders ship net10.0 builds, which net11.0 consumes). The benchmark\nsources' `#if NET10_0` provider blocks become `#if NET10_0_OR_GREATER` so\nthe net11.0 build compiles the same providers.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-28T21:39:54Z",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/61a225189df8b94e5657a053dad028148828785b"
        },
        "date": 1795932541736,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit)",
            "value": 77.14,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "bf799e807e11fe6a8b5fbb75039199a8b3bf7c69",
          "message": "docs: add a page on importing audit rows from another store (#573)\n\nCovers the non-auditing import context, one-save atomicity, idempotent\nretries on HeaderId, DetailId reassignment, trust checks and schema\nownership. The OccurredAtUtc part waits for #566.\n\nRefs #570\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-05T17:28:44Z",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/bf799e807e11fe6a8b5fbb75039199a8b3bf7c69"
        },
        "date": 1796537232322,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit)",
            "value": 77.91,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "680aba4c8fc1a050f06beba3d056500110619c45",
          "message": "fix(deps): bump Identity.EntityFrameworkCore to 10.0.16 (GHSA-47j5-f64q-w7xc) (#581)\n\n* fix(deps): bump Microsoft.AspNetCore.Identity.EntityFrameworkCore to 10.0.16 (GHSA-47j5-f64q-w7xc)\n\nResolves Dependabot alert 52 (medium) on the DocExamples test project.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(deps): bump CLI Microsoft.Extensions.Hosting to 11.0.1 (System.Text.Json advisories)\n\nHosting 11.0.0 pulls System.Text.Json 11.0.0, which now has two high-severity\nadvisories (GHSA-jhxf-6qff-p2jg, GHSA-mr7c-36pq-2g89). With warnings as\nerrors, NU1903 fails restore of the CLI and its tests, failing Stage 1 and\nVerify SourceLink. The CLI unit tests' Logging.Abstractions pin moves to\n11.0.1 too, otherwise restore reports an NU1605 downgrade.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* docs(changelog): add fragment for the CLI Hosting 11.0.1 bump\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(deps): pin Microsoft.Bcl.Cryptography 10.0.16 in Schema.Tests.Integration\n\nMicrosoft.Data.SqlClient 8.0.0 pulls Microsoft.Bcl.Cryptography 10.0.15 on\nnet10.0/net11.0, which carries GHSA-jhxf-6qff-p2jg. Stage 1 restores that\nproject with warnings as errors, so NU1903 failed the run. 10.0.16 is the\npatched release.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-12T17:19:56Z",
          "url": "https://github.com/Chris-Wolfgang/AuditTrail/commit/680aba4c8fc1a050f06beba3d056500110619c45"
        },
        "date": 1797142096523,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.AuditTrail.EntityFrameworkCore.Tests.Unit)",
            "value": 78.69,
            "unit": "%"
          }
        ]
      }
    ]
  }
}