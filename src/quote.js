// Formats a comment as a chat quote: every line starts with "> ".
export function quote(text) {
  return text
    .trimEnd()
    .split("\n")
    .map((line) => `> ${line}`)
    .join("\n");
}
