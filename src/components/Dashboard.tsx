type DashboardProps = {
  totalContacts: number;
  activeLeads: number;
  wonDeals: number;
};

export function Dashboard({ totalContacts, activeLeads, wonDeals }: DashboardProps) {
  const cards = [
    { label: 'Total contacts', value: totalContacts },
    { label: 'Active leads', value: activeLeads },
    { label: 'Won deals', value: wonDeals },
  ];

  return (
    <section className="stats-grid" aria-label="CRM metrics">
      {cards.map((card) => (
        <article key={card.label} className="stat-card">
          <p>{card.label}</p>
          <h2>{card.value}</h2>
        </article>
      ))}
    </section>
  );
}
