// List logic for the order section. Pure functions, no browser APIs.
import type { OrderItem } from "./whatsappMessage";

export const MAX_ITEMS = 30;
export type ListItem = OrderItem & { id: string };

const clean = (s: string) => s.replace(/\s+/g, " ").trim();
const key = (s: string) => clean(s).toLowerCase();

let counter = 0;
export const newId = () => `${Date.now().toString(36)}-${(counter++).toString(36)}`;

/** Splits "Dolo 650, Pan 40\nCetirizine" into separate names. */
export function splitNames(text: string): string[] {
  return text.split(/[,\r\n]+/).map(clean).filter(Boolean);
}

export type AddResult = {
  list: ListItem[];
  added: string[];
  merged: string[]; // already in the list (name match ignoring case)
  skipped: string[]; // over the item limit
};

/** Adds entries, merging exact duplicates (ignoring case) and enforcing MAX_ITEMS.
 *  A duplicate takes the newer quantity if one is given. */
export function addToList(list: ListItem[], entries: OrderItem[]): AddResult {
  const next = [...list];
  const res: AddResult = { list: next, added: [], merged: [], skipped: [] };
  for (const e of entries) {
    const name = clean(e.name);
    if (!name) continue;
    const qty = clean(e.qty ?? "");
    const i = next.findIndex((it) => key(it.name) === key(name));
    if (i >= 0) {
      if (qty) next[i] = { ...next[i], qty };
      res.merged.push(next[i].name);
    } else if (next.length >= MAX_ITEMS) {
      res.skipped.push(name);
    } else {
      next.push({ id: newId(), name, qty: qty || undefined });
      res.added.push(name);
    }
  }
  return res;
}

/** Applies an edit. If the new name matches another item, the two are merged. */
export function editItem(list: ListItem[], id: string, name: string, qty: string): { list: ListItem[]; mergedInto?: string } {
  const n = clean(name);
  const q = clean(qty);
  const other = list.find((it) => it.id !== id && key(it.name) === key(n));
  if (other) {
    return {
      list: list
        .filter((it) => it.id !== id)
        .map((it) => (it.id === other.id ? { ...it, qty: q || it.qty } : it)),
      mergedInto: other.name,
    };
  }
  return { list: list.map((it) => (it.id === id ? { ...it, name: n, qty: q || undefined } : it)) };
}

/** Reads a saved list defensively: anything malformed is dropped. */
export function parseSaved(raw: string | null): ListItem[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    const out: ListItem[] = [];
    for (const d of data) {
      if (out.length >= MAX_ITEMS) break;
      if (!d || typeof d !== "object") continue;
      const it = d as Partial<ListItem>;
      if (typeof it.name !== "string" || !clean(it.name)) continue;
      const name = clean(it.name).slice(0, 100);
      if (out.some((o) => key(o.name) === key(name))) continue;
      const qty = typeof it.qty === "string" && clean(it.qty) ? clean(it.qty).slice(0, 40) : undefined;
      out.push({ id: typeof it.id === "string" && it.id ? it.id : newId(), name, qty });
    }
    return out;
  } catch {
    return [];
  }
}
