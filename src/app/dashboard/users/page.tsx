
import UserStatsCards from '@/components/users/user-stats-cards';
import UsersTable from '@/components/users/users-table';
import { mockUsers } from '@/lib/mock-data';

export default function UsersPage() {
  return (
    <div className="grid gap-6">
      <UserStatsCards users={mockUsers} />
      <UsersTable users={mockUsers} />
    </div>
  );
}
