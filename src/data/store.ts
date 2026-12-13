import {
  MaintenanceTicket,
  Persona,
  StaffMember,
  TicketCategory,
  TicketPriority,
  TicketStatus,
  UserRole,
} from '../types/campusfix';

export const PERSONAS: Record<UserRole, Persona> = {
  admin: {
    role: 'admin',
    name: 'Priya',
    id: 'ADM-001',
    defaultPassword: 'priya001',
    portalSubtitle: 'Administrator Web Portal',
    loginTitle: 'Administrator Login',
    loginSubtitle: 'Priya • Sign in with your Administrator ID',
    idLabel: 'Administrator ID',
    buttonLabel: 'Sign In as Administrator',
    icon: 'admin_panel_settings',
    department: 'Campus Facilities Operations',
  },
  staff: {
    role: 'staff',
    name: 'Ramesh',
    id: 'STF-208',
    defaultPassword: 'ramesh208',
    portalSubtitle: 'Maintenance Staff Portal',
    loginTitle: 'Maintenance Staff Login',
    loginSubtitle: 'Ramesh • Sign in with your Staff ID',
    idLabel: 'Staff ID',
    buttonLabel: 'Sign In as Maintenance Staff',
    icon: 'engineering',
    department: 'Electrical & AV Maintenance',
  },
  student: {
    role: 'student',
    name: 'Aarav',
    id: 'STU-1042',
    defaultPassword: 'aarav123',
    portalSubtitle: 'Student Issue Portal',
    loginTitle: 'Student Login',
    loginSubtitle: 'Aarav • Sign in with your Student ID',
    idLabel: 'Student ID',
    buttonLabel: 'Sign In as Student',
    icon: 'school',
    department: 'B.Tech Computer Science',
  },
};

export const STAFF_ROSTER: StaffMember[] = [
  {
    id: 'STF-208',
    name: 'Ramesh',
    specialty: 'Electrical & AV',
    shift: '08:00 – 17:00',
    phone: 'Ext. 4208',
  },
  {
    id: 'STF-214',
    name: 'Suresh',
    specialty: 'HVAC',
    shift: '09:00 – 18:00',
    phone: 'Ext. 4214',
  },
  {
    id: 'STF-219',
    name: 'Anita',
    specialty: 'Furniture & Civil',
    shift: '08:30 – 17:30',
    phone: 'Ext. 4219',
  },
  {
    id: 'STF-225',
    name: 'Vikram',
    specialty: 'IT & Network',
    shift: '10:00 – 19:00',
    phone: 'Ext. 4225',
  },
];

export const TICKET_CATEGORIES: TicketCategory[] = [
  'Electrical & AV',
  'Plumbing',
  'HVAC',
  'Furniture & Civil',
  'IT & Network',
];

export const TICKET_PRIORITIES: TicketPriority[] = ['High', 'Medium', 'Low'];

export const TICKET_STATUSES: TicketStatus[] = [
  'Pending',
  'Assigned',
  'In Progress',
  'Resolved',
];

export const INITIAL_TICKETS: MaintenanceTicket[] = [
  {
    id: 'CF-101',
    title: 'Classroom projector not working',
    description:
      'Ceiling-mounted projector in Room 204 powers on briefly and shuts down with an amber lamp alert before slides appear.',
    location: 'Building A, Room 204',
    category: 'Electrical & AV',
    priority: 'High',
    status: 'Assigned',
    reportedBy: 'Aarav',
    reporterId: 'STU-1042',
    assignedTo: 'Ramesh',
    assignedStaffId: 'STF-208',
    createdAt: '2026-12-12T08:15:00.000Z',
    updatedAt: '2026-12-12T08:40:00.000Z',
    events: [
      {
        id: 'ev-101-1',
        timestamp: '2026-12-12T08:15:00.000Z',
        actor: 'Aarav',
        actorRole: 'student',
        action: 'Reported maintenance issue',
        note: 'Needed for 10:30 AM Systems Engineering lecture.',
      },
      {
        id: 'ev-101-2',
        timestamp: '2026-12-12T08:40:00.000Z',
        actor: 'Priya',
        actorRole: 'admin',
        action: 'Assigned to Ramesh',
        note: 'Prioritized for morning AV inspection.',
      },
    ],
  },
  {
    id: 'CF-102',
    title: 'Drinking water cooler leaking near stairwell',
    description:
      'Chilled water tap valve is dripping continuously onto the corridor tiles beside the east stairwell.',
    location: 'Science Block, Floor 2',
    category: 'Plumbing',
    priority: 'High',
    status: 'Pending',
    reportedBy: 'Aarav',
    reporterId: 'STU-1042',
    assignedTo: null,
    assignedStaffId: null,
    createdAt: '2026-12-12T09:05:00.000Z',
    updatedAt: '2026-12-12T09:05:00.000Z',
    events: [
      {
        id: 'ev-102-1',
        timestamp: '2026-12-12T09:05:00.000Z',
        actor: 'Aarav',
        actorRole: 'student',
        action: 'Reported maintenance issue',
      },
    ],
  },
  {
    id: 'CF-103',
    title: 'Central AC cooling sluggish in seminar hall',
    description:
      'Room temperature stays near 27°C despite 21°C thermostat setpoint; north diffuser airflow is noticeably weak.',
    location: 'Library Annex, Seminar Hall B',
    category: 'HVAC',
    priority: 'Medium',
    status: 'In Progress',
    reportedBy: 'Meera',
    reporterId: 'STU-1108',
    assignedTo: 'Suresh',
    assignedStaffId: 'STF-214',
    createdAt: '2026-12-11T14:20:00.000Z',
    updatedAt: '2026-12-12T07:50:00.000Z',
    events: [
      {
        id: 'ev-103-1',
        timestamp: '2026-12-11T14:20:00.000Z',
        actor: 'Meera',
        actorRole: 'student',
        action: 'Reported maintenance issue',
      },
      {
        id: 'ev-103-2',
        timestamp: '2026-12-11T15:00:00.000Z',
        actor: 'Priya',
        actorRole: 'admin',
        action: 'Assigned to Suresh',
      },
      {
        id: 'ev-103-3',
        timestamp: '2026-12-12T07:50:00.000Z',
        actor: 'Suresh',
        actorRole: 'staff',
        action: 'Marked In Progress',
        note: 'Inspecting AHU damper actuator and cleaning return filter.',
      },
    ],
  },
  {
    id: 'CF-104',
    title: 'Broken drafting table angle latch',
    description:
      'Desk #12 hinge pin sheared off, preventing the drafting surface from locking upright.',
    location: 'Design Studio, Room 108',
    category: 'Furniture & Civil',
    priority: 'Low',
    status: 'Resolved',
    reportedBy: 'Aarav',
    reporterId: 'STU-1042',
    assignedTo: 'Anita',
    assignedStaffId: 'STF-219',
    createdAt: '2026-12-10T11:10:00.000Z',
    updatedAt: '2026-12-11T16:30:00.000Z',
    events: [
      {
        id: 'ev-104-1',
        timestamp: '2026-12-10T11:10:00.000Z',
        actor: 'Aarav',
        actorRole: 'student',
        action: 'Reported maintenance issue',
      },
      {
        id: 'ev-104-2',
        timestamp: '2026-12-10T12:00:00.000Z',
        actor: 'Priya',
        actorRole: 'admin',
        action: 'Assigned to Anita',
      },
      {
        id: 'ev-104-3',
        timestamp: '2026-12-11T16:30:00.000Z',
        actor: 'Anita',
        actorRole: 'staff',
        action: 'Marked Resolved',
        note: 'Replaced steel hinge pin and tightened bracket bolts.',
      },
    ],
  },
];

const STORAGE_KEY = 'campusfix_tickets_v1';

export function loadTickets(): MaintenanceTicket[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_TICKETS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return INITIAL_TICKETS;
  } catch {
    return INITIAL_TICKETS;
  }
}

export function saveTickets(tickets: MaintenanceTicket[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
  } catch {
    // Ignore storage quota issues
  }
}

export function resetTicketsToDefault(): MaintenanceTicket[] {
  saveTickets(INITIAL_TICKETS);
  return INITIAL_TICKETS;
}

export function formatShortTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getNextTicketId(tickets: MaintenanceTicket[]): string {
  const maxNum = tickets.reduce((max, t) => {
    const match = /^CF-(\d+)$/.exec(t.id);
    if (!match) return max;
    const n = Number(match[1]);
    return n > max ? n : max;
  }, 100);
  return `CF-${maxNum + 1}`;
}
