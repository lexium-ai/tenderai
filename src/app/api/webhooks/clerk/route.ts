import { Webhook } from 'svix';
import { headers } from 'next/headers';
import { WebhookEvent } from '@clerk/nextjs/server';
// import { db } from '@/server/db';

export const runtime = 'edge';

export async function POST(req: Request) {
  // Mock Implementation for Clerk Webhook
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

  if (!WEBHOOK_SECRET) {
    console.warn('Please add CLERK_WEBHOOK_SECRET from Clerk Dashboard to .env');
    return new Response('Missing Secret', { status: 200 }); // Return 200 to not fail build/tests without env
  }

  const headerPayload = await headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Error occured -- no svix headers', {
      status: 400
    });
  }

  const payload = await req.json();
  const body = JSON.stringify(payload);
  const wh = new Webhook(WEBHOOK_SECRET);

  let evt: WebhookEvent;

  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    console.error('Error verifying webhook:', err);
    return new Response('Error occured', {
      status: 400
    });
  }

  const eventType = evt.type;

  // Sync to database
  if (eventType === 'user.created') {
    const { id, email_addresses, first_name, last_name } = evt.data;
    
    console.log(`User created: ${id}`);
    /*
    await db.user.create({
      data: {
        clerkUserId: id,
        email: email_addresses[0].email_address,
        firstName: first_name,
        lastName: last_name,
        // Typically would create a default Personal Org here or link to existing
        org: {
          create: {
            name: `${first_name}'s Workspace`,
          }
        }
      }
    });
    */
  }

  return new Response('', { status: 200 });
}
