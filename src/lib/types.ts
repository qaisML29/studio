export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'admin' | 'employee';
  phone?: string;
  isActive?: boolean;
};

export type Lead = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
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

export type Customer = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  interactions: {
    date: string; // ISO date string
    type: 'Call' | 'Email' | 'Meeting';
    notes: string;
    outcome: string;
    performedBy: string; // User ID
  }[];
  convertedFrom: string; // Lead ID
};
