import { CheckCircle, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TrustBadgeProps {
  verified?: boolean;
  label?: string;
  size?: 'sm' | 'md';
}

export function TrustBadge({ verified = false, label, size = 'sm' }: TrustBadgeProps) {
  if (!verified) return null;
  return (
    <span className={cn(
      'inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full font-medium',
      size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-3 py-1'
    )}>
      <CheckCircle size={size === 'sm' ? 10 : 14} />
      {label ?? 'Verified'}
    </span>
  );
}

export function ScoreBadge({ score }: { score: number }) {
  const color = score >= 80 ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
    : score >= 60 ? 'bg-yellow-50 text-yellow-700 border-yellow-200'
    : 'bg-red-50 text-red-700 border-red-200';
  return (
    <span className={cn('inline-flex items-center gap-1 border rounded-full text-xs font-semibold px-2 py-0.5', color)}>
      <Shield size={10} />
      {score} Expat Score
    </span>
  );
}
