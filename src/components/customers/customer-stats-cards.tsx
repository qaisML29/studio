import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, UserCheck, UserX, Star } from 'lucide-react';
import type { Customer } from '@/lib/types';

export default function CustomerStatsCards({ customers }: { customers: Customer[] }) {
  const totalCustomers = customers.length;
  const activeCustomers = customers.filter(c => c.status === 'Active').length;
  const inactiveCustomers = customers.filter(c => c.status === 'Inactive').length;
  const vipCustomers = customers.filter(c => c.status === 'VIP').length;

  const stats = [
    {
      title: 'Total Customers',
      value: totalCustomers.toString(),
      icon: <Users className="h-5 w-5 text-muted-foreground" />,
    },
    {
      title: 'Active Customers',
      value: activeCustomers.toString(),
      icon: <UserCheck className="h-5 w-5 text-muted-foreground" />,
    },
    {
      title: 'Inactive Customers',
      value: inactiveCustomers.toString(),
      icon: <UserX className="h-5 w-5 text-muted-foreground" />,
    },
    {
      title: 'VIP Customers',
      value: vipCustomers.toString(),
      icon: <Star className="h-5 w-5 text-muted-foreground" />,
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
