import { NextResponse } from "next/server";
import { headers } from "next/headers";

import { stripe } from "../../../lib/stripe";
import { auth } from "@/lib/auth";

export async function POST(request) {
  try {
    const headersList = await headers();
    const origin = headersList.get("origin");

    const usersession = await auth.api.getSession({
      headers: headersList,
    });
    const user = usersession?.user;
    // console.log(user);
    // Create Checkout Sessions from body params.
    const { bookingId, ticketId, title, amount, quantity, vendorEmail } =
      await request.json();

    // const price = formdata.get("price");
    // const title = formdata.get("title");
    // const productid = formdata.get("productid");

    const session = await stripe.checkout.sessions.create({
      customer_email: user?.email,
      line_items: [
        {
          // Provide the exact Price ID (for example, price_1234) of the product you want to sell
          price_data: {
            currency: "usd",
            unit_amount: Number(amount) * 100,
            product_data: {
              name: title,
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        bookingId,
        ticketId,
        title,
        vendorEmail: String(vendorEmail),
        // quantity,
        quantity: String(quantity),
        amount: String(amount),
        userId: String(user?.id ?? ""),
        userEmail: user?.email ?? "",
      },
      mode: "payment",
      success_url: `${origin}/dashboard/user/transaction/paysuccess?session_id={CHECKOUT_SESSION_ID}`,
    });
    return NextResponse.json({ url: session.url });
  } catch (err) {
    return NextResponse.json(
      { error: err.message },
      { status: err.statusCode || 500 },
    );
  }
}
