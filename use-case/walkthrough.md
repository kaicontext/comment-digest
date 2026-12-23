# Founder walkthrough outline (about 4 minutes)

One screen recording, with Jacob talking over it. Say at the start that this is a demo and the bug was put in on purpose.

| Time | On screen | What to cover |
| :-- | :-- | :-- |
| 0:00–0:30 | The pull request title and description | The pull request changes one calculation and says nothing else changes. Would you merge it? Say that it's a demo with a planted bug. |
| 0:30–1:10 | The diff, then `src/quote.js` | What the app does, the message limit, and the `> ` added to every line. Let people look for the bug. |
| 1:10–1:35 | The five passing tests and the passing GitHub Actions run | The tests that check size only use comments with one line. |
| 1:35–2:25 | Kai's comment | Read the finding and the 12 versus 8 example. Show the four files it points to. |
| 2:25–3:05 | Terminal: run the new test on the change, then on the original code | It fails at 204 characters against a limit of 200, and passes on the original code. |
| 3:05–3:35 | The fix, six passing tests, Kai's follow-up | The fix counts every line. Kai marks its comment as fixed. |
| 3:35–4:00 | The pull request, then the install page | This is one example and Kai can miss bugs, so try it on a pull request from your own team. |

Before recording:

- Hide other tabs, bookmarks, notifications and account menus.
- Don't open other Kai repositories.
- For the walkthrough, focus on the relevant finding and the fixed status. The original review says any auto-approval was shadow mode; no approval was made.

The same steps can be reused for the tutorials in #31 to #35.
