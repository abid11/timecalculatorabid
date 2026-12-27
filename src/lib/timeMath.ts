export type CalculatorMode = 'duration' | 'add-subtract' | 'timesheet' | 'converter';

export interface HistoryItem {
  id: string;
  mode: CalculatorMode;
  summary: string;
  result: string;
  detail: string;
  timestamp: number;
  payload: Record<string, unknown>;
}

export function pad2(n: number): string {
  return String(Math.floor(Math.abs(n))).padStart(2, '0');
}

export function parseTimeString(value: string): number | null {
  if (!value || !/^\d{1,2}:\d{2}(:\d{2})?$/.test(value.trim())) return null;
  const parts = value.trim().split(':').map(Number);
  const h = parts[0];
  const m = parts[1];
  const s = parts[2] ?? 0;
  if (h < 0 || h > 23 || m < 0 || m > 59 || s < 0 || s > 59) return null;
  return h * 3600 + m * 60 + s;
}

export function parseDateUTC(dateStr: string): number | null {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    return null;
  }
  return Math.floor(dt.getTime() / 86400000);
}

export function formatDateUTC(utcDay: number): string {
  const dt = new Date(utcDay * 86400000);
  const y = dt.getUTCFullYear();
  const m = pad2(dt.getUTCMonth() + 1);
  const d = pad2(dt.getUTCDate());
  return `${y}-${m}-${d}`;
}

export function formatHMS(totalSeconds: number, includeSeconds = true): string {
  const sign = totalSeconds < 0 ? '-' : '';
  const abs = Math.round(Math.abs(totalSeconds));
  const h = Math.floor(abs / 3600);
  const m = Math.floor((abs % 3600) / 60);
  const s = abs % 60;
  if (!includeSeconds && s === 0) {
    return `${sign}${h}:${pad2(m)}`;
  }
  return `${sign}${h}:${pad2(m)}:${pad2(s)}`;
}

export function formatHumanDuration(totalSeconds: number, includeDays = false, includeSeconds = true): string {
  const sign = totalSeconds < 0 ? '-' : '';
  let remaining = Math.round(Math.abs(totalSeconds));
  const days = includeDays ? Math.floor(remaining / 86400) : 0;
  remaining -= days * 86400;
  const hours = Math.floor(remaining / 3600);
  remaining -= hours * 3600;
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;

  const chunks: string[] = [];
  if (days > 0) chunks.push(`${days} ${days === 1 ? 'day' : 'days'}`);
  if (hours > 0) chunks.push(`${hours} hr`);
  if (minutes > 0) chunks.push(`${minutes} min`);
  if (includeSeconds && seconds > 0) chunks.push(`${seconds} sec`);
  if (chunks.length === 0) chunks.push(includeSeconds ? '0 sec' : '0 min');

  return sign + chunks.join(' ');
}

export function formatClockTimes(secondsFromMidnight: number, showSeconds = false): {
  time24: string;
  time12: string;
} {
  const normalized = ((Math.round(secondsFromMidnight) % 86400) + 86400) % 86400;
  const h24 = Math.floor(normalized / 3600);
  const m = Math.floor((normalized % 3600) / 60);
  const s = normalized % 60;

  const time24 = showSeconds ? `${pad2(h24)}:${pad2(m)}:${pad2(s)}` : `${pad2(h24)}:${pad2(m)}`;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const time12 = showSeconds
    ? `${h12}:${pad2(m)}:${pad2(s)} ${period}`
    : `${h12}:${pad2(m)} ${period}`;

  return { time24, time12 };
}

export function calculateDuration(params: {
  startTime: string;
  endTime: string;
  useDates: boolean;
  startDate: string;
  endDate: string;
  overnightAuto: boolean;
}): { error?: string; totalSeconds?: number; crossedMidnight?: boolean; daySpan?: number } {
  const startSec = parseTimeString(params.startTime);
  const endSec = parseTimeString(params.endTime);

  if (startSec === null) return { error: 'Enter a valid start time (HH:MM or HH:MM:SS).' };
  if (endSec === null) return { error: 'Enter a valid end time (HH:MM or HH:MM:SS).' };

  if (params.useDates) {
    const startDay = parseDateUTC(params.startDate);
    const endDay = parseDateUTC(params.endDate);
    if (startDay === null) return { error: 'Enter a valid start date.' };
    if (endDay === null) return { error: 'Enter a valid end date.' };

    const totalStart = startDay * 86400 + startSec;
    const totalEnd = endDay * 86400 + endSec;
    if (totalEnd < totalStart) {
      return { error: 'End date and time must be on or after the start date and time.' };
    }
    const diff = totalEnd - totalStart;
    return {
      totalSeconds: diff,
      crossedMidnight: endDay > startDay,
      daySpan: endDay - startDay,
    };
  }

  let diff = endSec - startSec;
  let crossedMidnight = false;
  if (diff < 0) {
    if (params.overnightAuto) {
      diff += 86400;
      crossedMidnight = true;
    } else {
      return { error: 'End time is earlier than start time. Enable overnight shift or add dates.' };
    }
  }
  return { totalSeconds: diff, crossedMidnight, daySpan: crossedMidnight ? 1 : 0 };
}

export function calculateAddSubtract(params: {
  startTime: string;
  useDate: boolean;
  startDate: string;
  operation: 'add' | 'subtract';
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}): {
  error?: string;
  resultClockSec?: number;
  dayOffset?: number;
  resultDate?: string;
  deltaSeconds?: number;
} {
  const startSec = parseTimeString(params.startTime);
  if (startSec === null) return { error: 'Enter a valid start time (HH:MM or HH:MM:SS).' };

  if (params.days < 0 || params.hours < 0 || params.minutes < 0 || params.seconds < 0) {
    return { error: 'Duration values must be zero or positive. Use Subtract to go backward.' };
  }

  const d = Number.isFinite(params.days) ? params.days : 0;
  const h = Number.isFinite(params.hours) ? params.hours : 0;
  const m = Number.isFinite(params.minutes) ? params.minutes : 0;
  const s = Number.isFinite(params.seconds) ? params.seconds : 0;

  const deltaSeconds = Math.round(d * 86400 + h * 3600 + m * 60 + s);
  const signedDelta = params.operation === 'add' ? deltaSeconds : -deltaSeconds;
  const totalSec = startSec + signedDelta;

  const dayOffset = Math.floor(totalSec / 86400);
  const resultClockSec = ((totalSec % 86400) + 86400) % 86400;

  let resultDate: string | undefined;
  if (params.useDate) {
    const startDay = parseDateUTC(params.startDate);
    if (startDay === null) return { error: 'Enter a valid start date.' };
    resultDate = formatDateUTC(startDay + dayOffset);
  }

  return { resultClockSec, dayOffset, resultDate, deltaSeconds: signedDelta };
}

export function formatDecimal(num: number, maxDecimals = 4): string {
  if (!Number.isFinite(num)) return '0';
  const rounded = Number(num.toFixed(maxDecimals));
  return String(rounded);
}

export function formatCurrency(amount: number, currencySymbol: string): string {
  const formatted = amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${currencySymbol}${formatted}`;
}

export function getTodayISO(): string {
  const now = new Date();
  return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`;
}
