import { useEffect, useState } from 'react';
import { ContactsList } from '../../components/ContactsList';
import { fetchContacts, type Contact } from '../../lib/contactsApi';

export function CrmContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchContacts()
      .then((data) => setContacts(data))
      .catch((reason: Error) => setError(reason.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <h1>Contacts</h1>
      <p className="empty-state">Unified records from forms, billing, and SMS conversations.</p>
      {error ? <p className="empty-state">{error}</p> : <ContactsList contacts={contacts} loading={loading} />}
    </section>
  );
}
