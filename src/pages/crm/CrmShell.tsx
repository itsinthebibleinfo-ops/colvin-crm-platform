import { NavLink, Outlet } from 'react-router-dom';

export function CrmShell() {
  return (
    <main className="crm-shell">
      <nav className="crm-nav" aria-label="CRM navigation">
        <NavLink to="/crm/dashboard">Dashboard</NavLink>
        <NavLink to="/crm/contacts">Contacts</NavLink>
      </nav>
      <Outlet />
    </main>
  );
}
