import { loc, type Localized } from "./i18n";

export interface DurationBucket {
  key: string;
  min: number;
  max: number;
  label: Localized;
}

export const DURATION_BUCKETS: DurationBucket[] = [
  { key: "1-1", min: 1, max: 1, label: loc("1 Day", "1 Ngày") },
  { key: "2-5", min: 2, max: 5, label: loc("2 - 5 Days", "2 - 5 Ngày") },
  { key: "6-10", min: 6, max: 10, label: loc("6 - 10 Days", "6 - 10 Ngày") },
  { key: "11-99", min: 11, max: 99, label: loc("11+ Days", "11+ Ngày") },
];

// Not shown in the Duration dropdown; used by the menu links ("Multi-day Tours").
export const MULTI_DAY_BUCKET: DurationBucket = {
  key: "2-99",
  min: 2,
  max: 99,
  label: loc("Multi-day Tours", "Tour Nhiều Ngày"),
};

export function getDurationBucket(key: string): DurationBucket | undefined {
  if (key === MULTI_DAY_BUCKET.key) return MULTI_DAY_BUCKET;
  return DURATION_BUCKETS.find((b) => b.key === key);
}

export function parseDurationRange(param: string): { min: number; max: number } | null {
  const bucket = getDurationBucket(param);
  if (bucket) return { min: bucket.min, max: bucket.max };

  // A single number such as "1" means exactly that many days.
  const single = /^(\d+)$/.exec(param);
  if (single) return { min: Number(single[1]), max: Number(single[1]) };

  const match = /^(\d+)-(\d+)$/.exec(param);
  if (!match) return null;
  return { min: Number(match[1]), max: Number(match[2]) };
}
