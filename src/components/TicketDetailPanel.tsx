import { FormEvent, useState } from 'react';
import { STAFF_ROSTER, TICKET_PRIORITIES, TICKET_STATUSES, formatShortTime } from '../data/store';
import {
  MaintenanceTicket,
  TicketPriority,
  TicketStatus,
  UserRole,
} from '../types/campusfix';
import { PriorityLabel, StatusLabel } from './StatusText';

interface TicketDetailPanelProps {
  ticket: MaintenanceTicket | null;
  role: UserRole;
  actorName: string;
  onAssignStaff: (ticketId: string, staffId: string | null) => void;
  onUpdateStatus: (ticketId: string, status: TicketStatus, note?: string) => void;
  onUpdatePriority: (ticketId: string, priority: TicketPriority) => void;
  onAddNote: (ticketId: string, note: string) => void;
}

export function TicketDetailPanel({
  ticket,
  role,
  actorName,
  onAssignStaff,
  onUpdateStatus,
  onUpdatePriority,
  onAddNote,
}: TicketDetailPanelProps) {
  const [noteInput, setNoteInput] = useState('');

  if (!ticket) {
    return (
      <aside className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col items-center justify-center text-center min-h-[320px]">
        <span
          className="material-symbols-outlined text-[32px] text-light-outline mb-2"
          aria-hidden="true"
        >
          assignment
        </span>
        <p className="font-title text-[16px] font-semibold text-light-on-surface">
          Select a work order
        </p>
        <p className="font-body text-[14px] text-light-on-surface-variant mt-1 max-w-xs">
          Choose any maintenance ticket from the list to view full details, assign staff, or update progress.
        </p>
      </aside>
    );
  }

  const isAssignedToCurrentStaff =
    role === 'staff' && ticket.assignedTo === actorName;

  function handleNoteSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = noteInput.trim();
    if (!trimmed || !ticket) return;
    onAddNote(ticket.id, trimmed);
    setNoteInput('');
  }

  return (
    <aside
      aria-label={`Details for ticket ${ticket.id}`}
      className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col gap-5"
    >
      <div className="flex flex-col gap-2 pb-4 border-b border-light-outline-variant">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[13px] font-semibold text-light-primary tabular-nums">
            {ticket.id}
          </span>
          <StatusLabel status={ticket.status} />
        </div>
        <h2 className="font-headline text-[20px] leading-[28px] text-light-on-surface">
          {ticket.title}
        </h2>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-light-on-surface-variant">
          <span>{ticket.location}</span>
          <span aria-hidden="true">·</span>
          <span>{ticket.category}</span>
          <span aria-hidden="true">·</span>
          <PriorityLabel priority={ticket.priority} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="font-label text-[12px] font-semibold text-light-on-surface-variant">
          Issue Description
        </h3>
        <p className="font-body text-[14px] leading-[22px] text-light-on-surface">
          {ticket.description}
        </p>
        <div className="grid grid-cols-2 gap-3 pt-2 text-[13px]">
          <div>
            <span className="block text-[12px] text-light-on-surface-variant">Reported By</span>
            <span className="font-semibold text-light-on-surface">
              {ticket.reportedBy} <span className="font-mono text-[12px] text-light-outline">({ticket.reporterId})</span>
            </span>
          </div>
          <div>
            <span className="block text-[12px] text-light-on-surface-variant">Assigned Technician</span>
            <span className="font-semibold text-light-on-surface">
              {ticket.assignedTo ? (
                <>
                  {ticket.assignedTo}{' '}
                  <span className="font-mono text-[12px] text-light-outline">
                    ({ticket.assignedStaffId})
                  </span>
                </>
              ) : (
                <span className="text-light-secondary">Unassigned</span>
              )}
            </span>
          </div>
        </div>
      </div>

      {role === 'admin' && (
        <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-3">
          <h3 className="font-label text-[12px] font-semibold text-light-on-surface">
            Administrator Controls
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <label className="flex flex-col gap-1">
              <span className="text-[12px] text-light-on-surface-variant">Assign Staff</span>
              <select
                value={ticket.assignedStaffId ?? ''}
                onChange={(e) => onAssignStaff(ticket.id, e.target.value || null)}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-2 text-[13px] font-medium text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                <option value="">Unassigned</option>
                {STAFF_ROSTER.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name} ({member.specialty})
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[12px] text-light-on-surface-variant">Status</span>
              <select
                value={ticket.status}
                onChange={(e) => onUpdateStatus(ticket.id, e.target.value as TicketStatus)}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-2 text-[13px] font-medium text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                {TICKET_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-[12px] text-light-on-surface-variant">Priority</span>
              <select
                value={ticket.priority}
                onChange={(e) => onUpdatePriority(ticket.id, e.target.value as TicketPriority)}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-2 text-[13px] font-medium text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                {TICKET_PRIORITIES.map((pr) => (
                  <option key={pr} value={pr}>
                    {pr}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      )}

      {role === 'staff' && (
        <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-2.5">
          <h3 className="font-label text-[12px] font-semibold text-light-on-surface">
            Technician Actions
          </h3>
          {!isAssignedToCurrentStaff && ticket.status !== 'Resolved' ? (
            <button
              type="button"
              onClick={() => onAssignStaff(ticket.id, 'STF-208')}
              className="w-full py-2 px-4 rounded border border-light-primary bg-light-primary-container/50 text-light-primary font-label text-[13px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
            >
              Claim & Assign to {actorName}
            </button>
          ) : (
            <div className="flex flex-wrap gap-2">
              {ticket.status !== 'In Progress' && ticket.status !== 'Resolved' && (
                <button
                  type="button"
                  onClick={() =>
                    onUpdateStatus(
                      ticket.id,
                      'In Progress',
                      `${actorName} began on-site repair inspection.`
                    )
                  }
                  className="flex-1 py-2 px-4 rounded bg-light-primary text-light-on-primary font-label text-[13px] font-semibold hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                >
                  Start Work
                </button>
              )}
              {ticket.status !== 'Resolved' && (
                <button
                  type="button"
                  onClick={() =>
                    onUpdateStatus(
                      ticket.id,
                      'Resolved',
                      `${actorName} completed repair and verified equipment operation.`
                    )
                  }
                  className="flex-1 py-2 px-4 rounded bg-light-success text-light-on-success font-label text-[13px] font-semibold hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                >
                  Mark Resolved
                </button>
              )}
              {ticket.status === 'Resolved' && (
                <p className="text-[13px] text-light-success font-medium">
                  This work order is resolved. Add a follow-up note below if needed.
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {role === 'student' && ticket.status === 'Resolved' && (
        <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-3">
          <span className="text-[13px] text-light-on-surface-variant">
            Issue still persisting?
          </span>
          <button
            type="button"
            onClick={() =>
              onUpdateStatus(
                ticket.id,
                'Pending',
                `${actorName} reopened this ticket for follow-up inspection.`
              )
            }
            className="py-1.5 px-3 rounded border border-light-outline-variant bg-light-surface text-light-primary font-label text-[12px] font-semibold hover:bg-light-surface-container-low transition-colors cursor-pointer whitespace-nowrap"
          >
            Reopen Ticket
          </button>
        </div>
      )}

      <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-3">
        <h3 className="font-label text-[12px] font-semibold text-light-on-surface">
          Activity Timeline
        </h3>
        <ol className="flex flex-col gap-2.5">
          {ticket.events.map((ev) => (
            <li
              key={ev.id}
              className="rounded border border-light-outline-variant bg-light-surface p-3 flex flex-col gap-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-[12px] font-semibold text-light-on-surface">
                  {ev.actor} · {ev.action}
                </span>
                <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums shrink-0">
                  {formatShortTime(ev.timestamp)}
                </span>
              </div>
              {ev.note && (
                <p className="font-body text-[13px] text-light-on-surface-variant">
                  {ev.note}
                </p>
              )}
            </li>
          ))}
        </ol>

        <form onSubmit={handleNoteSubmit} className="flex gap-2 pt-1">
          <input
            type="text"
            value={noteInput}
            onChange={(e) => setNoteInput(e.target.value)}
            placeholder={
              role === 'staff'
                ? 'Add field work or parts note...'
                : role === 'admin'
                ? 'Add internal admin note...'
                : 'Add a follow-up comment...'
            }
            className="flex-1 min-w-0 rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-[13px] text-light-on-surface focus:border-light-primary focus:outline-none"
          />
          <button
            type="submit"
            disabled={!noteInput.trim()}
            className="px-3.5 py-2 rounded bg-light-primary text-light-on-primary font-label text-[12px] font-semibold disabled:opacity-40 hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
          >
            Post Note
          </button>
        </form>
      </div>
    </aside>
  );
}
