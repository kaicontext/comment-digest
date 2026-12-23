# Evidence

Demo repository: https://github.com/kaicontext/comment-digest (private). Pull request: https://github.com/kaicontext/comment-digest/pull/1

The code is original and has no production code or identifiers. The bug was put in on purpose.

| Step | Commit | Result | File |
| :-- | :-- | :-- | :-- |
| Original code, original tests | `6b3b65e` | 5 pass | `01-original-existing-tests.txt` |
| The change, original tests | `78f0005` | 5 pass, GitHub Actions passes | `02-change-existing-tests.txt` |
| The change, with the new test | `ecfb065` | 5 pass, 1 fails (204 characters, limit 200), GitHub Actions fails | `03-change-new-test-fails.txt` |
| Original code, with the new test | `6b3b65e` + test | 6 pass | `04-original-new-test-passes.txt` |
| The fix | `0771156` | 6 pass, GitHub Actions passes | `07-fixed-all-tests-pass.txt` |

Kai's review of `78f0005` is in `05-kai-review-summary.md` (3/10, one finding and one nit) and `06-kai-finding.md`. Its review after the fix is in `08-kai-re-review.md` (10/10, finding fixed). Kai updates its summary in place, so the first one is only kept here.

Kai reviewed the change once, before the failing test or the fix was pushed, and the pull request description didn't mention the bug. It was a Standard review picked by Auto. One run doesn't tell us how often Kai would find it.

The change is in `change.diff` and the final code is in `final-src.diff`. We also compared the fixed calculation with the original on 97,656 short strings, and they matched every time.

## Run it

```bash
git clone https://github.com/kaicontext/comment-digest && cd comment-digest
git checkout 78f0005 && npm test   # 5 pass
git checkout ecfb065 && npm test   # new test fails
git checkout 0771156 && npm test   # 6 pass
```

There are no dependencies. The local runs used Node 20 and GitHub Actions used Node 22.
