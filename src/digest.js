import { quote } from "./quote.js";
import { selectComments } from "./select.js";

// Builds one chat message with as many comments as fit under `limit`.
export function buildDigest(title, comments, limit) {
  const header = `New comments on ${title}\n`;
  const chosen = selectComments(comments, limit - header.length);
  return header + chosen.map((c) => `${quote(c.text)}\n`).join("");
}
