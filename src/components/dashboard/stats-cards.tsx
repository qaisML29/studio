import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Activity, Users, DollarSign } from 'lucide-react';

export default function StatsCards() {
  const stats = [
    {
      title: 'Total Leads',
      value: '1,257',
      change: '+15.2%',
      icon: <Users className="h-5 w-5 text-muted-foreground" />,
    },
    {
      title: 'Conversion Rate',
      value: '54.2%',
      change: '+2.1%',
      icon: <Activity className="h-5 w-5 text-muted-foreground" />,
    },
    {
      title: 'New Leads (Today)',
      value: '42',
      change: '-5.4%',
      isNegative: true,
      icon: <Briefcase className="h-5 w-5 text-muted-foreground" />,
    },
    {
      title: 'Revenue (Month)',
      value: '$24,520',
      change: '+8.9%',
      icon: <DollarSign className="h-5 w-5 text-muted-foreground" />,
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
            <p className={`text-xs ${stat.isNegative ? 'text-destructive' : 'text-muted-foreground'}`}>{stat.change} from last month</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
