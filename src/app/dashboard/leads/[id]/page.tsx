import { notFound } from 'next/navigation';
import { mockLeads, mockUsers } from '@/lib/mock-data';
import CustomerDetails from '@/components/leads/customer-details';
import InteractionHistory from '@/components/leads/interaction-history';
import CallSummarizer from '@/components/leads/call-summarizer';
import ReminderGenerator from '@/components/leads/reminder-generator';

export default function LeadDetailPage({ params }: { params: { id: string } }) {
  const lead = mockLeads.find(l => l.id === params.id);
  const assignedUser = mockUsers.find(u => u.id === lead?.assignedTo);

  if (!lead || !assignedUser) {
    notFound();
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <CustomerDetails lead={lead} user={assignedUser} />
        <InteractionHistory interactions={lead.interactionHistory} />
      </div>
      <div className="space-y-6">
        <CallSummarizer initialTranscript={lead.interactionHistory.find(i => i.type === 'call')?.transcript} />
        <ReminderGenerator transcriptOrSummary={lead.interactionHistory.find(i => i.type === 'call')?.transcript || ''} />
      </div>
    </div>
  );
}
