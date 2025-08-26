import CustomerStatsCards from '@/components/customers/customer-stats-cards';
import CustomerDistributionChart from '@/components/customers/customer-distribution-chart';
import RecentActivity from '@/components/customers/recent-activity';
import CustomersTable from '@/components/customers/customers-table';
import { mockCustomers, mockUsers } from '@/lib/mock-data';

export default function CustomersPage() {
  return (
    <div className="grid gap-6">
      <CustomerStatsCards customers={mockCustomers} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <CustomerDistributionChart customers={mockCustomers} />
        <RecentActivity customers={mockCustomers} />
      </div>
      <CustomersTable customers={mockCustomers} users={mockUsers} />
    </div>
  );
}
