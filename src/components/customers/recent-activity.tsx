import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatDistanceToNow } from 'date-fns';
import type { Customer } from '@/lib/types';

export default function RecentActivity({ customers }: { customers: Customer[] }) {
  const recentActivities = customers
    .flatMap(c => c.interactions.map(i => ({ ...i, customerName: c.name, customerAvatar: `https://i.pravatar.cc/150?u=${c.id}` })))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Customer Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="flex items-start">
              <Avatar className="h-10 w-10">
                <AvatarImage src={activity.customerAvatar} alt={activity.customerName} data-ai-hint="customer avatar" />
                <AvatarFallback>{activity.customerName.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none">{activity.customerName}</p>
                <p className="text-sm text-muted-foreground">{activity.notes}</p>
                <p className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(activity.date), { addSuffix: true })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
