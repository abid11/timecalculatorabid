import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, BookmarkPlus } from 'lucide-react';
import {
  calculateAddSubtract,
  formatClockTimes,
  formatHumanDuration,
  getTodayISO,
  HistoryItem,
} from '../lib/timeMath';
import { CopyButton } from './CopyButton';

interface AddSubtractCalcProps {
  onSaveHistory: (item: Omit<HistoryItem, 'id' | 'timestamp'>) => void;
  restorePayload?: Record<string, unknown> | null;
  onRestoreConsumed?: () => void;
}

const PRESETS = [
  { label: '+1 hr 45 min', op: 'add' as const, d: 0, h: 1, m: 45, s: 0 },
  { label: '+8 hr 30 min', op: 'add' as const, d: 0, h: 8, m: 30, s: 0 },
  { label: '−45 min', op: 'subtract' as const, d: 0, h: 0, m: 45, s: 0 },
  { label: '+2 days 3 hr', op: 'add' as const, d: 2, h: 3, m: 0, s: 0 },
];

export function AddSubtractCalc({ onSaveHistory, restorePayload, onRestoreConsumed }: AddSubtractCalcProps) {
  const today = useMemo(() => getTodayISO(), []);
  const [startTime, setStartTime] = useState('09:00');
  const [useDate, setUseDate] = useState(false);
  const [startDate, setStartDate] = useState(today);
  const [operation, setOperation] = useState<'add' | 'subtract'>('add');
  const [days, setDays] = useState('0');
  const [hours, setHours] = useState('1');
  const [minutes, setMinutes] = useState('45');
  const [seconds, setSeconds] = useState('0');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (!restorePayload) return;
    if (typeof restorePayload.startTime === 'string') setStartTime(restorePayload.startTime);
    if (typeof restorePayload.useDate === 'boolean') setUseDate(restorePayload.useDate);
    if (typeof restorePayload.startDate === 'string') setStartDate(restorePayload.startDate);
    if (restorePayload.operation === 'add' || restorePayload.operation === 'subtract') {
      setOperation(restorePayload.operation);
    }
    if (restorePayload.days !== undefined) setDays(String(restorePayload.days));
    if (restorePayload.hours !== undefined) setHours(String(restorePayload.hours));
    if (restorePayload.minutes !== undefined) setMinutes(String(restorePayload.minutes));
    if (restorePayload.seconds !== undefined) setSeconds(String(restorePayload.seconds));
    if (onRestoreConsumed) onRestoreConsumed();
  }, [restorePayload, onRestoreConsumed]);

  const parsedD = Number(days === '' ? 0 : days);
  const parsedH = Number(hours === '' ? 0 : hours);
  const parsedM = Number(minutes === '' ? 0 : minutes);
  const parsedS = Number(seconds === '' ? 0 : seconds);

  const result = useMemo(
    () =>
      calculateAddSubtract({
        startTime,
        useDate,
        startDate,
        operation,
        days: parsedD,
        hours: parsedH,
        minutes: parsedM,
        seconds: parsedS,
      }),
    [startTime, useDate, startDate, operation, parsedD, parsedH, parsedM, parsedS]
  );

  const showSeconds = parsedS > 0 || startTime.split(':').length === 3;
  const formattedClock =
    result.resultClockSec !== undefined ? formatClockTimes(result.resultClockSec, showSeconds) : null;

  const dayLabel =
    result.dayOffset === undefined || result.dayOffset === 0
      ? 'Same day'
      : result.dayOffset > 0
        ? `+${result.dayOffset} ${result.dayOffset === 1 ? 'day' : 'days'}`
        : `${result.dayOffset} ${result.dayOffset === -1 ? 'day' : 'days'}`;

  const deltaLabel = formatHumanDuration(Math.abs(result.deltaSeconds ?? 0), true, parsedS > 0);
  const copyText = formattedClock
    ? `${formattedClock.time12} (${formattedClock.time24})${result.resultDate ? ` on ${result.resultDate}` : ` · ${dayLabel}`}`
    : '';

  const handleSave = () => {
    if (result.error || !formattedClock) return;
    const opSign = operation === 'add' ? '+' : '−';
    onSaveHistory({
      mode: 'add-subtract',
      summary: `${startTime} ${opSign} ${deltaLabel}`,
      result: formattedClock.time12,
      detail: `${formattedClock.time24}${result.resultDate ? ` · ${result.resultDate}` : ` · ${dayLabel}`}`,
      payload: {
        startTime,
        useDate,
        startDate,
        operation,
        days: parsedD,
        hours: parsedH,
        minutes: parsedM,
        seconds: parsedS,
      },
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1600);
  };

  return (
    <div className="space-y-6">
      {/* Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-500 mr-1">Presets:</span>
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setOperation(p.op);
              setDays(String(p.d));
              setHours(String(p.h));
              setMinutes(String(p.m));
              setSeconds(String(p.s));
            }}
            className="px-3 py-1.5 text-xs font-medium font-mono tabular-nums text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[34px]"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Start time + Operation toggle */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-end">
        <div className="space-y-2.5">
          <div>
            <label htmlFor="addsub-start-time" className="block text-sm font-medium text-slate-800 mb-1.5">
              Start Time
            </label>
            <input
              id="addsub-start-time"
              type="time"
              step={showSeconds ? 1 : 60}
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full h-12 px-3.5 text-base font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
            />
          </div>
          {useDate && (
            <div>
              <label htmlFor="addsub-start-date" className="block text-xs font-medium text-slate-600 mb-1">
                Start Date
              </label>
              <input
                id="addsub-start-date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full h-10 px-3 text-sm font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
              />
            </div>
          )}
        </div>

        <div>
          <span className="block text-sm font-medium text-slate-800 mb-1.5">Operation</span>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg h-12">
            <button
              type="button"
              onClick={() => setOperation('add')}
              aria-pressed={operation === 'add'}
              className={`rounded-md text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                operation === 'add'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              + Add
            </button>
            <button
              type="button"
              onClick={() => setOperation('subtract')}
              aria-pressed={operation === 'subtract'}
              className={`rounded-md text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                operation === 'subtract'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              − Subtract
            </button>
          </div>
        </div>
      </div>

      {/* Duration fields */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div>
          <label htmlFor="addsub-days" className="block text-xs font-medium text-slate-600 mb-1">
            Days
          </label>
          <input
            id="addsub-days"
            type="number"
            min="0"
            inputMode="numeric"
            value={days}
            onChange={(e) => setDays(e.target.value)}
            className="w-full h-11 px-3 text-base font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="addsub-hours" className="block text-xs font-medium text-slate-600 mb-1">
            Hours
          </label>
          <input
            id="addsub-hours"
            type="number"
            min="0"
            inputMode="numeric"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            className="w-full h-11 px-3 text-base font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="addsub-minutes" className="block text-xs font-medium text-slate-600 mb-1">
            Minutes
          </label>
          <input
            id="addsub-minutes"
            type="number"
            min="0"
            inputMode="numeric"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            className="w-full h-11 px-3 text-base font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="addsub-seconds" className="block text-xs font-medium text-slate-600 mb-1">
            Seconds
          </label>
          <input
            id="addsub-seconds"
            type="number"
            min="0"
            inputMode="numeric"
            value={seconds}
            onChange={(e) => setSeconds(e.target.value)}
            className="w-full h-11 px-3 text-base font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
          />
        </div>
      </div>

      <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={useDate}
          onChange={(e) => setUseDate(e.target.checked)}
          className="w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
        />
        <span>Include start date to compute exact end date</span>
      </label>

      {/* Output */}
      {result.error || !formattedClock ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-4 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
          <span>{result.error}</span>
        </div>
      ) : (
        <div
          aria-live="polite"
          className="bg-slate-50 border border-slate-200 rounded-lg p-5 sm:p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Resulting Time · {dayLabel}
                {result.resultDate ? ` · ${result.resultDate}` : ''}
              </p>
              <p className="text-3xl sm:text-4xl font-semibold font-mono tabular-nums text-slate-900 mt-1 tracking-tight">
                {formattedClock.time12}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px]"
              >
                <BookmarkPlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{savedNotice ? 'Saved' : 'Save'}</span>
              </button>
              <CopyButton text={copyText} />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-5 pt-5 border-t border-slate-200">
            <div>
              <p className="text-xs text-slate-500">24-Hour Clock</p>
              <p className="text-lg font-semibold font-mono tabular-nums text-blue-700 mt-0.5">
                {formattedClock.time24}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Day Shift</p>
              <p className="text-lg font-semibold font-mono tabular-nums text-slate-900 mt-0.5">
                {dayLabel}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Applied Change</p>
              <p className="text-lg font-semibold font-mono tabular-nums text-slate-900 mt-0.5">
                {operation === 'add' ? '+' : '−'}{deltaLabel}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
