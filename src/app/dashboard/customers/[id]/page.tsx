import { notFound } from 'next/navigation';
import { mockCustomers, mockUsers } from '@/lib/mock-data';
import CustomerProfile from '@/components/customers/customer-profile';
import CustomerInteractionHistory from '@/components/customers/customer-interaction-history';

export default function CustomerDetailPage({ params }: { params: { id: string } }) {
  const customer = mockCustomers.find(c => c.id === params.id);
  const assignedUser = mockUsers.find(u => u.id === customer?.assignedAgent);

  if (!customer || !assignedUser) {
    notFound();
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <CustomerProfile customer={customer} user={assignedUser} />
      </div>
      <div className="space-y-6">
        <CustomerInteractionHistory interactions={customer.interactions} />
      </div>
    </div>
  );
}
