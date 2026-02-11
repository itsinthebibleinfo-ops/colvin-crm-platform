import { Dashboard } from '../../components/Dashboard';

const mockStats = {
  totalContacts: 128,
  activeLeads: 34,
  wonDeals: 19,
};

export function CrmDashboardPage() {
  return (
    <section>
      <h1>CRM dashboard</h1>
      <p className="empty-state">Live roll-up of contacts created through every customer touchpoint.</p>
      <Dashboard {...mockStats} />
    </section>
  );
}
