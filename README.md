# comment-digest

Collects new comments on a document into one chat message.

- `src/quote.js` formats a comment as a chat quote.
- `src/select.js` picks the comments that fit in one message, newest first.
- `src/digest.js` builds the message.
- `src/send.js` posts it. The chat service rejects messages over its character limit.

Run the tests with `npm test`. There are no dependencies.
