import { TicketPriority, TicketStatus } from '../types/campusfix';

const STATUS_STYLE: Record<TicketStatus, { color: string; icon: string }> = {
  Pending: { color: 'text-light-secondary', icon: 'schedule' },
  Assigned: { color: 'text-light-primary', icon: 'assignment_ind' },
  'In Progress': { color: 'text-light-secondary', icon: 'build' },
  Resolved: { color: 'text-light-success', icon: 'check_circle' },
};

const PRIORITY_STYLE: Record<TicketPriority, string> = {
  High: 'text-light-error',
  Medium: 'text-light-secondary',
  Low: 'text-light-on-surface-variant',
};

export function StatusLabel({ status }: { status: TicketStatus }) {
  const cfg = STATUS_STYLE[status];
  return (
    <span className={`inline-flex items-center gap-1 font-label text-[12px] font-semibold whitespace-nowrap ${cfg.color}`}>
      <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
        {cfg.icon}
      </span>
      <span>{status}</span>
    </span>
  );
}

export function PriorityLabel({ priority }: { priority: TicketPriority }) {
  return (
    <span className={`font-label text-[12px] font-semibold whitespace-nowrap ${PRIORITY_STYLE[priority]}`}>
      {priority} Priority
    </span>
  );
}
