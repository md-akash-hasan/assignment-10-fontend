import Reqticketcard from "@/components/dashbordcontent/Reqticketcard";
import Title from "@/components/dashbordcontent/Title";
import { auth } from "@/lib/auth";
import Getapi from "@/lib/Getapi";
import { headers } from "next/headers";
import { Inbox } from "lucide-react";

const RequestBooking = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const res = await Getapi(`/api/bookingticket/vendor/${session?.user?.email}`);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <Title
        title="Requested Bookings"
        description="Review and manage pending booking requests from customers"
      />

      {!res || res.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-20 mt-6 bg-white rounded-2xl border border-dashed border-gray-200">
          <div className="w-14 h-14 rounded-full bg-[#6ac045]/10 flex items-center justify-center mb-4">
            <Inbox size={26} className="text-[#6ac045]" />
          </div>
          <p className="text-gray-700 font-semibold">No booking requests yet</p>
          <p className="text-sm text-gray-400 mt-1">
            New requests from customers will appear here
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
          {res.map((reqticket) => (
            <Reqticketcard key={reqticket._id} reqticket={reqticket} />
          ))}
        </div>
      )}
    </div>
  );
};

export default RequestBooking;
