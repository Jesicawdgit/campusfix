import { useEffect, useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { LoginView } from './components/LoginView';
import { PortalHeader } from './components/PortalHeader';
import { RolePickerView } from './components/RolePickerView';
import { StaffDashboard } from './components/StaffDashboard';
import { StudentDashboard } from './components/StudentDashboard';
import {
  PERSONAS,
  STAFF_ROSTER,
  getNextTicketId,
  loadTickets,
  resetTicketsToDefault,
  saveTickets,
} from './data/store';
import {
  AppView,
  MaintenanceTicket,
  TicketCategory,
  TicketPriority,
  TicketStatus,
  UserRole,
} from './types/campusfix';

const FOOTER_LABEL: Record<UserRole, string> = {
  admin: 'CampusFix Administrator Portal • Connected Maintenance Management',
  staff: 'CampusFix Maintenance Staff Portal • Connected Maintenance Management',
  student: 'CampusFix Student Portal • Connected Maintenance Management',
};

export default function App() {
  const [role, setRole] = useState<UserRole>('admin');
  const [view, setView] = useState<AppView>('login');
  const [tickets, setTickets] = useState<MaintenanceTicket[]>(() => loadTickets());

  useEffect(() => {
    saveTickets(tickets);
  }, [tickets]);

  const persona = PERSONAS[role];

  function handleAssignStaff(ticketId: string, staffId: string | null) {
    const staffMember = STAFF_ROSTER.find((s) => s.id === staffId) ?? null;
    const now = new Date().toISOString();

    setTickets((prev) =>
      prev.map((ticket) => {
        if (ticket.id !== ticketId) return ticket;
        const nextStatus: TicketStatus =
          staffMember && ticket.status === 'Pending'
            ? 'Assigned'
            : !staffMember && ticket.status === 'Assigned'
            ? 'Pending'
            : ticket.status;

        const actionText = staffMember
          ? `Assigned to ${staffMember.name}`
          : 'Cleared technician assignment';

        return {
          ...ticket,
          assignedTo: staffMember ? staffMember.name : null,
          assignedStaffId: staffMember ? staffMember.id : null,
          status: nextStatus,
          updatedAt: now,
          events: [
            ...ticket.events,
            {
              id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              timestamp: now,
              actor: persona.name,
              actorRole: role,
              action: actionText,
            },
          ],
        };
      })
    );
  }

  function handleUpdateStatus(ticketId: string, status: TicketStatus, note?: string) {
    const now = new Date().toISOString();
    setTickets((prev) =>
      prev.map((ticket) => {
        if (ticket.id !== ticketId) return ticket;
        return {
          ...ticket,
          status,
          updatedAt: now,
          events: [
            ...ticket.events,
            {
              id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              timestamp: now,
              actor: persona.name,
              actorRole: role,
              action: `Updated status to ${status}`,
              note,
            },
          ],
        };
      })
    );
  }

  function handleUpdatePriority(ticketId: string, priority: TicketPriority) {
    const now = new Date().toISOString();
    setTickets((prev) =>
      prev.map((ticket) => {
        if (ticket.id !== ticketId) return ticket;
        return {
          ...ticket,
          priority,
          updatedAt: now,
          events: [
            ...ticket.events,
            {
              id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              timestamp: now,
              actor: persona.name,
              actorRole: role,
              action: `Changed priority to ${priority}`,
            },
          ],
        };
      })
    );
  }

  function handleAddNote(ticketId: string, note: string) {
    const now = new Date().toISOString();
    setTickets((prev) =>
      prev.map((ticket) => {
        if (ticket.id !== ticketId) return ticket;
        return {
          ...ticket,
          updatedAt: now,
          events: [
            ...ticket.events,
            {
              id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              timestamp: now,
              actor: persona.name,
              actorRole: role,
              action: 'Added note',
              note,
            },
          ],
        };
      })
    );
  }

  function handleCreateTicket(input: {
    title: string;
    description: string;
    location: string;
    category: TicketCategory;
    priority: TicketPriority;
    reportedBy: string;
    reporterId: string;
    assignedStaffId?: string | null;
  }): string {
    const now = new Date().toISOString();
    const newId = getNextTicketId(tickets);
    const staffMember =
      STAFF_ROSTER.find((s) => s.id === input.assignedStaffId) ?? null;

    const events: MaintenanceTicket['events'] = [
      {
        id: `ev-${Date.now()}-1`,
        timestamp: now,
        actor: input.reportedBy,
        actorRole: role,
        action: 'Created maintenance work order',
      },
    ];

    if (staffMember) {
      events.push({
        id: `ev-${Date.now()}-2`,
        timestamp: now,
        actor: persona.name,
        actorRole: role,
        action: `Assigned to ${staffMember.name}`,
      });
    }

    const newTicket: MaintenanceTicket = {
      id: newId,
      title: input.title,
      description: input.description,
      location: input.location,
      category: input.category,
      priority: input.priority,
      status: staffMember ? 'Assigned' : 'Pending',
      reportedBy: input.reportedBy,
      reporterId: input.reporterId,
      assignedTo: staffMember ? staffMember.name : null,
      assignedStaffId: staffMember ? staffMember.id : null,
      createdAt: now,
      updatedAt: now,
      events,
    };

    setTickets((prev) => [newTicket, ...prev]);
    return newId;
  }

  function handleResetDemo() {
    setTickets(resetTicketsToDefault());
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-light-surface">
      <PortalHeader
        persona={persona}
        view={view}
        onSwitchRole={() => setView('role-picker')}
        onSignOut={() => setView('login')}
      />

      {view === 'dashboard' ? (
        <main className="flex-1 bg-light-surface">
          {role === 'admin' && (
            <AdminDashboard
              persona={persona}
              tickets={tickets}
              onAssignStaff={handleAssignStaff}
              onUpdateStatus={handleUpdateStatus}
              onUpdatePriority={handleUpdatePriority}
              onAddNote={handleAddNote}
              onCreateTicket={handleCreateTicket}
              onResetDemo={handleResetDemo}
            />
          )}
          {role === 'staff' && (
            <StaffDashboard
              persona={persona}
              tickets={tickets}
              onAssignStaff={handleAssignStaff}
              onUpdateStatus={handleUpdateStatus}
              onUpdatePriority={handleUpdatePriority}
              onAddNote={handleAddNote}
            />
          )}
          {role === 'student' && (
            <StudentDashboard
              persona={persona}
              tickets={tickets}
              onAssignStaff={handleAssignStaff}
              onUpdateStatus={handleUpdateStatus}
              onUpdatePriority={handleUpdatePriority}
              onAddNote={handleAddNote}
              onCreateTicket={handleCreateTicket}
            />
          )}
        </main>
      ) : (
        <main className="my-auto px-4 py-8 flex items-center justify-center">
          {view === 'login' ? (
            <LoginView
              persona={persona}
              onLoginSuccess={() => setView('dashboard')}
            />
          ) : (
            <RolePickerView
              currentRole={role}
              onSelectRole={(selectedRole) => {
                setRole(selectedRole);
                setView('login');
              }}
              onCancel={() => setView('login')}
            />
          )}
        </main>
      )}

      <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant px-6 py-3 text-center">
        <p className="font-body text-[12px] leading-[16px] text-light-on-surface-variant">
          {FOOTER_LABEL[role]}
        </p>
      </footer>
    </div>
  );
}
