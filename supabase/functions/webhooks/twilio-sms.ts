import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.4';

Deno.serve(async (request) => {
  const payload = await request.formData();
  const from = payload.get('From')?.toString() ?? null;
  const body = payload.get('Body')?.toString() ?? '';

  if (!from) {
    return new Response('Missing sender', { status: 400 });
  }

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
    { auth: { persistSession: false } },
  );

  const { data: contact } = await supabase
    .from('contacts')
    .select('id')
    .eq('phone', from)
    .maybeSingle();

  let contactId = contact?.id;

  if (!contactId) {
    const { data: created } = await supabase
      .from('contacts')
      .insert({
        full_name: from,
        phone: from,
        source: 'twilio',
        status: 'lead',
      })
      .select('id')
      .single();

    contactId = created.id;
  }

  await supabase.from('contact_messages').insert({
    contact_id: contactId,
    channel: 'sms',
    direction: 'inbound',
    body,
    external_id: payload.get('MessageSid')?.toString() ?? null,
  });

  return new Response('<Response></Response>', {
    status: 200,
    headers: { 'Content-Type': 'text/xml' },
  });
});
