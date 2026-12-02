import type { Saved } from "./types";

const KEY = "chat:v1";
export const EMPTY: Saved = { messages: [], totals: { prompt: 0, completion: 0, total: 0 }, metrics: null };

export function load(): Saved {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY;
  } catch {
    return EMPTY; // JSON corrupto: empezar limpio
  }
}
export const save = (s: Saved) => localStorage.setItem(KEY, JSON.stringify(s));
export const clear = () => localStorage.removeItem(KEY);
