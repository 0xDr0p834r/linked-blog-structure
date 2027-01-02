/** Cuts a preview after its last whole word and marks the cut with "…". */
export function truncate(text: string, length: number) {
  if (text.slice(length).trim() === "") return text.trim();
  let head = text.slice(0, length);
  // Drop a word the cut split in half. The limit keeps text without spaces whole.
  if (!/\s/.test(text.charAt(length))) head = head.replace(/\s+\S{0,40}$/, "");
  // Don't leave a stray comma, colon or list marker before the "…".
  return `${head.replace(/[\s,;:(*+-]+$/, "").trimStart()}…`;
}
