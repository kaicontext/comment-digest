--- kaicontext 78f000504be2743bb5dcea8e114f4bf6418f98e3
<!-- kai-review -->
## <a href="https://atlas.kaicontext.com/kai/comment-digest/pulls/1/re-review"><picture><source media="(prefers-color-scheme: dark)" srcset="https://atlas.kaicontext.com/badges/re-review-dark.svg?v=1"><img alt="Re-review" src="https://atlas.kaicontext.com/badges/re-review.svg?v=1" height="32" align="right"></picture></a><a href="https://atlas.kaicontext.com/kai/comment-digest/findings/rc-07711567b925ef39"><picture><source media="(prefers-color-scheme: dark)" srcset="https://atlas.kaicontext.com/badges/view-in-kai-dark.svg?v=1"><img alt="View in Kai" src="https://atlas.kaicontext.com/badges/view-in-kai.svg?v=1" height="32" align="right"></picture></a>Kai review · <picture><source media="(prefers-color-scheme: dark)" srcset="https://atlas.kaicontext.com/badges/status-ready-dark.svg?v=1"><img alt="" src="https://atlas.kaicontext.com/badges/status-ready.svg?v=1" height="26" align="absmiddle"></picture> Ready to merge (10/10)

Read the whole thing — it does what it says, and nothing jumped out at me.

**Next:** merge when your checks are green — I found nothing to fix.

**Since the last review:** 1 fixed

<a href="#"><picture><source media="(prefers-color-scheme: dark)" srcset="https://atlas.kaicontext.com/badges/fixed-dark.svg?v=1"><img alt="Fixed" src="https://atlas.kaicontext.com/badges/fixed.svg?v=1" height="20" align="top"></picture></a><br>
- `src/select.js:8` `selectComments` prices each comment as `text.trimEnd().length + 3`, but `quote` adds "> " to every line, so a K-line comment is undercounted by 2*(K-1) and `b… — fixed at `src/select.js:9`: the cost is now text.length + 2*lines + 1, which counts the quote prefix on every line.

<sub>Kai would auto-approve this: 10/10, size S, risk S. Shadow mode — nothing was approved.</sub>

<details>
<summary><strong>Important files changed</strong></summary>

| File | Change |
| :-- | :-- |
| `src/select.js` | modified · +5 −4 |
| `test/digest.test.js` | modified · +7 −0 |

</details>

<details>
<summary><strong>How I reviewed it</strong> — 4 files, 3 turns, 13s</summary>

The size calculation matches what `quote()` produces for any number of lines, the new multi-line test fails on the old code, and the earlier undercount and stale-comment points are fixed.

**What I opened**
- `src/digest.js`
- `src/quote.js`
- `src/select.js`
- `test/digest.test.js`

</details>

<details>
<summary><strong>Full read-through</strong></summary>

**Scope:** I read kaicontext/comment-digest at the latest commit, covering `src/select.js`, `src/quote.js`, `src/digest.js` and `test/digest.test.js`. I did not open `src/send.js`. It only calls `buildDigest`, whose signature has not changed.

**What it does:** `selectComments` now works out each comment's quoted size from the text. The cost is the trimmed length, plus 2 characters for every line, plus 1 for the trailing newline. It no longer calls `quote()`, which is the PR's stated goal. The earlier version used `text.length + 3`, which undercounts multi-line comments.

**Checking the cost against `quote()`:**
- `quote` trims the end, splits on `\n`, prefixes each line with `"> "` and joins with `\n`. That gives `trimmed.length + 2*lines`, and `buildDigest` adds one `\n` after each comment.
- `select.js` computes exactly that, using the same `trimEnd()` and `split("\n")`, so the two cannot disagree on line count.
- An empty comment costs 3, which matches `"> \n"`.
- A budget smaller than the header gives a negative `remaining`, so nothing is chosen and the header alone is returned. That is the same as before.
- The exact-fit test (`"hello"` at budget 8 passes and at 7 fails) is still correct: 5 + 2 + 1 = 8.

**Regression test:** I worked through it by hand. Each comment is 69 characters of text, so it quotes to 89 and costs 90 with its newline. The budget is 200 − 24 = 176. The old cost of 72 admitted two comments, giving a 204-character digest, so the test fails without the fix. With the fix only one comment fits and the digest is 114 characters. The test therefore guards the regression, though it only exercises the one-comment case.

**Earlier points:**
- **45e4f593e0b5:** The undercount is fixed at `src/select.js:9-11`, which now adds 2 per line.
- **The stale-comment nit:** It no longer holds. The comment at `src/select.js:2-3` now matches the code.

**Remaining concern:** The quote format ("\> " prefix, trim, split on `\n`) is now written in two places, `quote.js` and `select.js`. If `quote` changes, the budget will drift again. Nothing in the tests ties the two together beyond this one case. This is a maintenance risk with no failing input today, so it is not a defect.

Merge as is.

</details>

<sub>Standard review (Auto: low-risk change) · **Size S** · **Risk S** · +12 −4 · 2 files · reaches 2 · [the full analysis](https://atlas.kaicontext.com/kai/comment-digest/findings/rc-07711567b925ef39) (for agents: `kai findings get rc-07711567b925ef39 --repo kai/comment-digest --json`, or `GET https://atlas.kaicontext.com/api/v1/orgs/kai/repos/comment-digest/findings/rc-07711567b925ef39` with a Kai token) · Reply to any of my comments and I'll answer, or say **@kaicontext** anywhere on this PR — a question, or "take another look at the retry logic". · Some repos review new pushes only when asked. Comment `@kaicontext review` any time for a review right away.</sub>
<sub>Kept up to date: this is update 2, for `0771156`. Earlier points that still apply stay on their lines.</sub>

--- kaicontext 07711567b925ef39e4907c70d691621c843778aa

