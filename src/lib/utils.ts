import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatYearRange(start: number | string, end: number | string | null): string {
  const s = String(start);
  if (end === null || end === undefined || end === "") return s;
  const e = String(end);
  if (s === e) return s;
  return `${s}–${e}`;
}

const MONTH_INDEX: Record<string, number> = {
  jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
  jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12,
};

// Converts a period value (year number or "Mon YYYY" / "d Mon YYYY" string)
// into a sortable key. null means ongoing/present -> sorts first.
function periodKey(value: number | string | null | undefined): number {
  if (value === null || value === undefined || value === "") {
    return Number.POSITIVE_INFINITY;
  }
  if (typeof value === "number") return value * 100 + 12;
  const s = String(value);
  const yearMatch = s.match(/(19|20)\d{2}/);
  if (!yearMatch) return 0;
  const year = parseInt(yearMatch[0], 10);
  const monthMatch = s.slice(0, yearMatch.index).match(
    /jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/i,
  );
  const month = monthMatch ? MONTH_INDEX[monthMatch[0].toLowerCase()] : 12;
  return year * 100 + month;
}

function yearOf(value: number | string | null | undefined): number {
  if (value === null || value === undefined || value === "") {
    return Number.POSITIVE_INFINITY;
  }
  if (typeof value === "number") return value;
  const m = String(value).match(/(19|20)\d{2}/);
  return m ? parseInt(m[0], 10) : 0;
}

// Sorts service-style entries newest-first: ongoing/present, then by end
// year, start year, and finally exact month-level dates as tiebreaks.
export function comparePeriodEntries(
  a: { year_start?: number | string | null; year_end?: number | string | null },
  b: { year_start?: number | string | null; year_end?: number | string | null },
): number {
  return (
    yearOf(b.year_end) - yearOf(a.year_end) ||
    yearOf(b.year_start) - yearOf(a.year_start) ||
    periodKey(b.year_end) - periodKey(a.year_end) ||
    periodKey(b.year_start) - periodKey(a.year_start)
  );
}
