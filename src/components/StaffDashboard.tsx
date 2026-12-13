import { useMemo, useState } from 'react';
import { formatShortTime } from '../data/store';
import {
  MaintenanceTicket,
  Persona,
  TicketPriority,
  TicketStatus,
} from '../types/campusfix';
import { PriorityLabel, StatusLabel } from './StatusText';
import { TicketDetailPanel } from './TicketDetailPanel';

interface StaffDashboardProps {
  persona: Persona;
  tickets: MaintenanceTicket[];
  onAssignStaff: (ticketId: string, staffId: string | null) => void;
  onUpdateStatus: (ticketId: string, status: TicketStatus, note?: string) => void;
  onUpdatePriority: (ticketId: string, priority: TicketPriority) => void;
  onAddNote: (ticketId: string, note: string) => void;
}

export function StaffDashboard({
  persona,
  tickets,
  onAssignStaff,
  onUpdateStatus,
  onUpdatePriority,
  onAddNote,
}: StaffDashboardProps) {
  const [scope, setScope] = useState<'mine' | 'all'>('mine');
  const [statusFilter, setStatusFilter] = useState<'All' | TicketStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const myTickets = useMemo(
    () => tickets.filter((t) => t.assignedStaffId === persona.id),
    [tickets, persona.id]
  );

  const [selectedId, setSelectedId] = useState<string>(
    myTickets[0]?.id ?? tickets[0]?.id ?? ''
  );

  const visibleTickets = useMemo(() => {
    const base = scope === 'mine' ? myTickets : tickets;
    const q = searchQuery.trim().toLowerCase();
    return base.filter((t) => {
      if (statusFilter !== 'All' && t.status !== statusFilter) return false;
      if (!q) return true;
      return (
        t.id.toLowerCase().includes(q) ||
        t.title.toLowerCase().includes(q) ||
        t.location.toLowerCase().includes(q)
      );
    });
  }, [scope, myTickets, tickets, statusFilter, searchQuery]);

  const selectedTicket = useMemo(() => {
    return (
      tickets.find((t) => t.id === selectedId) ??
      visibleTickets[0] ??
      null
    );
  }, [tickets, visibleTickets, selectedId]);

  const assignedCount = myTickets.filter((t) => t.status === 'Assigned').length;
  const inProgressCount = myTickets.filter((t) => t.status === 'In Progress').length;
  const resolvedCount = myTickets.filter((t) => t.status === 'Resolved').length;

  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-6 flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-[24px] leading-[32px] text-light-on-surface">
          Maintenance Work Queue
        </h1>
        <p className="font-body text-[14px] text-light-on-surface-variant">
          {persona.name} • {persona.id} · {persona.department}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => {
            setScope('mine');
            setStatusFilter((prev) => (prev === 'Assigned' ? 'All' : 'Assigned'));
          }}
          className={`text-left p-4 rounded-md border bg-light-surface-container-lowest transition-colors cursor-pointer ${
            scope === 'mine' && statusFilter === 'Assigned'
              ? 'border-light-primary bg-light-primary-container/30'
              : 'border-light-outline-variant hover:border-light-primary/60'
          }`}
        >
          <span className="font-label text-[12px] font-semibold text-light-primary block">
            Assigned to Me
          </span>
          <p className="font-headline text-[28px] leading-[36px] text-light-on-surface tabular-nums mt-0.5">
            {assignedCount}
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setScope('mine');
            setStatusFilter((prev) => (prev === 'In Progress' ? 'All' : 'In Progress'));
          }}
          className={`text-left p-4 rounded-md border bg-light-surface-container-lowest transition-colors cursor-pointer ${
            scope === 'mine' && statusFilter === 'In Progress'
              ? 'border-light-primary bg-light-primary-container/30'
              : 'border-light-outline-variant hover:border-light-primary/60'
          }`}
        >
          <span className="font-label text-[12px] font-semibold text-light-secondary block">
            In Progress
          </span>
          <p className="font-headline text-[28px] leading-[36px] text-light-on-surface tabular-nums mt-0.5">
            {inProgressCount}
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setScope('mine');
            setStatusFilter((prev) => (prev === 'Resolved' ? 'All' : 'Resolved'));
          }}
          className={`text-left p-4 rounded-md border bg-light-surface-container-lowest transition-colors cursor-pointer ${
            scope === 'mine' && statusFilter === 'Resolved'
              ? 'border-light-primary bg-light-primary-container/30'
              : 'border-light-outline-variant hover:border-light-primary/60'
          }`}
        >
          <span className="font-label text-[12px] font-semibold text-light-success block">
            Resolved by Me
          </span>
          <p className="font-headline text-[28px] leading-[36px] text-light-on-surface tabular-nums mt-0.5">
            {resolvedCount}
          </p>
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant pb-3">
        <div className="inline-flex items-center gap-1 p-1 rounded bg-light-surface-container-low border border-light-outline-variant">
          <button
            type="button"
            onClick={() => setScope('mine')}
            className={`px-3.5 py-1.5 rounded-sm font-label text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              scope === 'mine'
                ? 'bg-light-surface-container-lowest text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            My Assigned ({myTickets.length})
          </button>
          <button
            type="button"
            onClick={() => setScope('all')}
            className={`px-3.5 py-1.5 rounded-sm font-label text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              scope === 'all'
                ? 'bg-light-surface-container-lowest text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            All Campus Tickets ({tickets.length})
          </button>
        </div>

        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search ticket ID or room..."
          className="w-full sm:w-64 rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-1.5 text-[13px] text-light-on-surface focus:border-light-primary focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 flex flex-col gap-2.5">
          {visibleTickets.length === 0 ? (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8 text-center">
              <p className="font-title text-[16px] font-semibold text-light-on-surface">
                No tickets in this view
              </p>
              <p className="font-body text-[14px] text-light-on-surface-variant mt-1">
                Switch to All Campus Tickets or reset your status filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatusFilter('All');
                  setSearchQuery('');
                }}
                className="mt-3 px-3.5 py-1.5 rounded border border-light-outline-variant text-light-primary font-label text-[13px] font-semibold hover:bg-light-surface-container-low cursor-pointer"
              >
                Show All
              </button>
            </div>
          ) : (
            visibleTickets.map((ticket) => {
              const isSelected = selectedTicket?.id === ticket.id;
              return (
                <button
                  key={ticket.id}
                  type="button"
                  onClick={() => setSelectedId(ticket.id)}
                  className={`w-full text-left p-4 rounded-md border bg-light-surface-container-lowest transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-light-primary bg-light-primary-container/25'
                      : 'border-light-outline-variant hover:border-light-primary/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-[13px] font-semibold text-light-primary tabular-nums">
                        {ticket.id}
                      </span>
                      <span className="text-[12px] text-light-on-surface-variant truncate">
                        {ticket.category} · {formatShortTime(ticket.updatedAt)}
                      </span>
                    </div>
                    <StatusLabel status={ticket.status} />
                  </div>
                  <p className="font-title text-[15px] font-semibold text-light-on-surface">
                    {ticket.title}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 mt-1.5 text-[13px] text-light-on-surface-variant">
                    <span>
                      {ticket.location} • Reported by {ticket.reportedBy}
                    </span>
                    <PriorityLabel priority={ticket.priority} />
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="lg:col-span-5">
          <TicketDetailPanel
            ticket={selectedTicket}
            role="staff"
            actorName={persona.name}
            onAssignStaff={onAssignStaff}
            onUpdateStatus={onUpdateStatus}
            onUpdatePriority={onUpdatePriority}
            onAddNote={onAddNote}
          />
        </div>
      </div>
    </div>
  );
}
