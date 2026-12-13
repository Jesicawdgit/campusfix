export type UserRole = 'admin' | 'staff' | 'student';

export type TicketStatus = 'Pending' | 'Assigned' | 'In Progress' | 'Resolved';

export type TicketPriority = 'High' | 'Medium' | 'Low';

export type TicketCategory =
  | 'Electrical & AV'
  | 'Plumbing'
  | 'HVAC'
  | 'Furniture & Civil'
  | 'IT & Network';

export interface Persona {
  role: UserRole;
  name: string;
  id: string;
  defaultPassword: string;
  portalSubtitle: string;
  loginTitle: string;
  loginSubtitle: string;
  idLabel: string;
  buttonLabel: string;
  icon: string;
  department: string;
}

export interface StaffMember {
  id: string;
  name: string;
  specialty: TicketCategory;
  shift: string;
  phone: string;
}

export interface TicketEvent {
  id: string;
  timestamp: string;
  actor: string;
  actorRole: UserRole;
  action: string;
  note?: string;
}

export interface MaintenanceTicket {
  id: string;
  title: string;
  description: string;
  location: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  reportedBy: string;
  reporterId: string;
  assignedTo: string | null;
  assignedStaffId: string | null;
  createdAt: string;
  updatedAt: string;
  events: TicketEvent[];
}

export type AppView = 'login' | 'role-picker' | 'dashboard';
