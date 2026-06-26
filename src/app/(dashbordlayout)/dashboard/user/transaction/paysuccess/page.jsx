import mutationApi from "@/lib/miyotationapi";
import { stripe } from "@/lib/stripe";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function Success({ searchParams }) {
  const { session_id } = await searchParams;

  if (!session_id) {
    throw new Error("Please provide a valid session_id (`cs_test_...`)");
  }

  const session = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ["line_items", "payment_intent"],
  });
  console.log(session);

  const { status, metadata } = session;
  const customerEmail = session.customer_details?.email ?? "your email";

  if (status === "open") {
    redirect("/");
  }
  const transjisoionid = session?.payment_intent.id;
  const paymentdate = new Date();

  if (status === "complete") {
    console.log(metadata);
    let res = await mutationApi("/api/payment/ticket", "POST", {
      ...metadata,
      transjisoionid,
      paymentdate,
    });
    console.log(res);

    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-10 text-center shadow-md">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <svg
              className="h-8 w-8 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <h1 className="mb-2 text-2xl font-bold text-gray-800">
            Payment Successful!
          </h1>
          <p className="mb-6 text-sm text-gray-500">
            Thank you for your subscription. Your order has been confirmed.
          </p>

          <div className="mb-6 rounded-xl bg-gray-50 px-5 py-4 text-left">
            <p className="mb-1 text-xs text-gray-400">Confirmation sent to</p>
            <p className="text-sm font-medium text-gray-700">{customerEmail}</p>
          </div>

          <p className="text-xs text-gray-400">
            Have questions?{" "}
            <a
              href="mailto:orders@example.com"
              className="font-medium text-amber-600 hover:underline"
            >
              orders@example.com
            </a>
          </p>

          <Link
            href="/"
            className="mt-6 inline-block w-full rounded-xl bg-amber-600 py-2.5 text-sm font-medium text-white transition-colors hover:bg-amber-700"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  // fallback for expired / other status
  redirect("/");
}
