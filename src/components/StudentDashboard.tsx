import { FormEvent, useMemo, useState } from 'react';
import {
  TICKET_CATEGORIES,
  TICKET_PRIORITIES,
  formatShortTime,
} from '../data/store';
import {
  MaintenanceTicket,
  Persona,
  TicketCategory,
  TicketPriority,
  TicketStatus,
} from '../types/campusfix';
import { PriorityLabel, StatusLabel } from './StatusText';
import { TicketDetailPanel } from './TicketDetailPanel';

interface StudentDashboardProps {
  persona: Persona;
  tickets: MaintenanceTicket[];
  onAssignStaff: (ticketId: string, staffId: string | null) => void;
  onUpdateStatus: (ticketId: string, status: TicketStatus, note?: string) => void;
  onUpdatePriority: (ticketId: string, priority: TicketPriority) => void;
  onAddNote: (ticketId: string, note: string) => void;
  onCreateTicket: (input: {
    title: string;
    description: string;
    location: string;
    category: TicketCategory;
    priority: TicketPriority;
    reportedBy: string;
    reporterId: string;
  }) => string;
}

export function StudentDashboard({
  persona,
  tickets,
  onAssignStaff,
  onUpdateStatus,
  onUpdatePriority,
  onAddNote,
  onCreateTicket,
}: StudentDashboardProps) {
  const myTickets = useMemo(
    () => tickets.filter((t) => t.reporterId === persona.id),
    [tickets, persona.id]
  );

  const [selectedId, setSelectedId] = useState<string>(myTickets[0]?.id ?? '');
  const [statusFilter, setStatusFilter] = useState<'All' | TicketStatus>('All');
  const [showReportForm, setShowReportForm] = useState(false);

  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState<TicketCategory>('Electrical & AV');
  const [priority, setPriority] = useState<TicketPriority>('Medium');
  const [description, setDescription] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const filteredTickets = useMemo(() => {
    if (statusFilter === 'All') return myTickets;
    return myTickets.filter((t) => t.status === statusFilter);
  }, [myTickets, statusFilter]);

  const selectedTicket = useMemo(() => {
    return (
      myTickets.find((t) => t.id === selectedId) ??
      filteredTickets[0] ??
      null
    );
  }, [myTickets, filteredTickets, selectedId]);

  function handleReportSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !location.trim() || !description.trim()) {
      setFormError('Please provide an issue summary, location, and description.');
      return;
    }
    const createdId = onCreateTicket({
      title: title.trim(),
      location: location.trim(),
      category,
      priority,
      description: description.trim(),
      reportedBy: persona.name,
      reporterId: persona.id,
    });
    setSelectedId(createdId);
    setStatusFilter('All');
    setShowReportForm(false);
    setTitle('');
    setLocation('');
    setDescription('');
    setFormError(null);
  }

  const pendingCount = myTickets.filter((t) => t.status === 'Pending').length;
  const activeCount = myTickets.filter(
    (t) => t.status === 'Assigned' || t.status === 'In Progress'
  ).length;
  const resolvedCount = myTickets.filter((t) => t.status === 'Resolved').length;

  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-6 flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-[24px] leading-[32px] text-light-on-surface">
            Student Maintenance Portal
          </h1>
          <p className="font-body text-[14px] text-light-on-surface-variant">
            {persona.name} • {persona.id} · {persona.department}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowReportForm((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-[13px] font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            {showReportForm ? 'close' : 'add'}
          </span>
          <span>{showReportForm ? 'Close Form' : 'Report Maintenance Issue'}</span>
        </button>
      </div>

      {/* Inline Issue Submission Panel */}
      {showReportForm && (
        <section
          aria-labelledby="report-issue-heading"
          className="bg-light-surface-container-lowest border border-light-primary rounded-md p-5 flex flex-col gap-4"
        >
          <h2
            id="report-issue-heading"
            className="font-headline text-[18px] text-light-on-surface"
          >
            Submit New Maintenance Request
          </h2>
          <form onSubmit={handleReportSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <label className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-semibold text-light-on-surface">
                Issue Title
              </span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Flickering tube light near back row"
                className="rounded border border-light-outline-variant px-3 py-2 text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-semibold text-light-on-surface">
                Building & Room
              </span>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Building C, Lab 105"
                className="rounded border border-light-outline-variant px-3 py-2 text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-semibold text-light-on-surface">
                Category
              </span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as TicketCategory)}
                className="rounded border border-light-outline-variant px-3 py-2 text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                {TICKET_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-semibold text-light-on-surface">
                Urgency
              </span>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TicketPriority)}
                className="rounded border border-light-outline-variant px-3 py-2 text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                {TICKET_PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1 md:col-span-2">
              <span className="font-label text-[12px] font-semibold text-light-on-surface">
                Description
              </span>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what is broken and when it started..."
                className="rounded border border-light-outline-variant px-3 py-2 text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </label>

            {formError && (
              <p role="alert" className="text-[13px] text-light-error md:col-span-2">
                {formError}
              </p>
            )}

            <div className="md:col-span-2 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowReportForm(false)}
                className="px-4 py-2 rounded border border-light-outline-variant font-label text-[13px] font-semibold text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-[13px] font-semibold hover:opacity-90 cursor-pointer"
              >
                Submit Request
              </button>
            </div>
          </form>
        </section>
      )}

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => setStatusFilter('All')}
          className={`text-left p-4 rounded-md border bg-light-surface-container-lowest transition-colors cursor-pointer ${
            statusFilter === 'All'
              ? 'border-light-primary bg-light-primary-container/30'
              : 'border-light-outline-variant hover:border-light-primary/60'
          }`}
        >
          <span className="font-label text-[12px] font-semibold text-light-primary block">
            Total Reported
          </span>
          <p className="font-headline text-[28px] leading-[36px] text-light-on-surface tabular-nums mt-0.5">
            {myTickets.length}
          </p>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter('Pending')}
          className={`text-left p-4 rounded-md border bg-light-surface-container-lowest transition-colors cursor-pointer ${
            statusFilter === 'Pending'
              ? 'border-light-primary bg-light-primary-container/30'
              : 'border-light-outline-variant hover:border-light-primary/60'
          }`}
        >
          <span className="font-label text-[12px] font-semibold text-light-secondary block">
            Pending Review
          </span>
          <p className="font-headline text-[28px] leading-[36px] text-light-on-surface tabular-nums mt-0.5">
            {pendingCount}
          </p>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter('Assigned')}
          className={`text-left p-4 rounded-md border bg-light-surface-container-lowest transition-colors cursor-pointer ${
            statusFilter === 'Assigned' || statusFilter === 'In Progress'
              ? 'border-light-primary bg-light-primary-container/30'
              : 'border-light-outline-variant hover:border-light-primary/60'
          }`}
        >
          <span className="font-label text-[12px] font-semibold text-light-primary block">
            Active Repairs
          </span>
          <p className="font-headline text-[28px] leading-[36px] text-light-on-surface tabular-nums mt-0.5">
            {activeCount}
          </p>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter('Resolved')}
          className={`text-left p-4 rounded-md border bg-light-surface-container-lowest transition-colors cursor-pointer ${
            statusFilter === 'Resolved'
              ? 'border-light-primary bg-light-primary-container/30'
              : 'border-light-outline-variant hover:border-light-primary/60'
          }`}
        >
          <span className="font-label text-[12px] font-semibold text-light-success block">
            Resolved
          </span>
          <p className="font-headline text-[28px] leading-[36px] text-light-on-surface tabular-nums mt-0.5">
            {resolvedCount}
          </p>
        </button>
      </div>

      {/* My Reported Tickets + Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 flex flex-col gap-2.5">
          {filteredTickets.length === 0 ? (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8 text-center">
              <p className="font-title text-[16px] font-semibold text-light-on-surface">
                No reported issues in this status
              </p>
              <button
                type="button"
                onClick={() => setStatusFilter('All')}
                className="mt-3 px-3.5 py-1.5 rounded border border-light-outline-variant text-light-primary font-label text-[13px] font-semibold hover:bg-light-surface-container-low cursor-pointer"
              >
                View All Reported Issues
              </button>
            </div>
          ) : (
            filteredTickets.map((ticket) => {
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
                      {ticket.location} •{' '}
                      {ticket.assignedTo ? `Assigned to ${ticket.assignedTo}` : 'Awaiting triage'}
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
            role="student"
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
