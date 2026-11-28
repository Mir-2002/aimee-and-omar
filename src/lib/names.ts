/** "  José  dela Cruz " -> "jose dela cruz". Used to match guests and spot duplicates. */
export function normalizeName(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9' -]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function nameKey(firstName: string, lastName: string): string {
  return `${normalizeName(firstName)}|${normalizeName(lastName)}`;
}

/** Tidies spacing but keeps the guest's own capitalisation. */
export function cleanName(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}
