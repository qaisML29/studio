'use client';
import { Line, LineChart, CartesianGrid, XAxis, Tooltip, ResponsiveContainer, BarChart, Bar, YAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { mockLeads, mockCustomers } from '@/lib/mock-data';
import { subDays, format } from 'date-fns';

export default function CallMetrics() {
  
  const interactions = [...mockLeads.flatMap(l => l.interactionHistory), ...mockCustomers.flatMap(c => c.interactions)];
  
  const callInteractions = interactions.filter(i => i.type === 'call' && new Date(i.date) > subDays(new Date(), 30));

  const callsByDay = callInteractions.reduce((acc, call) => {
    const day = format(new Date(call.date), 'yyyy-MM-dd');
    acc[day] = (acc[day] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const callVolumeData = Object.entries(callsByDay)
    .map(([date, calls]) => ({ date, calls }))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
  const callsByHour: Record<string, number> = Array.from({ length: 24 }, (_, i) => i).reduce((acc, hour) => {
    const hourString = hour.toString().padStart(2, '0') + ':00';
    acc[hourString] = 0;
    return acc;
  }, {} as Record<string, number>);

  callInteractions.forEach(call => {
    const hour = new Date(call.date).getHours();
    const hourString = hour.toString().padStart(2, '0') + ':00';
    callsByHour[hourString]++;
  });

  const callDistributionData = Object.entries(callsByHour).map(([hour, calls]) => ({ hour, calls }));

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Call Volume Over Last 30 Days</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{}} className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={callVolumeData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="date" tickFormatter={(val) => format(new Date(val), 'MMM dd')} tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                <Tooltip cursor={{ stroke: 'hsl(var(--accent))' }} content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="calls" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Call Distribution by Hour of Day</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{}} className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={callDistributionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="hour" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                <YAxis />
                <Tooltip cursor={{ fill: 'hsl(var(--muted))' }} content={<ChartTooltipContent />} />
                <Bar dataKey="calls" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
