interface AdSlotProps {
  variant?: 'leaderboard' | 'rectangle' | 'inline';
  className?: string;
}

export function AdSlot({ variant = 'leaderboard', className = '' }: AdSlotProps) {
  const heightClass =
    variant === 'rectangle'
      ? 'min-h-[250px]'
      : variant === 'inline'
        ? 'min-h-[110px]'
        : 'min-h-[96px]';

  return (
    <aside
      aria-label="Advertisement placeholder"
      className={`w-full border border-dashed border-slate-300 bg-slate-50/80 rounded-lg flex flex-col items-center justify-center px-4 py-6 text-center ${heightClass} ${className}`}
    >
      <span className="text-xs font-medium text-slate-500 tracking-wide">Advertisement</span>
    </aside>
  );
}
