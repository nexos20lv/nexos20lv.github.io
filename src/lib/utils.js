export function loc(value, lang) {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return value[lang] ?? value.fr;
}

export function pad2(n) {
  return String(n).padStart(2, "0");
}
