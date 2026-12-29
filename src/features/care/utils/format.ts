const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_LONG = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function parseISODate(iso: string): Date {
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d);
  }
  return new Date(iso);
}

export function shortDate(value: string | Date): string {
  const d = typeof value === 'string' ? parseISODate(value) : value;
  return `${MONTHS[d.getMonth()]} ${d.getDate()}`;
}

export function longDate(value: string | Date): string {
  const d = typeof value === 'string' ? parseISODate(value) : value;
  return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

export function monthHeading(value: string): string {
  const d = parseISODate(value);
  return `${MONTHS_LONG[d.getMonth()]} ${d.getFullYear()}`;
}

export function timeOf(value: string | Date): string {
  const d = typeof value === 'string' ? new Date(value) : value;
  const h = d.getHours();
  const m = String(d.getMinutes()).padStart(2, '0');
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${m} ${suffix}`;
}

export function isToday(iso: string): boolean {
  const d = parseISODate(iso);
  const now = new Date();
  return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
}

export function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}

export function possessive(name: string): string {
  const n = name.trim() || 'Untitled';
  return n.endsWith('s') ? `${n}’` : `${n}’s`;
}
