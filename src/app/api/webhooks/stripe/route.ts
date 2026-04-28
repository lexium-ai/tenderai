import { headers } from "next/headers";
import { NextResponse } from "next/server";
// import Stripe from "stripe";
// import { db } from "@/server/db";

export const runtime = 'edge';

export async function POST(req: Request) {
  // Mock Stripe Webhook Implementation
  const body = await req.text();
  const headersList = await headers();
  const signature = headersList.get("Stripe-Signature") as string;

  if (!process.env.STRIPE_WEBHOOK_SECRET) {
    console.warn("Missing STRIPE_WEBHOOK_SECRET");
    return new NextResponse("Missing Secret", { status: 200 });
  }

  try {
    // const event = stripe.webhooks.constructEvent(
    //   body,
    //   signature,
    //   process.env.STRIPE_WEBHOOK_SECRET
    // );

    // const session = event.data.object as Stripe.Checkout.Session;

    // if (event.type === "checkout.session.completed") {
    //   const subscription = await stripe.subscriptions.retrieve(
    //     session.subscription as string
    //   );

    //   if (!session?.metadata?.orgId) {
    //     return new NextResponse("Org ID is required", { status: 400 });
    //   }

    //   await db.organization.update({
    //     where: { id: session.metadata.orgId },
    //     data: {
    //       stripeCustId: subscription.customer as string,
    //       plan: "PRO", // Simplified
    //     },
    //   });
    // }

    return new NextResponse(null, { status: 200 });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    console.error("Stripe webhook error", error);
    return new NextResponse(`Webhook Error: ${msg}`, { status: 400 });
  }
}
