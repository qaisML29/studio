import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Interaction } from '@/lib/types';
import { Mail, Phone, Calendar, PenSquare, PlusCircle } from 'lucide-react';
import { format } from 'date-fns';

const iconMap = {
  call: <Phone className="h-5 w-5" />,
  email: <Mail className="h-5 w-5" />,
  meeting: <Calendar className="h-5 w-5" />,
  note: <PenSquare className="h-5 w-5" />
};

export default function CustomerInteractionHistory({ interactions }: { interactions: Interaction[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Interaction History</CardTitle>
      </CardHeader>
      <CardContent>
        {interactions.length > 0 ? (
          <div className="relative space-y-8 pl-6 before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-border">
            {interactions.map(interaction => (
              <div key={interaction.id} className="relative">
                <div className="absolute -left-[35px] top-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  {iconMap[interaction.type]}
                </div>
                <p className="font-medium capitalize">{interaction.type}</p>
                <p className="text-sm text-muted-foreground">{format(new Date(interaction.date), 'PPpp')}</p>
                <p className="mt-2 text-sm">{interaction.notes}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No interactions recorded yet.</p>
        )}
      </CardContent>
      <CardFooter>
          <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Log Interaction
          </Button>
      </CardFooter>
    </Card>
  );
}
