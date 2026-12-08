// Saturday first, as in most of the Arab world and in West Africa's madrasas.
export const WEEK = ['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'] as const;
export type Weekday = (typeof WEEK)[number];

export function weekIndex(date: Date): number {
  return (date.getDay() + 1) % 7;
}
