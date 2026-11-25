// Client search over the compact index at /data/search.json (fetched once, on demand).

export type IndexRow = [slug: string, name: string, brand: string, category: string, price: number, sku: string, kind: string, tone: string];

let cache: Promise<IndexRow[]> | null = null;

export function loadIndex() {
  if (!cache) {
    cache = fetch("/data/search.json")
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json() as Promise<IndexRow[]>;
      })
      .catch((err) => {
        cache = null;
        throw err;
      });
  }
  return cache;
}

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9 ]+/g, " ");

/** Every word of the query must match; matches in the name rank first. */
export function searchIndex(rows: IndexRow[], query: string, limit = Infinity) {
  const words = norm(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const scored: { row: IndexRow; score: number }[] = [];
  for (const row of rows) {
    const name = norm(row[1]);
    const hay = `${name} ${norm(row[2])} ${norm(row[3])} ${row[5].toLowerCase()}`;
    if (!words.every((w) => hay.includes(w))) continue;
    let score = 0;
    for (const w of words) {
      if (name.startsWith(w)) score += 3;
      else if (new RegExp(`\\b${w}`).test(name)) score += 2;
      else if (name.includes(w)) score += 1;
    }
    scored.push({ row, score });
  }
  scored.sort((a, b) => b.score - a.score || a.row[1].localeCompare(b.row[1]));
  return scored.slice(0, limit).map((s) => s.row);
}
