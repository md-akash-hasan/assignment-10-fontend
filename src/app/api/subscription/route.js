import { NextResponse } from "next/server";
import { headers } from "next/headers";

import { stripe } from "../../../lib/stripe";
import { auth } from "@/lib/auth";

export async function POST() {
  try {
    const headersList = await headers();
    const origin = headersList.get("origin");

    const usersession = await auth.api.getSession({
      headers: await headers(),
    });
    const user = usersession?.user;
    console.log(user);
    // Create Checkout Sessions from body params.
    const session = await stripe.checkout.sessions.create({
      customer_email: user?.email,
      line_items: [
        {
          // Provide the exact Price ID (for example, price_1234) of the product you want to sell
          price: "price_1TlKTO3sBl8ZzQVjsBdZ9c8s",
          quantity: 1,
        },
      ],
      metadata: {
        priceId: "price_1TlKTO3sBl8ZzQVjsBdZ9c8s",
        userId: String(user?.id ?? ""),
        userEmail: user?.email,
      },
      mode: "subscription",
      success_url: `${origin}/dashboard/vendor/premiumplan/success?session_id={CHECKOUT_SESSION_ID}`,
    });
    return NextResponse.redirect(session.url, 303);
  } catch (err) {
    return NextResponse.json(
      { error: err.message },
      { status: err.statusCode || 500 },
    );
  }
}
