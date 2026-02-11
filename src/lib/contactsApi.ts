export type ContactStatus = 'lead' | 'customer' | 'lost';

export type Contact = {
  id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  status: ContactStatus;
  source: string | null;
};

const API_BASE = import.meta.env.VITE_API_URL ?? '/api';

export async function fetchContacts(): Promise<Contact[]> {
  const response = await fetch(`${API_BASE}/contacts`);

  if (!response.ok) {
    throw new Error(`Unable to fetch contacts (${response.status})`);
  }

  const payload = (await response.json()) as { data: Contact[] };
  return payload.data;
}
