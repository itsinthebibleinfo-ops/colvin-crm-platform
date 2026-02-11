import type { Contact } from '../lib/contactsApi';

type ContactsListProps = {
  contacts: Contact[];
  loading?: boolean;
};

export function ContactsList({ contacts, loading }: ContactsListProps) {
  if (loading) {
    return <p className="empty-state">Loading contacts…</p>;
  }

  if (!contacts.length) {
    return <p className="empty-state">No contacts yet. Create one from your import or capture flow.</p>;
  }

  return (
    <div className="table-wrap">
      <table className="crm-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Source</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => (
            <tr key={contact.id}>
              <td>{contact.full_name}</td>
              <td>{contact.email ?? '—'}</td>
              <td>{contact.phone ?? '—'}</td>
              <td>
                <span className={`pill pill-${contact.status}`}>{contact.status}</span>
              </td>
              <td>{contact.source ?? 'manual'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
