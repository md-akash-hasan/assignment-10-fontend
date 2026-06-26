import BookingTicketCard from "@/components/dashbordcontent/BookingTicketCard";
import { auth } from "@/lib/auth";
import Getapi from "@/lib/Getapi";
import { headers } from "next/headers";
import { Inbox } from "lucide-react";
import Title from "@/components/dashbordcontent/Title";
import Link from "next/link";

const BookedTicket = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const user = session?.user;
  const res = await Getapi(`/api/Bookingtickets/${user?.email}`);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      {/* Title Component */}
      <Title
        title="My Booked Tickets"
        description="Track the status of tickets you've booked and complete payment once approved"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {!res || res.length === 0 ? (
          /* Empty State Container */
          <div className="flex flex-col items-center justify-center text-center py-20 bg-white dark:bg-gray-900 rounded-2xl border border-dashed border-gray-200 dark:border-gray-800 shadow-sm transition-colors duration-300">
            <div className="w-14 h-14 rounded-full bg-[#6ac045]/10 dark:bg-[#6ac045]/20 flex items-center justify-center mb-4">
              <Inbox size={26} className="text-[#6ac045] dark:text-[#7ae053]" />
            </div>

            <p className="text-gray-700 dark:text-gray-200 font-bold text-lg">
              No booking requests yet
            </p>

            <p className="text-sm text-gray-400 dark:text-gray-500 mt-1 max-w-xs">
              New requests from customers will appear here
            </p>

            <p className="text-sm text-gray-400 dark:text-gray-500 mt-3 font-medium">
              Please{" "}
              <Link
                href="/tickets"
                className="text-[#6ac045] dark:text-[#7ae053] hover:underline font-bold transition-all"
              >
                Add ticket
              </Link>
            </p>
          </div>
        ) : (
          /* Ticket Grid Layout */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {res.map((book) => (
              <BookingTicketCard key={book._id} book={book} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookedTicket;
