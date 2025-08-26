import type { User, Lead, Notification, EmployeePerformance } from './types';

export const mockUser: User = {
  id: 'user-1',
  name: 'Alex Doe',
  email: 'alex.doe@flashsolutions.com',
  avatar: 'https://i.pravatar.cc/150?u=alexdoe',
  role: 'admin',
  phone: '555-123-4567',
  isActive: true,
};

export const mockUsers: User[] = [
  mockUser,
  {
    id: 'user-2',
    name: 'Jane Smith',
    email: 'jane.smith@flashsolutions.com',
    avatar: 'https://i.pravatar.cc/150?u=janesmith',
    role: 'employee',
    isActive: true,
  },
  {
    id: 'user-3',
    name: 'Peter Jones',
    email: 'peter.jones@flashsolutions.com',
    avatar: 'https://i.pravatar.cc/150?u=peterjones',
    role: 'employee',
    isActive: true,
  },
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
