export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'admin' | 'employee' | 'team_lead' | 'agent' | 'support';
  phone?: string;
  isActive?: boolean;
  department?: 'Sales' | 'Support' | 'Retention' | 'Quality Assurance' | 'Management';
  position?: string;
  status: 'Active' | 'Inactive' | 'Suspended';
  hireDate: string; // ISO date string
  lastLogin: string; // ISO date string
};

export type Lead = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone:string;
  status: 'New' | 'Contacted' | 'Interested' | 'Not Interested' | 'Converted' | 'Follow-up';
  assignedTo: string; // User ID
  lastContacted: string; // ISO date string
  interactionHistory: Interaction[];
  source?: 'Website' | 'Referral' | 'Cold Call' | 'Social Media' | 'Other';
  notes?: string;
  nextFollowUp?: string; // ISO date string
};

export type Interaction = {
  id: string;
  type: 'call' | 'email' | 'meeting' | 'note';
  date: string; // ISO date string
  notes: string;
  transcript?: string;
  summary?: string;
  outcome?: string;
  performedBy?: string; // User ID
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

export type Customer = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  company?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  status: 'Prospect' | 'Active' | 'Inactive' | 'VIP' | 'Blacklisted';
  category: 'Individual' | 'Small Business' | 'Corporate' | 'Government';
  tags?: string[];
  source: 'Web Form' | 'Referral' | 'Cold Call' | 'Existing Customer' | 'Other';
  assignedAgent: string; // User ID
  interactions: Interaction[];
  notes?: string;
  lastContact: string; // ISO date string
  nextFollowUp?: string; // ISO date string
  convertedFrom?: string; // Lead ID
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
};
