import { format } from 'date-fns';

export function daysAgo(n: number): Date {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
}

export function formatLocal(iso: string | number | Date) {
  return format(new Date(iso), 'yyyy-MM-dd HH:mm');
}

