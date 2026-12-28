import { HistoryItem } from './timeMath';
import { HISTORY_STORAGE_KEY } from './seo';

export function loadHistory(): HistoryItem[] {
  try {
    const raw = (typeof window !== 'undefined' ? window.localStorage.getItem(HISTORY_STORAGE_KEY) : null);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, 20);
  } catch {
    return [];
  }
}

export function saveHistory(items: HistoryItem[]): void {
  try {
    window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(items.slice(0, 20)));
  } catch {
    // Ignore quota or storage restriction errors silently
  }
}

export function addHistoryItem(
  existing: HistoryItem[],
  item: Omit<HistoryItem, 'id' | 'timestamp'>
): HistoryItem[] {
  const newItem: HistoryItem = {
    ...item,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: Date.now(),
  };
  // Deduplicate identical latest entry
  if (
    existing.length > 0 &&
    existing[0].mode === newItem.mode &&
    existing[0].summary === newItem.summary &&
    existing[0].result === newItem.result
  ) {
    return existing;
  }
  const updated = [newItem, ...existing].slice(0, 20);
  saveHistory(updated);
  return updated;
}
