
import type { User, Lead, Notification, EmployeePerformance, Customer } from './types';

export const mockUser: User = {
  id: 'user-1',
  name: 'Alex Doe',
  email: 'alex.doe@flashsolutions.com',
  avatar: 'https://i.pravatar.cc/150?u=alexdoe',
  role: 'admin',
  phone: '555-123-4567',
  status: 'Active',
  department: 'Management',
  position: 'CRM Administrator',
  hireDate: '2022-01-15T09:00:00Z',
  lastLogin: '2023-11-28T10:00:00Z',
};

export const mockUsers: User[] = [
  mockUser,
  {
    id: 'user-2',
    name: 'Jane Smith',
    email: 'jane.smith@flashsolutions.com',
    avatar: 'https://i.pravatar.cc/150?u=janesmith',
    role: 'employee',
    status: 'Active',
    department: 'Sales',
    position: 'Sales Representative',
    hireDate: '2022-03-01T09:00:00Z',
    lastLogin: '2023-11-28T11:30:00Z',
  },
  {
    id: 'user-3',
    name: 'Peter Jones',
    email: 'peter.jones@flashsolutions.com',
    avatar: 'https://i.pravatar.cc/150?u=peterjones',
    role: 'employee',
    status: 'Active',
    department: 'Support',
    position: 'Support Specialist',
    hireDate: '2022-05-20T09:00:00Z',
    lastLogin: '2023-11-27T15:00:00Z',
  },
  {
    id: 'user-4',
    name: 'Sam Wilson',
    email: 'sam.wilson@flashsolutions.com',
    avatar: 'https://i.pravatar.cc/150?u=samwilson',
    role: 'employee',
    status: 'Inactive',
    department: 'Sales',
    position: 'Sales Representative',
    hireDate: '2023-01-10T09:00:00Z',
    lastLogin: '2023-10-01T10:00:00Z',
  }
];

export const mockLeads: Lead[] = [
  {
    id: 'lead-1',
    name: 'Innovate Corp',
    company: 'Innovate Corp.',
    email: 'contact@innovate.com',
    phone: '555-0101',
    status: 'Follow-up',
    assignedTo: 'user-2',
    lastContacted: '2023-10-26T10:00:00Z',
    interactionHistory: [
      {
        id: 'int-1-1',
        type: 'call',
        date: '2023-10-26T10:00:00Z',
        notes: 'Initial call, discussed needs. Seem very interested in our premium package.',
        transcript: 'Client: We are looking for a solution that can help us manage our customer relationships more effectively. We need something that is easy to use and can scale with our business. Our current system is outdated and we are losing leads. We have a team of 10 sales reps. We need a system that can track leads, opportunities, and customer interactions. We also need reporting capabilities to track our sales performance. Can you help us with that? Rep: Absolutely. Our platform is designed for exactly that. It is a...',
      },
      {
        id: 'int-1-2',
        type: 'email',
        date: '2023-10-27T14:30:00Z',
        notes: 'Sent follow-up email with proposal and pricing.',
      },
    ],
    source: 'Website',
    notes: 'Very promising lead.',
    nextFollowUp: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'lead-2',
    name: 'Data Solutions',
    company: 'Data Solutions Ltd.',
    email: 'info@datasolutions.com',
    phone: '555-0102',
    status: 'Contacted',
    assignedTo: 'user-3',
    lastContacted: '2023-10-25T11:00:00Z',
    interactionHistory: [
       {
        id: 'int-2-1',
        type: 'email',
        date: '2023-10-25T11:00:00Z',
        notes: 'Initial outreach email sent.',
      },
    ],
    source: 'Cold Call',
  },
  {
    id: 'lead-3',
    name: 'NextGen Tech',
    company: 'NextGen Technologies',
    email: 'queries@nextgen.tech',
    phone: '555-0103',
    status: 'New',
    assignedTo: 'user-2',
    lastContacted: '2023-10-28T09:00:00Z',
    interactionHistory: [],
    source: 'Referral',
  },
  {
    id: 'lead-4',
    name: 'Creative Agency',
    company: 'The Creative Co.',
    email: 'hello@creative.co',
    phone: '555-0104',
    status: 'Converted',
    assignedTo: 'user-3',
    lastContacted: '2023-10-20T15:00:00Z',
    interactionHistory: [],
    source: 'Social Media',
  },
  {
    id: 'lead-5',
    name: 'HealthWell Clinic',
    company: 'HealthWell',
    email: 'support@healthwell.com',
    phone: '555-0105',
    status: 'Not Interested',
    assignedTo: 'user-2',
    lastContacted: '2023-10-15T12:00:00Z',
    interactionHistory: [],
    source: 'Other'
  },
];

export const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    title: 'New Lead Assigned',
    description: 'You have been assigned a new lead: NextGen Tech.',
    read: false,
    date: new Date().toISOString(),
  },
  {
    id: 'notif-2',
    title: 'Follow-up Reminder',
    description: 'Follow up with Innovate Corp today.',
    read: false,
    date: new Date().toISOString(),
  },
  {
    id: 'notif-3',
    title: 'Lead Status Update',
    description: 'Creative Agency has been marked as "Converted".',
    read: true,
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
];


export const mockEmployeePerformance: EmployeePerformance[] = [
  {
    id: 'user-2',
    name: 'Jane Smith',
    leads: 25,
    revenue: 5200,
    conversionRate: 60,
    avatar: 'https://i.pravatar.cc/150?u=janesmith'
  },
  {
    id: 'user-3',
    name: 'Peter Jones',
    leads: 18,
    revenue: 3100,
    conversionRate: 45,
    avatar: 'https://i.pravatar.cc/150?u=peterjones'
  },
   {
    id: 'user-4',
    name: 'Sam Wilson',
    leads: 32,
    revenue: 6800,
    conversionRate: 75,
    avatar: 'https://i.pravatar.cc/150?u=samwilson'
  },
];

export const mockLeadsOverTime = [
  { date: 'Mon', leads: 5 },
  { date: 'Tue', leads: 8 },
  { date: 'Wed', leads: 6 },
  { date: 'Thu', leads: 10 },
  { date: 'Fri', leads: 7 },
  { date: 'Sat', leads: 12 },
  { date: 'Sun', leads: 9 },
];

export const mockCustomers: Customer[] = [
  {
    id: 'cust-1',
    name: 'Global Exports Inc.',
    phone: '555-0201',
    email: 'contact@globalexports.com',
    company: 'Global Exports Inc.',
    status: 'Active',
    category: 'Corporate',
    source: 'Referral',
    assignedAgent: 'user-2',
    lastContact: '2023-11-15T10:00:00Z',
    createdAt: '2023-09-01T10:00:00Z',
    updatedAt: '2023-11-15T10:00:00Z',
    interactions: [
      { id: 'cust-int-1', type: 'email', date: '2023-11-15T10:00:00Z', notes: 'Checked in on their current subscription.'},
      { id: 'cust-int-2', type: 'call', date: '2023-10-05T14:30:00Z', notes: 'Onboarding call, setup complete.'}
    ],
    convertedFrom: 'lead-4',
    tags: ['premium-support', 'international'],
  },
  {
    id: 'cust-2',
    name: 'Local Bistro',
    phone: '555-0202',
    email: 'hello@localbistro.com',
    company: 'Local Bistro',
    status: 'Prospect',
    category: 'Small Business',
    source: 'Web Form',
    assignedAgent: 'user-3',
    lastContact: '2023-11-20T12:00:00Z',
    createdAt: '2023-11-20T12:00:00Z',
    updatedAt: '2023-11-20T12:00:00Z',
    nextFollowUp: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    interactions: [
      { id: 'cust-int-3', type: 'meeting', date: '2023-11-20T12:00:00Z', notes: 'Initial meeting, presented our services.'}
    ],
  },
  {
    id: 'cust-3',
    name: 'John Everyman',
    phone: '555-0203',
    email: 'john.e@email.com',
    status: 'Inactive',
    category: 'Individual',
    source: 'Existing Customer',
    assignedAgent: 'user-1',
    lastContact: '2023-05-10T09:00:00Z',
    createdAt: '2022-01-15T09:00:00Z',
    updatedAt: '2023-05-10T09:00:00Z',
    interactions: [
      { id: 'cust-int-4', type: 'note', date: '2023-05-10T09:00:00Z', notes: 'Customer churned due to budget constraints.'}
    ],
    tags: ['churned']
  },
    {
    id: 'cust-4',
    name: 'Tech Innovators LLC',
    phone: '555-0204',
    email: 'info@techinnovators.com',
    company: 'Tech Innovators LLC',
    status: 'VIP',
    category: 'Corporate',
    source: 'Referral',
    assignedAgent: 'user-1',
    lastContact: '2023-11-22T16:00:00Z',
    createdAt: '2021-03-10T10:00:00Z',
    updatedAt: '2023-11-22T16:00:00Z',
    interactions: [
      { id: 'cust-int-5', type: 'meeting', date: '2023-11-22T16:00:00Z', notes: 'Quarterly business review. Discussed expanding services.'},
      { id: 'cust-int-6', type: 'email', date: '2023-11-10T11:00:00Z', notes: 'Sent over contract renewal information.'}
    ],
    tags: ['enterprise', 'long-term']
  },
];
