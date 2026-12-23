<!-- kai-review -->
## <a href="https://atlas.kaicontext.com/kai/comment-digest/pulls/1/re-review"><picture><source media="(prefers-color-scheme: dark)" srcset="https://atlas.kaicontext.com/badges/re-review-dark.svg?v=1"><img alt="Re-review" src="https://atlas.kaicontext.com/badges/re-review.svg?v=1" height="32" align="right"></picture></a><a href="https://atlas.kaicontext.com/kai/comment-digest/findings/rc-78f000504be2743b"><picture><source media="(prefers-color-scheme: dark)" srcset="https://atlas.kaicontext.com/badges/view-in-kai-dark.svg?v=1"><img alt="View in Kai" src="https://atlas.kaicontext.com/badges/view-in-kai.svg?v=1" height="32" align="right"></picture></a>Kai review · <picture><source media="(prefers-color-scheme: dark)" srcset="https://atlas.kaicontext.com/badges/status-needs-work-dark.svg?v=1"><img alt="" src="https://atlas.kaicontext.com/badges/status-needs-work.svg?v=1" height="26" align="absmiddle"></picture> Needs work (3/10)

Read through this one. One thing worth your eyes before it merges.

**Next:** fix 1 finding — I wouldn't land this as it stands.

<details open><summary><strong>Findings</strong></summary>

1. <a href="#"><picture><source media="(prefers-color-scheme: dark)" srcset="https://atlas.kaicontext.com/badges/fix-before-merge-dark.svg?v=1"><img alt="Fix before merge" src="https://atlas.kaicontext.com/badges/fix-before-merge.svg?v=1" height="20" align="top"></picture></a> · `src/select.js:8`<br>
   Cost estimate undercounts multi-line comments

<sub>Findings with a location are also comments on those lines.</sub>

</details>

<details open><summary><strong>To get to 10/10</strong></summary>

- −3 · fix 1 finding above
- −1 · tidy 1 nit (folded below)
- −1 · add or update a test: `src/select.js` changed and no test did
- −2 · does only part of what the description says

</details>

<details>
<summary><strong>1 nit</strong> · real, but none of them changes what the code does</summary>

- `src/select.js:2` — The comment on `selectComments` still says each comment costs "its quoted length plus the newline", but the code now uses trimmed length plus a hardcoded `3`, which matches only for single-line text.

</details>

<details>
<summary><strong>Important files changed</strong></summary>

| File | Change |
| :-- | :-- |
| `src/select.js` | modified · +1 −3 |

</details>

<details>
<summary><strong>How I reviewed it</strong> — 4 files, 4 turns, 16s</summary>

1 confirmed finding, 3 refuted. Intent partial.

**What I opened**
- `src/digest.js`
- `src/quote.js`
- `src/select.js`
- `test/digest.test.js`

</details>

<details>
<summary><strong>Full read-through</strong></summary>

## Scope
- src/select.js (new cost estimate, comment header, sorting/selection loop)
- src/quote.js (per-line "\> " prefixing and trimEnd)
- src/digest.js (budget passed to selectComments, rendering of chosen comments without a length recheck)
- test/digest.test.js (existing tests all use single-line comment text)
- the diff of src/select.js at the reviewed commit
- src/select.js (new cost expression and header comment)
- src/quote.js (what quote actually adds per line)
- src/digest.js (budget passed to selectComments and whether rendered length is rechecked)
- test/digest.test.js (whether any test uses multi-line text)
- the select.js diff to compare removed vs added cost lines

## Findings

### src/select.js:8 — `selectComments` prices each comment as `text.trimEnd().length + 3`, but `quote` adds "\> " to every line, so a K-line comment is undercounted by 2*(K-1) and `buildDigest` can exceed `limit`.
`quote` prefixes every line with "\> ", so a K-line comment really costs trimmed length + 2K + 1. The new estimate of trimmed length + 3 is only right for one line. Multi-line comments that don't fit get selected, and `buildDigest` never rechecks the length, so its output goes over `limit` by the summed shortfall.

**Remedy:** Price the comment per line without formatting it: trim once, count lines with `text.split("\n").length` (or count `\n`), and use `cost = text.length + 2 * k + 1`. Add a boundary test for a multi-line comment and a `buildDigest` length assertion.

### nit: src/select.js:2 — The comment on `selectComments` still says each comment costs "its quoted length plus the newline", but the code now uses trimmed length plus a hardcoded `3`, which matches only for single-line text.
The header comment in `src/select.js` describes the cost as quoted length plus the trailing newline. The code now computes `comment.text.trimEnd().length + 3`. Because `quote` adds 2 characters per line, the two agree only when the comment has exactly one line.

**Remedy:** Update the comment to describe the new estimate, for example trimmed length plus two characters per line plus a newline, and give the constant a name.

</details>

<sub>Standard review (Auto: low-risk change) · **Size S** · **Risk S** · +1 −3 · 1 file · reaches 3 · [the full analysis](https://atlas.kaicontext.com/kai/comment-digest/findings/rc-78f000504be2743b) (for agents: `kai findings get rc-78f000504be2743b --repo kai/comment-digest --json`, or `GET https://atlas.kaicontext.com/api/v1/orgs/kai/repos/comment-digest/findings/rc-78f000504be2743b` with a Kai token) · Reply to any of my comments and I'll answer, or say **@kaicontext** anywhere on this PR — a question, or "take another look at the retry logic". · Some repos review new pushes only when asked. Comment `@kaicontext review` any time for a review right away.</sub>

