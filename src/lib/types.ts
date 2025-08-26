export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'admin' | 'employee';
};

export type Lead = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: 'new' | 'contacted' | 'qualified' | 'lost' | 'won';
  assignedTo: string; // User ID
  lastContact: string; // ISO date string
  interactionHistory: Interaction[];
};

export type Interaction = {
  id: string;
  type: 'call' | 'email' | 'meeting';
  date: string; // ISO date string
  notes: string;
  transcript?: string;
};

export type Notification = {
  id: string;
  title: string;
  description: string;
  read: boolean;
  date: string; // ISO date string
};

export type EmployeePerformance = {
  id: string;
  name: string;
  leads: number;
  revenue: number;
  conversionRate: number;
  avatar: string;
};

export type LeadsByStatus = {
  status: string;
  count: number;
};
