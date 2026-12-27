import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, BookmarkPlus } from 'lucide-react';
import {
  calculateDuration,
  formatDecimal,
  formatHMS,
  formatHumanDuration,
  getTodayISO,
  HistoryItem,
} from '../lib/timeMath';
import { CopyButton } from './CopyButton';

interface DurationCalcProps {
  onSaveHistory: (item: Omit<HistoryItem, 'id' | 'timestamp'>) => void;
  restorePayload?: Record<string, unknown> | null;
  onRestoreConsumed?: () => void;
}

const DURATION_PRESETS = [
  { label: '09:00 – 17:30', start: '09:00', end: '17:30', desc: 'Workday' },
  { label: '08:30 – 17:00', start: '08:30', end: '17:00', desc: 'Standard shift' },
  { label: '22:00 – 06:00', start: '22:00', end: '06:00', desc: 'Overnight' },
  { label: '13:00 – 14:15', start: '13:00', end: '14:15', desc: 'Meeting' },
];

export function DurationCalc({ onSaveHistory, restorePayload, onRestoreConsumed }: DurationCalcProps) {
  const today = useMemo(() => getTodayISO(), []);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('17:30');
  const [includeSeconds, setIncludeSeconds] = useState(false);
  const [useDates, setUseDates] = useState(false);
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);
  const [overnightAuto, setOvernightAuto] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (!restorePayload) return;
    if (typeof restorePayload.startTime === 'string') setStartTime(restorePayload.startTime);
    if (typeof restorePayload.endTime === 'string') setEndTime(restorePayload.endTime);
    if (typeof restorePayload.includeSeconds === 'boolean') setIncludeSeconds(restorePayload.includeSeconds);
    if (typeof restorePayload.useDates === 'boolean') setUseDates(restorePayload.useDates);
    if (typeof restorePayload.startDate === 'string') setStartDate(restorePayload.startDate);
    if (typeof restorePayload.endDate === 'string') setEndDate(restorePayload.endDate);
    if (typeof restorePayload.overnightAuto === 'boolean') setOvernightAuto(restorePayload.overnightAuto);
    if (onRestoreConsumed) onRestoreConsumed();
  }, [restorePayload, onRestoreConsumed]);

  const result = useMemo(
    () =>
      calculateDuration({
        startTime,
        endTime,
        useDates,
        startDate,
        endDate,
        overnightAuto,
      }),
    [startTime, endTime, useDates, startDate, endDate, overnightAuto]
  );

  const applyPreset = (start: string, end: string) => {
    setUseDates(false);
    setIncludeSeconds(false);
    setStartTime(start);
    setEndTime(end);
    setOvernightAuto(true);
  };

  const handleSave = () => {
    if (result.error || result.totalSeconds === undefined) return;
    const decHours = formatDecimal(result.totalSeconds / 3600, 4);
    const human = formatHumanDuration(result.totalSeconds, useDates, includeSeconds);
    const summary = useDates
      ? `${startDate} ${startTime} → ${endDate} ${endTime}`
      : `${startTime} → ${endTime}${result.crossedMidnight ? ' (+1d)' : ''}`;

    onSaveHistory({
      mode: 'duration',
      summary,
      result: human,
      detail: `${decHours} dec hr · ${formatHMS(result.totalSeconds, true)}`,
      payload: {
        startTime,
        endTime,
        includeSeconds,
        useDates,
        startDate,
        endDate,
        overnightAuto,
      },
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1600);
  };

  const totalSec = result.totalSeconds ?? 0;
  const decimalHours = formatDecimal(totalSec / 3600, 4);
  const decimalHours2 = (totalSec / 3600).toFixed(2);
  const totalMinutes = formatDecimal(totalSec / 60, 2);
  const hmsString = formatHMS(totalSec, includeSeconds);
  const humanString = formatHumanDuration(totalSec, useDates && (result.daySpan ?? 0) > 0, includeSeconds || totalSec % 60 !== 0);
  const copyText = `${humanString} (${hmsString}) = ${decimalHours} decimal hours`;

  return (
    <div className="space-y-6">
      {/* Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-500 mr-1">Presets:</span>
        {DURATION_PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => applyPreset(p.start, p.end)}
            className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[34px]"
          >
            <span className="font-mono tabular-nums">{p.label}</span>
            <span className="text-slate-500 ml-1.5 hidden sm:inline">{p.desc}</span>
          </button>
        ))}
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-3">
          <div>
            <label htmlFor="dur-start-time" className="block text-sm font-medium text-slate-800 mb-1.5">
              Start Time
            </label>
            <input
              id="dur-start-time"
              type="time"
              step={includeSeconds ? 1 : 60}
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full h-12 px-3.5 text-base font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
            />
          </div>
          {useDates && (
            <div>
              <label htmlFor="dur-start-date" className="block text-xs font-medium text-slate-600 mb-1">
                Start Date
              </label>
              <input
                id="dur-start-date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full h-10 px-3 text-sm font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
              />
            </div>
          )}
        </div>

        <div className="space-y-3">
          <div>
            <label htmlFor="dur-end-time" className="block text-sm font-medium text-slate-800 mb-1.5">
              End Time
            </label>
            <input
              id="dur-end-time"
              type="time"
              step={includeSeconds ? 1 : 60}
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="w-full h-12 px-3.5 text-base font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
            />
          </div>
          {useDates && (
            <div>
              <label htmlFor="dur-end-date" className="block text-xs font-medium text-slate-600 mb-1">
                End Date
              </label>
              <input
                id="dur-end-date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full h-10 px-3 text-sm font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
              />
            </div>
          )}
        </div>
      </div>

      {/* Options row */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-slate-700">
        <label className="inline-flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={useDates}
            onChange={(e) => setUseDates(e.target.checked)}
            className="w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
          />
          <span>Include dates</span>
        </label>
        <label className="inline-flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={includeSeconds}
            onChange={(e) => setIncludeSeconds(e.target.checked)}
            className="w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
          />
          <span>Show seconds</span>
        </label>
        {!useDates && (
          <label className="inline-flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={overnightAuto}
              onChange={(e) => setOvernightAuto(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
            />
            <span>Overnight shift (+1 day if end &lt; start)</span>
          </label>
        )}
      </div>

      {/* Result Readout */}
      {result.error ? (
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
                Total Duration
                {result.crossedMidnight && !useDates && ' · Overnight (+1 day)'}
                {useDates && (result.daySpan ?? 0) > 0 && ` · Spans ${result.daySpan} ${result.daySpan === 1 ? 'day' : 'days'}`}
              </p>
              <p className="text-3xl sm:text-4xl font-semibold font-mono tabular-nums text-slate-900 mt-1 tracking-tight">
                {humanString}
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

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5 pt-5 border-t border-slate-200">
            <div>
              <p className="text-xs text-slate-500">Decimal Hours</p>
              <p className="text-lg font-semibold font-mono tabular-nums text-blue-700 mt-0.5">
                {decimalHours}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Clock Format</p>
              <p className="text-lg font-semibold font-mono tabular-nums text-slate-900 mt-0.5">
                {hmsString}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Total Minutes</p>
              <p className="text-lg font-semibold font-mono tabular-nums text-slate-900 mt-0.5">
                {totalMinutes}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Total Seconds</p>
              <p className="text-lg font-semibold font-mono tabular-nums text-slate-900 mt-0.5">
                {totalSec.toLocaleString('en-US')}
              </p>
            </div>
          </div>
          {decimalHours !== decimalHours2 && (
            <p className="text-xs text-slate-500 mt-3">
              Rounded to 2 decimals for payroll: <span className="font-mono tabular-nums font-medium text-slate-700">{decimalHours2} hrs</span>
            </p>
          )}
        </div>
      )}
    </div>
  );
}
