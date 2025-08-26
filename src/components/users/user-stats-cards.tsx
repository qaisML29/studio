
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, UserCheck, UserX, UserCog } from 'lucide-react';
import type { User } from '@/lib/types';

export default function UserStatsCards({ users }: { users: User[] }) {
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === 'Active').length;
  const inactiveUsers = users.filter(u => u.status === 'Inactive').length;
  const adminUsers = users.filter(u => u.role === 'admin').length;

  const stats = [
    {
      title: 'Total Users',
      value: totalUsers.toString(),
      icon: <Users className="h-5 w-5 text-muted-foreground" />,
    },
    {
      title: 'Active Users',
      value: activeUsers.toString(),
      icon: <UserCheck className="h-5 w-5 text-muted-foreground" />,
    },
    {
      title: 'Inactive Users',
      value: inactiveUsers.toString(),
      icon: <UserX className="h-5 w-5 text-muted-foreground" />,
    },
    {
      title: 'Admins',
      value: adminUsers.toString(),
      icon: <UserCog className="h-5 w-5 text-muted-foreground" />,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
