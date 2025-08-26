
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import type { User } from '@/lib/types';
import { Mail, Phone, Briefcase, Building, Calendar, ShieldCheck, UserCheck } from 'lucide-react';
import { format } from 'date-fns';

export default function UserProfile({ user }: { user: User }) {
  const getStatusBadgeVariant = (status: User['status']) => {
    switch (status) {
      case 'Active': return 'default';
      case 'Inactive': return 'secondary';
      case 'Suspended': return 'destructive';
      default: return 'secondary';
    }
  }

  return (
    <Card>
      <CardHeader className="text-center">
        <Avatar className="h-24 w-24 mx-auto mb-4">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <CardTitle className="text-2xl">{user.name}</CardTitle>
        <CardDescription>{user.position}</CardDescription>
        <div className="flex justify-center gap-2 pt-2">
           <Badge variant={getStatusBadgeVariant(user.status)} className="capitalize">{user.status}</Badge>
           <Badge variant="outline" className="capitalize">{user.role}</Badge>
        </div>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contact Information</h3>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>{user.email}</span>
            </div>
            {user.phone && 
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>{user.phone}</span>
              </div>
            }
        </div>
        <div className="space-y-4">
             <h3 className="font-semibold text-lg">Employment Details</h3>
             <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <Building className="h-4 w-4" />
                <span>Department: <Badge variant="secondary">{user.department}</Badge></span>
            </div>
             <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <Briefcase className="h-4 w-4" />
                <span>Position: {user.position}</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>Hire Date: {format(new Date(user.hireDate), 'PPP')}</span>
            </div>
        </div>
         <div className="space-y-4">
             <h3 className="font-semibold text-lg">System Access</h3>
             <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <ShieldCheck className="h-4 w-4" />
                <span>Role: <Badge variant="outline" className="capitalize">{user.role}</Badge></span>
            </div>
             <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <UserCheck className="h-4 w-4" />
                <span>Status: <Badge variant={getStatusBadgeVariant(user.status)} className="capitalize">{user.status}</Badge></span>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>Last Login: {format(new Date(user.lastLogin), 'PPpp')}</span>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
