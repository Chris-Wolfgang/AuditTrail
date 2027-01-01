type: fix

`audittrail` exited with the unhandled-exception code (10) for a mistyped option, and its console log went to stdout, so a failing `--dry-run` wrote the error and stack trace into the redirected script. An unknown option now exits 11 like other bad input, with a pointer to `--help`, and the console log goes to stderr (#846).
