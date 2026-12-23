// Picks the comments that fit in `budget` characters, newest first.
// Each comment costs its quoted length plus the newline that follows it.
export function selectComments(comments, budget) {
  const newestFirst = [...comments].sort((a, b) => b.createdAt - a.createdAt);
  const chosen = [];
  let remaining = budget;
  for (const comment of newestFirst) {
    const cost = comment.text.trimEnd().length + 3;
    if (cost > remaining) continue;
    chosen.push(comment);
    remaining -= cost;
  }
  return chosen;
}
