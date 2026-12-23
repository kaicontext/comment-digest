# Two more use cases to test

These are candidates. We haven't reproduced either one, and we don't know yet whether Kai finds them.

## A. The change is fine, but another file depended on the old behavior

The reader is an engineering lead whose team shares helper functions across a service. A coding agent changes a permission helper so it returns a list of roles where it used to return true or false, and updates the caller it was working on. A second caller, in a file the pull request doesn't touch, still treats the result as true or false. An empty list counts as true in JavaScript, so a person with no roles gets in. The risk is that the diff looks complete, and the broken file isn't in it. To write this one we need a small demo with both callers, passing tests on the change, a new test where a person with no roles is let in, a Kai review that names the second file, and the same test passing after the fix.

## B. The agent changed the test to match the wrong result

The reader is an engineering lead who treats passing tests as the main signal to merge. A coding agent changes how an invoice total is rounded, a test fails, and the agent updates the expected number in the test so it passes. The risk is that the test now protects the wrong result, and the pull request shows as passing. To write this one we need a demo with a written rounding rule, the original test failing on the code change, the edited test passing, a Kai review that says the expected number no longer follows the rule, and the original test passing after the fix. If Kai doesn't flag the edited test, we record that and don't write the page.
