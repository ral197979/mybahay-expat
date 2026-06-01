import { cn } from '@/lib/utils';

interface ScoreBarProps {
  label: string;
  value: number;
  showValue?: boolean;
}

function scoreColor(v: number) {
  if (v >= 80) return 'bg-emerald-500';
  if (v >= 60) return 'bg-yellow-500';
  return 'bg-red-400';
}

export function ScoreBar({ label, value, showValue = true }: ScoreBarProps) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm text-gray-600">{label}</span>
        {showValue && <span className="text-sm font-semibold text-gray-800">{value}/100</span>}
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className={cn('h-full rounded-full transition-all', scoreColor(value))} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
