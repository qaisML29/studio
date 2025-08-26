
'use client';

import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';
import UserNav from './user-nav';
import { Bell } from 'lucide-react';
import { Button } from '../ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { mockNotifications } from '@/lib/mock-data';
import { formatDistanceToNow } from 'date-fns';

function getPathTitle(pathname: string): string {
    if (pathname.startsWith('/dashboard/users/')) {
        return 'User Details';
    }
     if (pathname.startsWith('/dashboard/users')) {
        return 'User Management';
    }
    if (pathname.startsWith('/dashboard/reports')) {
        return 'Reports & Analytics';
    }
    if (pathname.startsWith('/dashboard/leads/')) {
        return 'Lead Details';
    }
    if (pathname.startsWith('/dashboard/leads')) {
        return 'Leads';
    }
    if (pathname.startsWith('/dashboard/customers/')) {
        return 'Customer Details';
    }
    if (pathname.startsWith('/dashboard/customers')) {
        return 'Customers';
    }
    if (pathname === '/dashboard') {
        return 'Dashboard';
    }
    return 'Flash Solutions';
}

function Notifications() {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-1 right-1 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-accent/80"></span>
                    </span>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80" align="end">
                <div className="grid gap-4">
                    <div className="space-y-2">
                        <h4 className="font-medium leading-none">Notifications</h4>
                        <p className="text-sm text-muted-foreground">
                            You have {mockNotifications.filter(n => !n.read).length} unread messages.
                        </p>
                    </div>
                    <div className="grid gap-2">
                        {mockNotifications.map((notification) => (
                            <div key={notification.id} className="grid grid-cols-[25px_1fr] items-start pb-4 last:mb-0 last:pb-0">
                                <span className={`flex h-2 w-2 translate-y-1 rounded-full ${notification.read ? '' : 'bg-accent'}`} />
                                <div className="grid gap-1">
                                    <p className="text-sm font-medium">{notification.title}</p>
                                    <p className="text-sm text-muted-foreground">{notification.description}</p>
                                    <p className="text-xs text-muted-foreground">{formatDistanceToNow(new Date(notification.date), { addSuffix: true })}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    )
}

export default function AppHeader() {
  const pathname = usePathname();
  const title = getPathTitle(pathname);

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <h1 className="text-xl font-semibold">{title}</h1>
      <div className="ml-auto flex items-center gap-4">
        <Notifications />
        <UserNav />
      </div>
    </header>
  );
}
