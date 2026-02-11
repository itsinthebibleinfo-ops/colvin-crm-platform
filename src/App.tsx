import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CrmDashboardPage } from './pages/crm/CrmDashboardPage';
import { CrmContactsPage } from './pages/crm/CrmContactsPage';
import { CrmShell } from './pages/crm/CrmShell';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<CrmShell />}>
          <Route path="/crm/dashboard" element={<CrmDashboardPage />} />
          <Route path="/crm/contacts" element={<CrmContactsPage />} />
        </Route>
        <Route path="*" element={<Navigate replace to="/crm/dashboard" />} />
      </Routes>
    </BrowserRouter>
  );
}
