
import { notFound } from 'next/navigation';
import { mockUsers, mockLeads, mockCustomers } from '@/lib/mock-data';
import UserProfile from '@/components/users/user-profile';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import LeadsTable from '@/components/leads/leads-table';
import CustomersTable from '@/components/customers/customers-table';
import { Activity } from 'lucide-react';
import { format } from 'date-fns';

function UserActivityLog({ user }: { user: any }) {
    // This is mock activity data
    const activity = [
        { action: 'Logged In', date: new Date().toISOString() },
        { action: 'Updated profile', date: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString() },
        { action: 'Viewed lead: Innovate Corp', date: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString() },
        { action: 'Logged out', date: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString() },
    ];
    return (
        <Card>
            <CardHeader>
                <CardTitle>Activity Log</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="relative space-y-6 pl-6 before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-border">
                    {activity.map((item, index) => (
                         <div key={index} className="relative">
                             <div className="absolute -left-[35px] top-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground">
                                 <Activity className="h-4 w-4" />
                             </div>
                             <p className="font-medium">{item.action}</p>
                             <p className="text-sm text-muted-foreground">{format(new Date(item.date), 'PPpp')}</p>
                         </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}


export default function UserDetailPage({ params }: { params: { id: string } }) {
  const user = mockUsers.find(u => u.id === params.id);
  
  if (!user) {
    notFound();
  }

  const assignedLeads = mockLeads.filter(lead => lead.assignedTo === user.id);
  const assignedCustomers = mockCustomers.filter(customer => customer.assignedAgent === user.id);
  const allUsers = mockUsers; // for the tables

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1 space-y-6">
            <UserProfile user={user} />
            <UserActivityLog user={user} />
        </div>
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Assigned Work</CardTitle>
                </CardHeader>
                <CardContent>
                     <Tabs defaultValue="leads">
                        <TabsList>
                            <TabsTrigger value="leads">Leads ({assignedLeads.length})</TabsTrigger>
                            <TabsTrigger value="customers">Customers ({assignedCustomers.length})</TabsTrigger>
                        </TabsList>
                        <TabsContent value="leads" className="mt-4">
                            <LeadsTable leads={assignedLeads} users={allUsers} />
                        </TabsContent>
                        <TabsContent value="customers" className="mt-4">
                            <CustomersTable customers={assignedCustomers} users={allUsers} />
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
