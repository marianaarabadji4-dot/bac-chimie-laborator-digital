import React from 'react';

interface ProgressBarProps {
  value: number;
  label?: string;
  showPercentage?: boolean;
  accent?: 'mint' | 'teal' | 'violet';
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  label,
  showPercentage = true,
  accent = 'mint',
}) => {
  const clamped = Math.min(100, Math.max(0, Math.round(value)));

  const barColor =
    accent === 'violet'
      ? 'bg-[#7357C8]'
      : accent === 'teal'
      ? 'bg-[#087E88]'
      : 'bg-[#087E88] dark:bg-[#4CE5CE]';

  return (
    <div className="w-full">
      {(label || showPercentage) && (
        <div className="flex items-center justify-between gap-4 mb-1.5 text-xs">
          {label && (
            <span className="font-medium text-slate-700 dark:text-slate-300 truncate">
              {label}
            </span>
          )}
          {showPercentage && (
            <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100 shrink-0">
              {clamped}%
            </span>
          )}
        </div>
      )}
      <div
        className="w-full h-2 rounded-full bg-slate-200 dark:bg-[#12365A] overflow-hidden"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full rounded-full transition-transform duration-300 origin-left ${barColor}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
};
