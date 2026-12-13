import { FormEvent, useMemo, useState } from 'react';
import {
  STAFF_ROSTER,
  TICKET_CATEGORIES,
  TICKET_PRIORITIES,
  TICKET_STATUSES,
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

interface AdminDashboardProps {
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
    assignedStaffId?: string | null;
  }) => string;
  onResetDemo: () => void;
}

export function AdminDashboard({
  persona,
  tickets,
  onAssignStaff,
  onUpdateStatus,
  onUpdatePriority,
  onAddNote,
  onCreateTicket,
  onResetDemo,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'orders' | 'staff'>('orders');
  const [statusFilter, setStatusFilter] = useState<'All' | TicketStatus>('All');
  const [priorityFilter, setPriorityFilter] = useState<'All' | TicketPriority>('All');
  const [staffFilter, setStaffFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(tickets[0]?.id ?? '');
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Create work order modal fields
  const [newTitle, setNewTitle] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newCategory, setNewCategory] = useState<TicketCategory>('Electrical & AV');
  const [newPriority, setNewPriority] = useState<TicketPriority>('Medium');
  const [newStaffId, setNewStaffId] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const counts = useMemo(() => {
    return {
      Pending: tickets.filter((t) => t.status === 'Pending').length,
      Assigned: tickets.filter((t) => t.status === 'Assigned').length,
      'In Progress': tickets.filter((t) => t.status === 'In Progress').length,
      Resolved: tickets.filter((t) => t.status === 'Resolved').length,
    };
  }, [tickets]);

  const filteredTickets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tickets.filter((t) => {
      if (statusFilter !== 'All' && t.status !== statusFilter) return false;
      if (priorityFilter !== 'All' && t.priority !== priorityFilter) return false;
      if (staffFilter !== 'All') {
        if (staffFilter === 'Unassigned' && t.assignedStaffId !== null) return false;
        if (staffFilter !== 'Unassigned' && t.assignedStaffId !== staffFilter) return false;
      }
      if (!q) return true;
      return (
        t.id.toLowerCase().includes(q) ||
        t.title.toLowerCase().includes(q) ||
        t.location.toLowerCase().includes(q) ||
        t.reportedBy.toLowerCase().includes(q) ||
        (t.assignedTo ?? '').toLowerCase().includes(q)
      );
    });
  }, [tickets, statusFilter, priorityFilter, staffFilter, searchQuery]);

  const selectedTicket = useMemo(() => {
    return (
      tickets.find((t) => t.id === selectedId) ??
      filteredTickets[0] ??
      null
    );
  }, [tickets, filteredTickets, selectedId]);

  function handleCreateSubmit(e: FormEvent) {
    e.preventDefault();
    if (!newTitle.trim() || !newLocation.trim() || !newDescription.trim()) {
      setFormError('Please fill in title, location, and description.');
      return;
    }
    const createdId = onCreateTicket({
      title: newTitle.trim(),
      location: newLocation.trim(),
      category: newCategory,
      priority: newPriority,
      description: newDescription.trim(),
      reportedBy: persona.name,
      reporterId: persona.id,
      assignedStaffId: newStaffId || null,
    });
    setSelectedId(createdId);
    setActiveTab('orders');
    setStatusFilter('All');
    setStaffFilter('All');
    setShowCreateModal(false);
    setNewTitle('');
    setNewLocation('');
    setNewDescription('');
    setNewStaffId('');
    setFormError(null);
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-6 flex flex-col gap-6">
      {/* Top Action Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-[24px] leading-[32px] text-light-on-surface">
            Campus Maintenance Dashboard
          </h1>
          <p className="font-body text-[14px] text-light-on-surface-variant">
            {persona.name} • {persona.id} · {persona.department}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onResetDemo}
            className="px-3.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-[13px] font-semibold text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low transition-colors whitespace-nowrap cursor-pointer"
          >
            Reset Sample Data
          </button>
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-[13px] font-semibold hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            <span>New Work Order</span>
          </button>
        </div>
      </div>

      {/* 4-Column KPI Summary Strip (faithful to Stitch Admin Dashboard) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {(
          [
            { key: 'Pending', color: 'text-light-secondary' },
            { key: 'Assigned', color: 'text-light-primary' },
            { key: 'In Progress', color: 'text-light-secondary' },
            { key: 'Resolved', color: 'text-light-success' },
          ] as const
        ).map((kpi) => {
          const active = activeTab === 'orders' && statusFilter === kpi.key;
          return (
            <button
              key={kpi.key}
              type="button"
              onClick={() => {
                setActiveTab('orders');
                setStatusFilter((prev) => (prev === kpi.key ? 'All' : kpi.key));
              }}
              className={`text-left p-4 rounded-md border bg-light-surface-container-lowest transition-colors cursor-pointer ${
                active
                  ? 'border-light-primary bg-light-primary-container/30'
                  : 'border-light-outline-variant hover:border-light-primary/60'
              }`}
            >
              <span className={`font-label text-[12px] font-semibold block ${kpi.color}`}>
                {kpi.key}
              </span>
              <p className="font-headline text-[28px] leading-[36px] text-light-on-surface tabular-nums mt-0.5">
                {counts[kpi.key]}
              </p>
            </button>
          );
        })}
      </div>

      {/* Workspace Mode Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant pb-3">
        <div className="inline-flex items-center gap-1 p-1 rounded bg-light-surface-container-low border border-light-outline-variant">
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`px-3.5 py-1.5 rounded-sm font-label text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-light-surface-container-lowest text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Work Orders ({tickets.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('staff')}
            className={`px-3.5 py-1.5 rounded-sm font-label text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'staff'
                ? 'bg-light-surface-container-lowest text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Maintenance Staff ({STAFF_ROSTER.length})
          </button>
        </div>

        {activeTab === 'orders' && (
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'All' | TicketStatus)}
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-1.5 text-[13px] font-medium text-light-on-surface focus:border-light-primary focus:outline-none"
            >
              <option value="All">All Statuses</option>
              {TICKET_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by priority"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value as 'All' | TicketPriority)}
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-1.5 text-[13px] font-medium text-light-on-surface focus:border-light-primary focus:outline-none"
            >
              <option value="All">All Priorities</option>
              {TICKET_PRIORITIES.map((pr) => (
                <option key={pr} value={pr}>
                  {pr} Priority
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by assignee"
              value={staffFilter}
              onChange={(e) => setStaffFilter(e.target.value)}
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-1.5 text-[13px] font-medium text-light-on-surface focus:border-light-primary focus:outline-none"
            >
              <option value="All">All Technicians</option>
              <option value="Unassigned">Unassigned Only</option>
              {STAFF_ROSTER.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {activeTab === 'orders' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Ticket Queue Column */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="relative">
              <span
                className="material-symbols-outlined text-[19px] text-light-outline absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by ticket ID (CF-101), room, issue, or staff..."
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-9 pr-3 py-2 text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </div>

            {filteredTickets.length === 0 ? (
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-8 text-center">
                <p className="font-title text-[16px] font-semibold text-light-on-surface">
                  No matching work orders
                </p>
                <p className="font-body text-[14px] text-light-on-surface-variant mt-1">
                  Try clearing your search or status filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatusFilter('All');
                    setPriorityFilter('All');
                    setStaffFilter('All');
                    setSearchQuery('');
                  }}
                  className="mt-3 px-3.5 py-1.5 rounded border border-light-outline-variant text-light-primary font-label text-[13px] font-semibold hover:bg-light-surface-container-low cursor-pointer"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                {filteredTickets.map((ticket) => {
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
                          <span className="font-mono text-[13px] font-semibold text-light-primary tabular-nums shrink-0">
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
                          {ticket.assignedTo ? `Assigned to ${ticket.assignedTo}` : 'Unassigned'}
                        </span>
                        <PriorityLabel priority={ticket.priority} />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Detail & Assignment Panel */}
          <div className="lg:col-span-5">
            <TicketDetailPanel
              ticket={selectedTicket}
              role="admin"
              actorName={persona.name}
              onAssignStaff={onAssignStaff}
              onUpdateStatus={onUpdateStatus}
              onUpdatePriority={onUpdatePriority}
              onAddNote={onAddNote}
            />
          </div>
        </div>
      ) : (
        /* Staff Roster View */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {STAFF_ROSTER.map((member) => {
            const activeCount = tickets.filter(
              (t) => t.assignedStaffId === member.id && t.status !== 'Resolved'
            ).length;
            const resolvedCount = tickets.filter(
              (t) => t.assignedStaffId === member.id && t.status === 'Resolved'
            ).length;

            return (
              <div
                key={member.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                      engineering
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="font-title text-[16px] font-semibold text-light-on-surface truncate">
                        {member.name}
                      </h2>
                      <span className="font-mono text-[12px] text-light-primary tabular-nums">
                        {member.id}
                      </span>
                    </div>
                    <p className="font-body text-[13px] text-light-on-surface-variant">
                      {member.specialty} · {member.shift} · {member.phone}
                    </p>
                    <p className="font-body text-[12px] text-light-on-surface-variant mt-1 tabular-nums">
                      {activeCount} active · {resolvedCount} resolved
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setStaffFilter(member.id);
                    setStatusFilter('All');
                    setActiveTab('orders');
                  }}
                  className="px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface font-label text-[12px] font-semibold text-light-primary hover:bg-light-surface-container-low whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Queue
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Work Order Modal */}
      {showCreateModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-wo-title"
          className="fixed inset-0 z-50 bg-light-on-surface/40 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
              <h2
                id="create-wo-title"
                className="font-headline text-[20px] text-light-on-surface"
              >
                Create New Work Order
              </h2>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                aria-label="Close modal"
                className="p-1 text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="flex flex-col gap-3.5">
              <label className="flex flex-col gap-1">
                <span className="font-label text-[12px] font-semibold text-light-on-surface">
                  Issue Summary
                </span>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., Lab 302 air conditioning vent rattling"
                  className="rounded border border-light-outline-variant px-3 py-2 text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-[12px] font-semibold text-light-on-surface">
                    Building & Room
                  </span>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="e.g., Building B, Room 302"
                    className="rounded border border-light-outline-variant px-3 py-2 text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-[12px] font-semibold text-light-on-surface">
                    Category
                  </span>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as TicketCategory)}
                    className="rounded border border-light-outline-variant px-3 py-2 text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
                  >
                    {TICKET_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-[12px] font-semibold text-light-on-surface">
                    Priority
                  </span>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value as TicketPriority)}
                    className="rounded border border-light-outline-variant px-3 py-2 text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
                  >
                    {TICKET_PRIORITIES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-[12px] font-semibold text-light-on-surface">
                    Assign Immediately (Optional)
                  </span>
                  <select
                    value={newStaffId}
                    onChange={(e) => setNewStaffId(e.target.value)}
                    className="rounded border border-light-outline-variant px-3 py-2 text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
                  >
                    <option value="">Leave Pending</option>
                    {STAFF_ROSTER.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.specialty})
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-label text-[12px] font-semibold text-light-on-surface">
                  Details
                </span>
                <textarea
                  rows={3}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Describe the maintenance issue and any access notes..."
                  className="rounded border border-light-outline-variant px-3 py-2 text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </label>

              {formError && (
                <p role="alert" className="text-[13px] text-light-error">
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded border border-light-outline-variant font-label text-[13px] font-semibold text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-[13px] font-semibold hover:opacity-90 cursor-pointer"
                >
                  Create Work Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
