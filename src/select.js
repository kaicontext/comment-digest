// Picks the comments that fit in `budget` characters, newest first.
// Each comment costs its quoted length plus the newline that follows it. The
// quoted length is worked out here: quote() adds "> " to every line.
export function selectComments(comments, budget) {
  const newestFirst = [...comments].sort((a, b) => b.createdAt - a.createdAt);
  const chosen = [];
  let remaining = budget;
  for (const comment of newestFirst) {
    const text = comment.text.trimEnd();
    const lines = text.split("\n").length;
    const cost = text.length + 2 * lines + 1;
    if (cost > remaining) continue;
    chosen.push(comment);
    remaining -= cost;
  }
  return chosen;
}
