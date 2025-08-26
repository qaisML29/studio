import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import type { Customer, User } from '@/lib/types';
import { Mail, Phone, Briefcase, Tag, Users, Calendar } from 'lucide-react';
import { format } from 'date-fns';

export default function CustomerProfile({ customer, user }: { customer: Customer; user: User }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between">
        <div>
          <CardTitle className="text-2xl">{customer.name}</CardTitle>
          <CardDescription>{customer.company}</CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={customer.status === 'Active' || customer.status === 'VIP' ? 'default' : 'secondary'} className="capitalize">{customer.status}</Badge>
          {customer.status === 'VIP' && <Badge variant="default" className="bg-yellow-500 text-black">VIP</Badge>}
        </div>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contact Information</h3>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>{customer.email}</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>{customer.phone}</span>
            </div>
             <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <Briefcase className="h-4 w-4" />
                <span>{customer.company}</span>
            </div>
          </div>
          <div className="space-y-4">
             <h3 className="font-semibold text-lg">Details</h3>
             <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>Category: <Badge variant="outline">{customer.category}</Badge></span>
            </div>
             <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <Tag className="h-4 w-4" />
                <div className="flex flex-wrap gap-1">
                    {customer.tags?.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                </div>
            </div>
            {customer.nextFollowUp && (
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>Next Follow-up: {format(new Date(customer.nextFollowUp), 'PPP')}</span>
              </div>
            )}
          </div>
        </div>
        <div className="space-y-2">
            <h3 className="font-semibold">Assigned To</h3>
            <div className="flex items-center gap-3">
                <Avatar className="h-9 w-9">
                    <AvatarImage src={user.avatar} alt={user.name} data-ai-hint="employee avatar" />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
