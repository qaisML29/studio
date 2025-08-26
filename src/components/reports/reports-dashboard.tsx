'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Download, Calendar as CalendarIcon } from 'lucide-react';
import { DateRange } from 'react-day-picker';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AgentPerformance from './agent-performance';
import LeadConversion from './lead-conversion';
import CallMetrics from './call-metrics';

function ReportFilters() {
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: new Date(2023, 10, 1),
    to: new Date(),
  });

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center">
      <div className="flex flex-1 flex-col gap-4 md:flex-row md:gap-2">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              id="date"
              variant={'outline'}
              className={cn(
                'w-full md:w-[300px] justify-start text-left font-normal',
                !date && 'text-muted-foreground'
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date?.from ? (
                date.to ? (
                  <>
                    {format(date.from, 'LLL dd, y')} - {format(date.to, 'LLL dd, y')}
                  </>
                ) : (
                  format(date.from, 'LLL dd, y')
                )
              ) : (
                <span>Pick a date</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              initialFocus
              mode="range"
              defaultMonth={date?.from}
              selected={date}
              onSelect={setDate}
              numberOfMonths={2}
            />
          </PopoverContent>
        </Popover>
        <Select>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Filter by Agent" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Agents</SelectItem>
            <SelectItem value="user-2">Jane Smith</SelectItem>
            <SelectItem value="user-3">Peter Jones</SelectItem>
            <SelectItem value="user-4">Sam Wilson</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export PDF
        </Button>
        <Button>Apply Filters</Button>
      </div>
    </div>
  );
}

export default function ReportsDashboard() {
  return (
    <div className="space-y-6">
      <ReportFilters />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Calls</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">1,234</p>
            <p className="text-xs text-muted-foreground">+10% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">12.5%</p>
            <p className="text-xs text-muted-foreground">+1.2% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Active Leads</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">89</p>
            <p className="text-xs text-muted-foreground">-5 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Avg. Call Duration</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">4m 32s</p>
            <p className="text-xs text-muted-foreground">+15s from last month</p>
          </CardContent>
        </Card>
      </div>
      <Tabs defaultValue="agent-performance">
        <TabsList>
          <TabsTrigger value="agent-performance">Agent Performance</TabsTrigger>
          <TabsTrigger value="lead-conversion">Lead Conversion</TabsTrigger>
          <TabsTrigger value="call-metrics">Call Metrics</TabsTrigger>
        </TabsList>
        <TabsContent value="agent-performance" className="mt-4">
          <AgentPerformance />
        </TabsContent>
        <TabsContent value="lead-conversion" className="mt-4">
            <LeadConversion />
        </TabsContent>
        <TabsContent value="call-metrics" className="mt-4">
            <CallMetrics />
        </TabsContent>
      </Tabs>
    </div>
  );
}
