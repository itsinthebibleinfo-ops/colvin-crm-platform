import Stripe from 'https://esm.sh/stripe@16.8.0';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.4';

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') ?? '', {
  apiVersion: '2024-06-20',
});

Deno.serve(async (request) => {
  const signature = request.headers.get('stripe-signature');
  const webhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET') ?? '';
  const body = await request.text();

  if (!signature) {
    return Response.json({ error: 'Missing Stripe signature' }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = await stripe.webhooks.constructEventAsync(body, signature, webhookSecret);
  } catch (error) {
    return Response.json({ error: `Webhook signature error: ${(error as Error).message}` }, { status: 400 });
  }

  if (event.type === 'customer.created') {
    const customer = event.data.object as Stripe.Customer;
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      { auth: { persistSession: false } },
    );

    await supabase.from('contacts').upsert({
      email: customer.email,
      full_name: customer.name ?? customer.email ?? 'Stripe customer',
      source: 'stripe',
      status: 'lead',
      external_id: customer.id,
    });
  }

  return Response.json({ received: true });
});
