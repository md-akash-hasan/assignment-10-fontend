"use client";

import Link from "next/link";
import Title from "@/components/dashbordcontent/Title";
import TTicket from "@/components/dashbordcontent/TTicket";
import { authClient } from "@/lib/auth-client";
// import Getapi from "@/lib/Getapi";
import React, { useEffect, useState } from "react";
import { Ticket, Plus } from "lucide-react";
import GetClientToken from "@/lib/GetClientToken";

const MyAddedTicket = () => {
  const { data: session, isPending } = authClient.useSession();
  let user = session?.user;

  const [tickets, settickets] = useState(null);
  console.log(tickets);

  useEffect(() => {
    if (!user?.email) return;
    const fetchTickets = async () => {
      const res = await GetClientToken(`/api/allticketsemail/${user?.email}`);
      settickets(res);
    };
    fetchTickets();
  }, [user?.email]);

  return (
    <div>
      <Title title="My Added Tickets" description="All ticket here" />

      {tickets === null ? (
        <div className="flex items-center justify-center py-24 text-gray-400 text-sm">
          Loading tickets...
        </div>
      ) : tickets.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-20 px-4 mt-6 border border-dashed border-gray-200 rounded-2xl bg-gray-50/50">
          <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center mb-4">
            <Ticket size={28} className="text-indigo-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800">
            No tickets yet
          </h3>
          <p className="text-sm text-gray-500 mt-1.5 max-w-sm">
            You have not added any tickets yet. Add a new ticket and check here.
          </p>
          <Link
            href="/dashboard/vendor/addtickets"
            className="flex items-center gap-1.5 mt-5 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition"
          >
            <Plus size={16} />
            Add Ticket
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
          {tickets.map((ticket) => (
            <TTicket key={ticket._id} ticket={ticket} user={user} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyAddedTicket;
