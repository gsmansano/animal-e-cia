import { OpeningPeriod } from '@/types';

function formatTime(time: string): string {
  const [hours, minutes] = time.split(':');
  return minutes === '00' ? `${hours}h` : `${hours}h${minutes}`;
}

export function formatPeriods(periods: OpeningPeriod[]): string {
  return periods.map(({ opens, closes }) => `${formatTime(opens)} às ${formatTime(closes)}`).join(' | ');
}
