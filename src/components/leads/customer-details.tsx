import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import type { Lead, User } from '@/lib/types';
import { Mail, Phone, Briefcase } from 'lucide-react';

export default function CustomerDetails({ lead, user }: { lead: Lead; user: User }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between">
        <div>
          <CardTitle className="text-2xl">{lead.name}</CardTitle>
          <CardDescription>{lead.company}</CardDescription>
        </div>
        <Badge variant={lead.status === 'Converted' ? 'default' : 'secondary'} className="capitalize">{lead.status}</Badge>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="space-y-2">
            <h3 className="font-semibold">Contact Information</h3>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>{lead.email}</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>{lead.phone}</span>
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
