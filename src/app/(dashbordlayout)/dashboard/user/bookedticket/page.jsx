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
    <div>
      <Title
        title="My Booked Tickets"
        description="Track the status of tickets you've booked and complete payment once approved"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {!res || res.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
            <div className="w-14 h-14 rounded-full bg-[#6ac045]/10 flex items-center justify-center mb-4">
              <Inbox size={26} className="text-[#6ac045]" />
            </div>
            <p className="text-gray-700 font-semibold">
              No booking requests yet
            </p>
            <p className="text-sm text-gray-400 mt-1">
              New requests from customers will appear here
            </p>

            <p className="text-sm text-gray-400 mt-1">
              Please{" "}
              <Link href={`/tickets`} className="text-[#6ac045]">
                Add ticket
              </Link>
            </p>
          </div>
        ) : (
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
