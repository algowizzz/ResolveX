import { AlertTriangle, ArrowDownCircle, MinusCircle, type LucideIcon } from 'lucide-react';
import { Priority } from '../../types';

type PriorityMeta = {
  color: string;
  icon: LucideIcon;
};

const priorityMeta: Record<Priority, PriorityMeta> = {
  HIGH: { color: '#e74c3c', icon: AlertTriangle },
  MEDIUM: { color: '#f39c12', icon: MinusCircle },
  LOW: { color: '#2ecc71', icon: ArrowDownCircle }
};

const toPriority = (value: string): Priority => {
  const normalized = value.toUpperCase();
  if (normalized === 'HIGH' || normalized === 'MEDIUM' || normalized === 'LOW') {
    return normalized;
  }

  return 'MEDIUM';
};

export const PriorityBadge = ({ priority }: { priority: Priority | string }) => {
  const safePriority = toPriority(priority);
  const { icon: Icon, color } = priorityMeta[safePriority];

  return (
    <span className="flex items-center gap-1.5">
      <Icon className="w-3.5 h-3.5" style={{ color }} />
      <span style={{ color }}>{safePriority}</span>
    </span>
  );
};
