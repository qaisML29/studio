import LeadsTable from '@/components/leads/leads-table';
import { mockLeads, mockUsers } from '@/lib/mock-data';

export default function LeadsPage() {
  return (
    <div>
      <LeadsTable leads={mockLeads} users={mockUsers} />
    </div>
  );
}
