import { useEffect, useState } from 'react';
import { BookmarkPlus } from 'lucide-react';
import { formatDecimal, formatHMS, HistoryItem, pad2 } from '../lib/timeMath';
import { CopyButton } from './CopyButton';

type TimeUnit = 'seconds' | 'minutes' | 'hours' | 'days' | 'weeks';

const UNIT_FACTORS: Record<TimeUnit, number> = {
  seconds: 1,
  minutes: 60,
  hours: 3600,
  days: 86400,
  weeks: 604800,
};

const UNIT_LABELS: Record<TimeUnit, string> = {
  seconds: 'Seconds',
  minutes: 'Minutes',
  hours: 'Hours',
  days: 'Days',
  weeks: 'Weeks',
};

interface ConverterCalcProps {
  onSaveHistory: (item: Omit<HistoryItem, 'id' | 'timestamp'>) => void;
  restorePayload?: Record<string, unknown> | null;
  onRestoreConsumed?: () => void;
  externalDecimalHours?: string | null;
  onExternalDecimalConsumed?: () => void;
}

export function ConverterCalc({
  onSaveHistory,
  restorePayload,
  onRestoreConsumed,
  externalDecimalHours,
  onExternalDecimalConsumed,
}: ConverterCalcProps) {
  const [unitValue, setUnitValue] = useState('8.5');
  const [unitType, setUnitType] = useState<TimeUnit>('hours');

  const [decHours, setDecHours] = useState('8.5');
  const [hmsH, setHmsH] = useState('8');
  const [hmsM, setHmsM] = useState('30');
  const [hmsS, setHmsS] = useState('0');
  const [savedNotice, setSavedNotice] = useState(false);

  const syncFromDecimal = (val: string) => {
    setDecHours(val);
    const num = Number(val);
    if (!Number.isFinite(num) || num < 0) return;
    const totalSec = Math.round(num * 3600);
    setHmsH(String(Math.floor(totalSec / 3600)));
    setHmsM(String(Math.floor((totalSec % 3600) / 60)));
    setHmsS(String(totalSec % 60));
  };

  const syncFromHMS = (hStr: string, mStr: string, sStr: string) => {
    setHmsH(hStr);
    setHmsM(mStr);
    setHmsS(sStr);
    const h = Math.max(0, Number(hStr === '' ? 0 : hStr) || 0);
    const m = Math.max(0, Number(mStr === '' ? 0 : mStr) || 0);
    const s = Math.max(0, Number(sStr === '' ? 0 : sStr) || 0);
    const totalSec = h * 3600 + m * 60 + s;
    setDecHours(formatDecimal(totalSec / 3600, 6));
  };

  useEffect(() => {
    if (externalDecimalHours !== null && externalDecimalHours !== undefined) {
      setUnitValue(externalDecimalHours);
      setUnitType('hours');
      syncFromDecimal(externalDecimalHours);
      if (onExternalDecimalConsumed) onExternalDecimalConsumed();
    }
  }, [externalDecimalHours, onExternalDecimalConsumed]);

  useEffect(() => {
    if (!restorePayload) return;
    if (typeof restorePayload.unitValue === 'string') setUnitValue(restorePayload.unitValue);
    if (typeof restorePayload.unitType === 'string') setUnitType(restorePayload.unitType as TimeUnit);
    if (typeof restorePayload.decHours === 'string') syncFromDecimal(restorePayload.decHours);
    if (onRestoreConsumed) onRestoreConsumed();
  }, [restorePayload, onRestoreConsumed]);

  const numericInput = Number(unitValue);
  const validInput = Number.isFinite(numericInput) && numericInput >= 0;
  const totalSecondsFromUnits = validInput ? numericInput * UNIT_FACTORS[unitType] : 0;

  const hNum = Math.max(0, Number(hmsH === '' ? 0 : hmsH) || 0);
  const mNum = Math.max(0, Number(hmsM === '' ? 0 : hmsM) || 0);
  const sNum = Math.max(0, Number(hmsS === '' ? 0 : hmsS) || 0);
  const hmsFormatted = `${hNum}:${pad2(mNum)}:${pad2(sNum)}`;

  const handlePreset = (val: string, unit: TimeUnit) => {
    setUnitValue(val);
    setUnitType(unit);
    const dec = (Number(val) * UNIT_FACTORS[unit]) / 3600;
    syncFromDecimal(formatDecimal(dec, 4));
  };

  const handleSave = () => {
    onSaveHistory({
      mode: 'converter',
      summary: `${unitValue} ${unitType}`,
      result: formatHMS(totalSecondsFromUnits, totalSecondsFromUnits % 60 !== 0),
      detail: `${formatDecimal(totalSecondsFromUnits / 3600, 4)} hrs · ${Math.round(totalSecondsFromUnits).toLocaleString('en-US')} sec`,
      payload: { unitValue, unitType, decHours },
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1600);
  };

  return (
    <div className="space-y-7">
      {/* Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-500 mr-1">Presets:</span>
        <button
          type="button"
          onClick={() => handlePreset('8.5', 'hours')}
          className="px-3 py-1.5 text-xs font-medium font-mono tabular-nums text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[34px]"
        >
          8.5 hours
        </button>
        <button
          type="button"
          onClick={() => handlePreset('45', 'minutes')}
          className="px-3 py-1.5 text-xs font-medium font-mono tabular-nums text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[34px]"
        >
          45 minutes
        </button>
        <button
          type="button"
          onClick={() => handlePreset('1', 'days')}
          className="px-3 py-1.5 text-xs font-medium font-mono tabular-nums text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[34px]"
        >
          1 day
        </button>
        <button
          type="button"
          onClick={() => handlePreset('1', 'weeks')}
          className="px-3 py-1.5 text-xs font-medium font-mono tabular-nums text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer min-h-[34px]"
        >
          1 week
        </button>
      </div>

      {/* General Time Unit Converter */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div className="sm:col-span-2">
            <label htmlFor="conv-value" className="block text-sm font-medium text-slate-800 mb-1.5">
              Value to Convert
            </label>
            <input
              id="conv-value"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={unitValue}
              onChange={(e) => setUnitValue(e.target.value)}
              className="w-full h-12 px-3.5 text-base font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="conv-unit" className="block text-sm font-medium text-slate-800 mb-1.5">
              Unit
            </label>
            <select
              id="conv-unit"
              value={unitType}
              onChange={(e) => setUnitType(e.target.value as TimeUnit)}
              className="w-full h-12 px-3 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
            >
              {(Object.keys(UNIT_LABELS) as TimeUnit[]).map((u) => (
                <option key={u} value={u}>
                  {UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div aria-live="polite" className="bg-slate-50 border border-slate-200 rounded-lg p-5">
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="text-xs font-medium text-slate-500">Equivalent Values</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer min-h-[34px]"
              >
                <BookmarkPlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{savedNotice ? 'Saved' : 'Save'}</span>
              </button>
              <CopyButton
                text={`${unitValue} ${unitType} = ${formatDecimal(totalSecondsFromUnits / 3600, 4)} hrs = ${formatDecimal(totalSecondsFromUnits / 60, 2)} min = ${formatDecimal(totalSecondsFromUnits, 2)} sec`}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {(Object.keys(UNIT_LABELS) as TimeUnit[]).map((u) => {
              const converted = totalSecondsFromUnits / UNIT_FACTORS[u];
              return (
                <div key={u}>
                  <p className="text-xs text-slate-500">{UNIT_LABELS[u]}</p>
                  <p
                    className={`text-base font-semibold font-mono tabular-nums mt-0.5 break-all ${
                      u === unitType ? 'text-blue-700' : 'text-slate-900'
                    }`}
                  >
                    {validInput ? formatDecimal(converted, u === 'weeks' ? 5 : 4) : '0'}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bidirectional Decimal Hours <-> H:M:S */}
      <div className="pt-6 border-t border-slate-200 space-y-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Decimal Hours ↔ H:M:S Converter
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Type into either side to convert instantly for payroll, billing, or logs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-end">
          <div>
            <label htmlFor="conv-decimal" className="block text-xs font-medium text-slate-600 mb-1">
              Decimal Hours
            </label>
            <input
              id="conv-decimal"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={decHours}
              onChange={(e) => syncFromDecimal(e.target.value)}
              className="w-full h-11 px-3.5 text-base font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <label htmlFor="conv-h" className="block text-xs font-medium text-slate-600 mb-1">
                Hours
              </label>
              <input
                id="conv-h"
                type="number"
                min="0"
                inputMode="numeric"
                value={hmsH}
                onChange={(e) => syncFromHMS(e.target.value, hmsM, hmsS)}
                className="w-full h-11 px-3 text-base font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="conv-m" className="block text-xs font-medium text-slate-600 mb-1">
                Minutes
              </label>
              <input
                id="conv-m"
                type="number"
                min="0"
                inputMode="numeric"
                value={hmsM}
                onChange={(e) => syncFromHMS(hmsH, e.target.value, hmsS)}
                className="w-full h-11 px-3 text-base font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="conv-s" className="block text-xs font-medium text-slate-600 mb-1">
                Seconds
              </label>
              <input
                id="conv-s"
                type="number"
                min="0"
                inputMode="numeric"
                value={hmsS}
                onChange={(e) => syncFromHMS(hmsH, hmsM, e.target.value)}
                className="w-full h-11 px-3 text-base font-mono tabular-nums text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-sm text-slate-700 font-mono tabular-nums">
            <span className="font-semibold text-blue-700">{decHours || '0'} hrs</span>
            {' = '}
            <span className="font-semibold text-slate-900">{hmsFormatted}</span>
          </p>
          <CopyButton text={`${decHours || '0'} decimal hours = ${hmsFormatted}`} label="Copy pair" />
        </div>
      </div>
    </div>
  );
}
