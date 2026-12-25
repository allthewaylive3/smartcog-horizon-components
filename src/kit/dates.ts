// src/kit/dates.ts
// Days and times in the visitor's language. A day is written YYYY-MM-DD and has no time zone; a moment is in UTC
// and shows in the visitor's own.
const DAY_MS = 86_400_000;

const readDay = (day: string): Date => new Date(`${day}T00:00:00Z`);

export function writeDay(day: string, locale: string, options: Intl.DateTimeFormatOptions): string {
  const date = readDay(day);
  return Number.isNaN(date.getTime()) ? day : new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format(date);
}

export function writeMoment(moment: string, locale: string, options: Intl.DateTimeFormatOptions): string {
  const date = new Date(moment);
  return Number.isNaN(date.getTime()) ? moment : new Intl.DateTimeFormat(locale, options).format(date);
}

export function addDays(day: string, count: number): string {
  return new Date(readDay(day).getTime() + count * DAY_MS).toISOString().slice(0, 10);
}

// Today where the visitor is.
export function getToday(): string {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

export const getTimeZone = (): string => Intl.DateTimeFormat().resolvedOptions().timeZone;
