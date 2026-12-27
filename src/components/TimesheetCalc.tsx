import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, BookmarkPlus, Plus, Trash2 } from 'lucide-react';
import {
  formatCurrency,
  formatDecimal,
  formatHMS,
  formatHumanDuration,
  HistoryItem,
} from '../lib/timeMath';
import { CopyButton } from './CopyButton';

interface TimeEntryRow {
  id: string;
  label: string;
  op: 'add' | 'sub';
  hours: string;
  minutes: string;
  seconds: string;
}

interface TimesheetCalcProps {
  onSaveHistory: (item: Omit<HistoryItem, 'id' | 'timestamp'>) => void;
  restorePayload?: Record<string, unknown> | null;
  onRestoreConsumed?: () => void;
}

function makeRow(label: string, op: 'add' | 'sub', h: string, m: string, s = '0'): TimeEntryRow {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    label,
    op,
    hours: h,
    minutes: m,
    seconds: s,
  };
}

const CURRENCIES = [
  { code: 'USD', symbol: '$' },
  { code: 'EUR', symbol: '€' },
  { code: 'GBP', symbol: '£' },
  { code: 'CAD', symbol: 'CA$' },
  { code: 'AUD', symbol: 'A$' },
  { code: 'PKR', symbol: 'Rs ' },
  { code: 'INR', symbol: '₹' },
];

export function TimesheetCalc({ onSaveHistory, restorePayload, onRestoreConsumed }: TimesheetCalcProps) {
  const [rows, setRows] = useState<TimeEntryRow[]>(() => [
    makeRow('Entry 1', 'add', '1', '45', '0'),
    makeRow('Entry 2', 'add', '2', '30', '0'),
  ]);
  const [breakMinutes, setBreakMinutes] = useState('0');
  const [hourlyRate, setHourlyRate] = useState('');
  const [currency, setCurrency] = useState('$');
  const [useOvertime, setUseOvertime] = useState(false);
  const [overtimeThreshold, setOvertimeThreshold] = useState('40');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (!restorePayload) return;
    if (Array.isArray(restorePayload.rows)) {
      setRows(restorePayload.rows as TimeEntryRow[]);
    }
    if (typeof restorePayload.breakMinutes === 'string') setBreakMinutes(restorePayload.breakMinutes);
    if (typeof restorePayload.hourlyRate === 'string') setHourlyRate(restorePayload.hourlyRate);
    if (typeof restorePayload.currency === 'string') setCurrency(restorePayload.currency);
    if (typeof restorePayload.useOvertime === 'boolean') setUseOvertime(restorePayload.useOvertime);
    if (typeof restorePayload.overtimeThreshold === 'string') {
      setOvertimeThreshold(restorePayload.overtimeThreshold);
    }
    if (onRestoreConsumed) onRestoreConsumed();
  }, [restorePayload, onRestoreConsumed]);

  const summary = useMemo(() => {
    let grossSec = 0;
    let hasNegativeInput = false;
    let anySeconds = false;

    for (const row of rows) {
      const h = Number(row.hours === '' ? 0 : row.hours);
      const m = Number(row.minutes === '' ? 0 : row.minutes);
      const s = Number(row.seconds === '' ? 0 : row.seconds);
      if (h < 0 || m < 0 || s < 0 || !Number.isFinite(h) || !Number.isFinite(m) || !Number.isFinite(s)) {
        hasNegativeInput = true;
        continue;
      }
      if (s > 0) anySeconds = true;
      const entrySec = Math.round(h * 3600 + m * 60 + s);
      grossSec += row.op === 'add' ? entrySec : -entrySec;
    }

    const brkMin = Math.max(0, Number(breakMinutes === '' ? 0 : breakMinutes) || 0);
    const breakSec = Math.round(brkMin * 60);
    const breakExceeds = breakSec > Math.max(0, grossSec) && breakSec > 0;
    const netSec = Math.max(0, grossSec - breakSec);
    const netHours = netSec / 3600;

    const rate = Number(hourlyRate);
    const hasRate = hourlyRate.trim() !== '' && Number.isFinite(rate) && rate >= 0;

    let regularHours = netHours;
    let overtimeHours = 0;
    let regularPay = 0;
    let overtimePay = 0;
    let totalPay = 0;

    if (hasRate) {
      const threshold = Math.max(0, Number(overtimeThreshold) || 40);
      if (useOvertime && netHours > threshold) {
        regularHours = threshold;
        overtimeHours = netHours - threshold;
      }
      regularPay = regularHours * rate;
      overtimePay = overtimeHours * rate * 1.5;
      totalPay = regularPay + overtimePay;
    }

    return {
      grossSec,
      breakSec,
      breakExceeds,
      netSec,
      netHours,
      hasRate,
      rate,
      regularHours,
      overtimeHours,
      regularPay,
      overtimePay,
      totalPay,
      hasNegativeInput,
      anySeconds,
    };
  }, [rows, breakMinutes, hourlyRate, useOvertime, overtimeThreshold]);

  const updateRow = (id: string, patch: Partial<TimeEntryRow>) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const addRow = () => {
    setRows((prev) => [...prev, makeRow(`Entry ${prev.length + 1}`, 'add', '1', '0', '0')]);
  };

  const removeRow = (id: string) => {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const loadPreset = (preset: 'pair' | 'week' | 'shift') => {
    if (preset === 'pair') {
      setRows([
        makeRow('Entry 1', 'add', '1', '45', '0'),
        makeRow('Entry 2', 'add', '2', '30', '0'),
      ]);
      setBreakMinutes('0');
      setUseOvertime(false);
    } else if (preset === 'shift') {
      setRows([
        makeRow('Morning block', 'add', '4', '15', '0'),
        makeRow('Afternoon block', 'add', '4', '30', '0'),
      ]);
      setBreakMinutes('30');
      if (!hourlyRate) setHourlyRate('25');
      setUseOvertime(false);
    } else {
      setRows([
        makeRow('Monday', 'add', '8', '30', '0'),
        makeRow('Tuesday', 'add', '9', '0', '0'),
        makeRow('Wednesday', 'add', '8', '45', '0'),
        makeRow('Thursday', 'add', '8', '30', '0'),
        makeRow('Friday', 'add', '8', '15', '0'),
      ]);
      setBreakMinutes('0');
      if (!hourlyRate) setHourlyRate('30');
      setUseOvertime(true);
      setOvertimeThreshold('40');
    }
  };

  const netHMS = formatHMS(summary.netSec, summary.anySeconds);
  const netHuman = formatHumanDuration(summary.netSec, false, summary.anySeconds);
  const copyText = summary.hasRate
    ? `${netHuman} (${netHMS}) = ${formatDecimal(summary.netHours, 4)} hrs · Est. pay ${formatCurrency(summary.totalPay, currency)}`
    : `${netHuman} (${netHMS}) = ${formatDecimal(summary.netHours, 4)} decimal hours`;

  const handleSave = () => {
    onSaveHistory({
      mode: 'timesheet',
      summary: `${rows.length} ${rows.length === 1 ? 'entry' : 'entries'}${summary.breakSec > 0 ? ` − ${breakMinutes}m break` : ''}`,
      result: netHMS,
      detail: summary.hasRate
        ? `${formatDecimal(summary.netHours, 2)} hrs · ${formatCurrency(summary.totalPay, currency)}`
        : `${formatDecimal(summary.netHours, 4)} decimal hours`,
      payload: { rows, breakMinutes, hourlyRate, currency, useOvertime, overtimeThreshold },
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1600);
  };

  return (
    <div className="space-y-5">
      {/* Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-500 mr-1">Presets:</span>
        <button
          type="button"
          onClick={() => loadPreset('pair')}
          className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[34px]"
        >
          1:45 + 2:30 = 4:15
        </button>
        <button
          type="button"
          onClick={() => loadPreset('shift')}
          className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[34px]"
        >
          Day shift (−30m break)
        </button>
        <button
          type="button"
          onClick={() => loadPreset('week')}
          className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[34px]"
        >
          43h week (with 1.5× OT)
        </button>
      </div>

      {/* Entry rows */}
      <div className="space-y-2.5">
        <div className="hidden sm:grid sm:grid-cols-12 gap-2 px-1 text-xs font-medium text-slate-500">
          <div className="col-span-4">Label</div>
          <div className="col-span-2">Op</div>
          <div className="col-span-2 text-right pr-2">Hours</div>
          <div className="col-span-2 text-right pr-2">Min</div>
          <div className="col-span-1 text-right pr-1">Sec</div>
          <div className="col-span-1" />
        </div>

        {rows.map((row, idx) => (
          <div
            key={row.id}
            className="grid grid-cols-12 gap-2 items-center bg-slate-50/70 sm:bg-transparent p-2.5 sm:p-0 rounded-lg border border-slate-200 sm:border-0"
          >
            <input
              type="text"
              aria-label={`Label for row ${idx + 1}`}
              placeholder={`Entry ${idx + 1}`}
              value={row.label}
              onChange={(e) => updateRow(row.id, { label: e.target.value })}
              className="col-span-8 sm:col-span-4 h-10 px-3 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
            />
            <select
              aria-label={`Operation for row ${idx + 1}`}
              value={row.op}
              onChange={(e) => updateRow(row.id, { op: e.target.value as 'add' | 'sub' })}
              className="col-span-4 sm:col-span-2 h-10 px-2 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
            >
              <option value="add">+ Add</option>
              <option value="sub">− Sub</option>
            </select>

            <div className="col-span-4 sm:col-span-2">
              <label className="block sm:hidden text-[11px] text-slate-500 mb-0.5">Hrs</label>
              <input
                type="number"
                min="0"
                inputMode="numeric"
                aria-label={`Hours for row ${idx + 1}`}
                value={row.hours}
                onChange={(e) => updateRow(row.id, { hours: e.target.value })}
                className="w-full h-10 px-2.5 text-sm text-right font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
              />
            </div>

            <div className="col-span-4 sm:col-span-2">
              <label className="block sm:hidden text-[11px] text-slate-500 mb-0.5">Min</label>
              <input
                type="number"
                min="0"
                inputMode="numeric"
                aria-label={`Minutes for row ${idx + 1}`}
                value={row.minutes}
                onChange={(e) => updateRow(row.id, { minutes: e.target.value })}
                className="w-full h-10 px-2.5 text-sm text-right font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
              />
            </div>

            <div className="col-span-3 sm:col-span-1">
              <label className="block sm:hidden text-[11px] text-slate-500 mb-0.5">Sec</label>
              <input
                type="number"
                min="0"
                inputMode="numeric"
                aria-label={`Seconds for row ${idx + 1}`}
                value={row.seconds}
                onChange={(e) => updateRow(row.id, { seconds: e.target.value })}
                className="w-full h-10 px-2 text-sm text-right font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
              />
            </div>

            <div className="col-span-1 flex justify-end items-end pb-0.5 sm:pb-0">
              <button
                type="button"
                onClick={() => removeRow(row.id)}
                disabled={rows.length === 1}
                aria-label={`Remove row ${idx + 1}`}
                className="p-2 text-slate-400 hover:text-red-600 disabled:opacity-30 disabled:cursor-not-allowed rounded-md transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}

        <div className="flex items-center gap-3 pt-1">
          <button
            type="button"
            onClick={addRow}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[36px]"
          >
            <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Add Entry</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setRows([makeRow('Entry 1', 'add', '0', '0', '0')]);
              setBreakMinutes('0');
            }}
            className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[36px]"
          >
            Clear Entries
          </button>
        </div>
      </div>

      {/* Break & Pay controls */}
      <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="ts-break" className="block text-xs font-medium text-slate-600 mb-1">
            Unpaid Break Deduction (minutes)
          </label>
          <input
            id="ts-break"
            type="number"
            min="0"
            inputMode="numeric"
            value={breakMinutes}
            onChange={(e) => setBreakMinutes(e.target.value)}
            className="w-full h-10 px-3 text-sm font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="ts-rate" className="block text-xs font-medium text-slate-600 mb-1">
            Hourly Rate (optional)
          </label>
          <div className="flex gap-1.5">
            <select
              aria-label="Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="h-10 px-2 text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:outline-none"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.symbol}>
                  {c.code}
                </option>
              ))}
            </select>
            <input
              id="ts-rate"
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              placeholder="e.g. 25.00"
              value={hourlyRate}
              onChange={(e) => setHourlyRate(e.target.value)}
              className="w-full h-10 px-3 text-sm font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col justify-end">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 mb-1.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={useOvertime}
              onChange={(e) => setUseOvertime(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
            />
            <span>1.5× overtime after (hrs)</span>
          </label>
          <input
            type="number"
            min="0"
            disabled={!useOvertime}
            aria-label="Overtime threshold hours"
            value={overtimeThreshold}
            onChange={(e) => setOvertimeThreshold(e.target.value)}
            className="w-full h-10 px-3 text-sm font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg disabled:bg-slate-100 disabled:text-slate-400 focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
          />
        </div>
      </div>

      {summary.hasNegativeInput && (
        <div role="alert" className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>Negative numbers inside entries are ignored. Choose "− Sub" in the Op column to subtract time.</span>
        </div>
      )}

      {summary.breakExceeds && (
        <div role="status" className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>Break deduction exceeds total entered time. Net billable total is clamped to 0:00.</span>
        </div>
      )}

      {/* Results */}
      <div aria-live="polite" className="bg-slate-50 border border-slate-200 rounded-lg p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Net Timesheet Total
              {summary.breakSec > 0 ? ` · After ${breakMinutes} min break` : ''}
            </p>
            <p className="text-3xl sm:text-4xl font-semibold font-mono tabular-nums text-slate-900 mt-1 tracking-tight">
              {netHMS}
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
            <p className="text-xs text-slate-500">Readable</p>
            <p className="text-base font-semibold font-mono tabular-nums text-slate-900 mt-0.5">
              {netHuman}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Decimal Hours</p>
            <p className="text-base font-semibold font-mono tabular-nums text-blue-700 mt-0.5">
              {formatDecimal(summary.netHours, 4)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Gross Time</p>
            <p className="text-base font-semibold font-mono tabular-nums text-slate-900 mt-0.5">
              {formatHMS(summary.grossSec, summary.anySeconds)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Estimated Pay</p>
            <p className="text-base font-semibold font-mono tabular-nums text-slate-900 mt-0.5">
              {summary.hasRate ? formatCurrency(summary.totalPay, currency) : '—'}
            </p>
          </div>
        </div>

        {summary.hasRate && useOvertime && summary.overtimeHours > 0 && (
          <p className="text-xs text-slate-600 mt-3 font-mono tabular-nums">
            Regular: {formatDecimal(summary.regularHours, 2)} hrs ({formatCurrency(summary.regularPay, currency)})
            {' · '}
            Overtime (1.5×): {formatDecimal(summary.overtimeHours, 2)} hrs ({formatCurrency(summary.overtimePay, currency)})
          </p>
        )}
      </div>
    </div>
  );
}
