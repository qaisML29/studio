import { mockEmployeePerformance, mockLeads, mockLeadsOverTime, mockUsers } from '@/lib/mock-data';
import StatsCards from '@/components/dashboard/stats-cards';
import PerformanceChart from '@/components/dashboard/performance-chart';
import LeadsOverTimeChart from '@/components/dashboard/leads-over-time-chart';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function DashboardPage() {
  const recentLeads = mockLeads.slice(0, 5);

  return (
    <div className="grid gap-6">
      <StatsCards />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <PerformanceChart data={mockEmployeePerformance} />
        <LeadsOverTimeChart data={mockLeadsOverTime} />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Leads</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Assigned To</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentLeads.map((lead) => (
                  <TableRow key={lead.id}>
                    <TableCell className="font-medium">{lead.company}</TableCell>
                    <TableCell>
                      <Badge variant={lead.status === 'Converted' ? 'default' : 'secondary'} className="capitalize">{lead.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                         <Avatar className="h-6 w-6">
                           <AvatarImage src={mockUsers.find(u => u.id === lead.assignedTo)?.avatar} data-ai-hint="employee avatar" />
                           <AvatarFallback>A</AvatarFallback>
                         </Avatar>
                         <span>{mockUsers.find(e => e.id === lead.assignedTo)?.name || 'N/A'}</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Top Employees</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[...mockEmployeePerformance].sort((a,b) => b.revenue - a.revenue).map((employee) => (
                <div key={employee.id} className="flex items-center">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={employee.avatar} alt={employee.name} data-ai-hint="employee avatar" />
                    <AvatarFallback>{employee.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">{employee.name}</p>
                    <p className="text-sm text-muted-foreground">{employee.leads} leads</p>
                  </div>
                  <div className="ml-auto font-medium">${employee.revenue.toLocaleString()}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
