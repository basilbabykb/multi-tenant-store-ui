/**
 * Reads and parses a JSON array from localStorage, guarding against corrupt,
 * partially written, tampered, or legacy-shaped values. When the stored value
 * is missing, unparseable, or not an array, an empty array is returned and the
 * offending key is removed so the store self-heals on the next read.
 */
export function readJsonArray<T>(key: string): T[] {
  const raw = localStorage.getItem(key);
  if (raw === null) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as T[];
    }
  } catch {
    // Fall through to clear the corrupt value below.
  }
  localStorage.removeItem(key);
  return [];
}
