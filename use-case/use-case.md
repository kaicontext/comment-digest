# The tests passed. This small change still broke the output limit.

_This is a controlled example. We wrote the demo code and deliberately planted the bug, then ran a real Kai review on the pull request. It isn't a mistake a coding agent made by accident, and it isn't a customer's code or a customer's story._

You run an engineering team where most people use a coding agent every day. One of them opens a pull request that changes one calculation and says nothing else should behave differently. The tests pass, and you have to decide whether to merge it.

## The change

The app in this example collects comments on a document and sends them as one chat message. The chat service rejects messages that are too long, so the code adds up the size of each comment and stops including them when the message is full. Each line of a comment is sent with `> ` in front of it.

The old code formatted each comment to measure it. The new code skips that step:

```diff
- const cost = quote(comment.text).length + 1;
+ const cost = comment.text.trimEnd().length + 3;
```

For a comment with one line, both give the same number.

## Why the tests passed

All five tests passed on the change, locally and in GitHub Actions. The tests that check size only used comments with one line, so none of them could tell the old code from the new code.

## What Kai found

Kai read the changed file, the two files it works with, and the tests. It left this comment on the changed line, marked "Fix before merge":

> `quote` prefixes every line with "> ", so a K-line comment really costs trimmed length + 2K + 1. The new estimate of trimmed length + 3 is only right for one line. Multi-line comments that don't fit get selected, and `buildDigest` never rechecks the length, so its output goes over `limit` by the summed shortfall.

It also gave an input to try, which was a three-line comment that takes 12 characters and gets counted as 8.

![Kai's comment on the pull request, with notes](kai-finding-annotated.png)

## Checking it

You don't have to take the comment's word for it. We added a test with ten-line comments and a limit of 200 characters, and it failed on the change:

```text
not ok 6 - the digest stays under the limit when comments have several lines
  error: 'digest is 204 characters, limit is 200'
```

The same test passes on the original code, so the change caused the problem.

## The fix

The fix counts the extra characters on every line, and still doesn't format the comment:

```js
const text = comment.text.trimEnd();
const lines = text.split("\n").length;
const cost = text.length + 2 * lines + 1;
```

All six tests passed after that. Kai reviewed the new commits, marked its comment as fixed, and said the pull request was ready to merge. It also pointed out that the `> ` format is now written in two files, so someone changing one has to remember the other.

## The decision

Before the review, you had a small change with passing tests. After it, you had a specific input that broke the change and a test that proved it, so you could hold the merge, ask for the fix, and merge once the new test passed.

This is one example, and Kai can miss bugs. The best way to judge it is on a pull request from your own team.

**[Run Kai on a pull request](https://atlas.kaicontext.com/api/v1/auth/github?next=%2Fapi%2Fv1%2Fgithub%2Finstall)**
