import { useCallback, useEffect, useState } from 'react';
import { ArrowLeftRight, Clock, History, ListPlus, PlusCircle, RotateCcw, Trash2 } from 'lucide-react';
import { CalculatorMode, HistoryItem } from '../lib/timeMath';
import { addHistoryItem, loadHistory, saveHistory } from '../lib/storage';
import { DurationCalc } from './DurationCalc';
import { AddSubtractCalc } from './AddSubtractCalc';
import { TimesheetCalc } from './TimesheetCalc';
import { ConverterCalc } from './ConverterCalc';

const TABS: { id: CalculatorMode; label: string; shortLabel: string; icon: typeof Clock }[] = [
  { id: 'duration', label: 'Duration', shortLabel: 'Duration', icon: Clock },
  { id: 'add-subtract', label: 'Add / Subtract', shortLabel: 'Add/Sub', icon: PlusCircle },
  { id: 'timesheet', label: 'Timesheet & Pay', shortLabel: 'Timesheet', icon: ListPlus },
  { id: 'converter', label: 'Unit Converter', shortLabel: 'Convert', icon: ArrowLeftRight },
];

const MODE_LABELS: Record<CalculatorMode, string> = {
  duration: 'Duration',
  'add-subtract': 'Add/Sub',
  timesheet: 'Timesheet',
  converter: 'Converter',
};

interface TimeCalculatorToolProps {
  activeMode: CalculatorMode;
  onModeChange: (mode: CalculatorMode) => void;
  externalDecimalHours?: string | null;
  onExternalDecimalConsumed?: () => void;
}

export function TimeCalculatorTool({
  activeMode,
  onModeChange,
  externalDecimalHours,
  onExternalDecimalConsumed,
}: TimeCalculatorToolProps) {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [restoreTarget, setRestoreTarget] = useState<{ mode: CalculatorMode; payload: Record<string, unknown> } | null>(null);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  const handleSaveHistory = useCallback((item: Omit<HistoryItem, 'id' | 'timestamp'>) => {
    setHistory((prev) => addHistoryItem(prev, item));
  }, []);

  const handleDeleteHistory = (id: string) => {
    setHistory((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      saveHistory(updated);
      return updated;
    });
  };

  const handleClearHistory = () => {
    setHistory([]);
    saveHistory([]);
  };

  const handleRestore = (item: HistoryItem) => {
    onModeChange(item.mode);
    setRestoreTarget({ mode: item.mode, payload: item.payload });
  };

  const consumeRestore = useCallback(() => {
    setRestoreTarget(null);
  }, []);

  return (
    <div id="calculator" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Main calculator panel */}
      <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
        {/* Mode tabs */}
        <div
          role="tablist"
          aria-label="Calculator modes"
          className="grid grid-cols-2 sm:grid-cols-4 border-b border-slate-200 bg-slate-50/70"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeMode === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${tab.id}`}
                type="button"
                onClick={() => onModeChange(tab.id)}
                className={`flex items-center justify-center gap-2 px-3 py-3.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 -mb-px min-h-[48px] ${
                  isActive
                    ? 'bg-white text-blue-700 border-blue-700'
                    : 'text-slate-600 border-transparent hover:text-slate-900 hover:bg-white/60'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active mode panel */}
        <div
          role="tabpanel"
          id={`panel-${activeMode}`}
          aria-labelledby={`tab-${activeMode}`}
          className="p-5 sm:p-6"
        >
          {activeMode === 'duration' && (
            <DurationCalc
              onSaveHistory={handleSaveHistory}
              restorePayload={restoreTarget?.mode === 'duration' ? restoreTarget.payload : null}
              onRestoreConsumed={consumeRestore}
            />
          )}
          {activeMode === 'add-subtract' && (
            <AddSubtractCalc
              onSaveHistory={handleSaveHistory}
              restorePayload={restoreTarget?.mode === 'add-subtract' ? restoreTarget.payload : null}
              onRestoreConsumed={consumeRestore}
            />
          )}
          {activeMode === 'timesheet' && (
            <TimesheetCalc
              onSaveHistory={handleSaveHistory}
              restorePayload={restoreTarget?.mode === 'timesheet' ? restoreTarget.payload : null}
              onRestoreConsumed={consumeRestore}
            />
          )}
          {activeMode === 'converter' && (
            <ConverterCalc
              onSaveHistory={handleSaveHistory}
              restorePayload={restoreTarget?.mode === 'converter' ? restoreTarget.payload : null}
              onRestoreConsumed={consumeRestore}
              externalDecimalHours={externalDecimalHours}
              onExternalDecimalConsumed={onExternalDecimalConsumed}
            />
          )}
        </div>
      </div>

      {/* History sidebar (localStorage) */}
      <aside
        aria-label="Recent calculation history"
        className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5"
      >
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-slate-900">Saved History</h2>
          </div>
          {history.length > 0 && (
            <button
              type="button"
              onClick={handleClearHistory}
              className="text-xs font-medium text-slate-500 hover:text-red-600 transition-colors cursor-pointer whitespace-nowrap"
            >
              Clear all
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="py-8 text-center">
            <p className="text-sm font-medium text-slate-700">No saved calculations yet</p>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed max-w-[260px] mx-auto">
              Click "Save" on any result to keep a private copy in your browser for quick reuse.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100 max-h-[380px] overflow-y-auto mt-1">
            {history.map((item) => (
              <li key={item.id} className="py-3 flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-500 truncate">
                    {MODE_LABELS[item.mode]} · {item.summary}
                  </p>
                  <p className="text-sm font-semibold font-mono tabular-nums text-slate-900 mt-0.5">
                    {item.result}
                  </p>
                  <p className="text-xs font-mono tabular-nums text-slate-600">
                    {item.detail}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0 pt-0.5">
                  <button
                    type="button"
                    onClick={() => handleRestore(item)}
                    title="Restore calculation"
                    aria-label={`Restore ${item.summary}`}
                    className="p-1.5 text-slate-400 hover:text-blue-700 hover:bg-blue-50 rounded transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteHistory(item.id)}
                    title="Delete entry"
                    aria-label={`Delete ${item.summary}`}
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <p className="text-[11px] text-slate-500 mt-4 pt-3 border-t border-slate-100">
          Stored only in your browser via localStorage. Up to 20 recent calculations.
        </p>
      </aside>
    </div>
  );
}
