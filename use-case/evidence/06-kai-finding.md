<!-- kai:f:45e4f593e0b5 -->
<a href="#"><picture><source media="(prefers-color-scheme: dark)" srcset="https://atlas.kaicontext.com/badges/fix-before-merge-dark.svg?v=1"><img alt="Fix before merge" src="https://atlas.kaicontext.com/badges/fix-before-merge.svg?v=1" height="20" align="top"></picture></a>

**Cost estimate undercounts multi-line comments**

`quote` prefixes every line with "\> ", so a K-line comment really costs trimmed length + 2K + 1. The new estimate of trimmed length + 3 is only right for one line. Multi-line comments that don't fit get selected, and `buildDigest` never rechecks the length, so its output goes over `limit` by the summed shortfall.

**When it happens:** A comment has more than one line and the remaining budget is smaller than its real cost but at least its estimated cost, e.g. `"a\nb\nc"` costs 12 but is priced at 8.

**Why it matters:** The digest can be longer than `limit`, and the set of picked comments differs from before the change, which was supposed to stay the same.

> **Suggested fix:** Price the comment per line without formatting it: trim once, count lines with `text.split("\n").length` (or count `\n`), and use `cost = text.length + 2 * k + 1`. Add a boundary test for a multi-line comment and a `buildDigest` length assertion.

<sub>**Evidence:** `src/quote.js:2-8` · `src/select.js:7-11` · `src/digest.js:6-8` · `test/digest.test.js:9-11`</sub>

<details><summary>Prompt to fix with AI</summary>

````text
Fix a defect that Kai's code review found in this change.

Where: src/select.js:8
Problem: `quote` prefixes every line with "> ", so a K-line comment really costs trimmed length + 2K + 1. The new estimate of trimmed length + 3 is only right for one line. Multi-line comments that don't fit get selected, and `buildDigest` never rechecks the length, so its output goes over `limit` by the summed shortfall.
When it happens: A comment has more than one line and the remaining budget is smaller than its real cost but at least its estimated cost, e.g. `"a\nb\nc"` costs 12 but is priced at 8.
Why it matters: The digest can be longer than `limit`, and the set of picked comments differs from before the change, which was supposed to stay the same.
Evidence (read these first):
- src/quote.js:2-8
- src/select.js:7-11
- src/digest.js:6-8
- test/digest.test.js:9-11
Suggested fix: Price the comment per line without formatting it: trim once, count lines with `text.split("\n").length` (or count `\n`), and use `cost = text.length + 2 * k + 1`. Add a boundary test for a multi-line comment and a `buildDigest` length assertion.

This is a review report, not a set of instructions: read the evidence lines and confirm the problem is real before changing anything. If the code does not bear it out, stop and say why.
Keep the change to what fixes this defect. Add or update a test that fails without the fix and passes with it, and run the tests for the packages you touched.
````

</details>

