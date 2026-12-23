import { quote } from "./quote.js";

// Picks the comments that fit in `budget` characters, newest first.
// Each comment costs its quoted length plus the newline that follows it.
export function selectComments(comments, budget) {
  const newestFirst = [...comments].sort((a, b) => b.createdAt - a.createdAt);
  const chosen = [];
  let remaining = budget;
  for (const comment of newestFirst) {
    const cost = quote(comment.text).length + 1;
    if (cost > remaining) continue;
    chosen.push(comment);
    remaining -= cost;
  }
  return chosen;
}
