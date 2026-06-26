"use client";

import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Title from "@/components/dashbordcontent/Title";
// import Getapi from "@/lib/Getapi";
// import mutationApi from "@/lib/miyotationapi"; // আপনার আগের কোডের স্পেলিং অনুযায়ী রাখা হয়েছে
import GetClientToken from "@/lib/GetClientToken";

import MMiyotationApiClient from "@/lib/MMiyotationApiClient";

export default function AdvertiseTickets() {
  const [tickets, setTickets] = useState([]);
  console.log(tickets);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  // ১. ডাটা ফেচ করা
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await GetClientToken(`/api/adbatice/ticket`);
        const data = Array.isArray(res) ? res : (res?.data ?? []);

        // শুধুমাত্র approved টিকিটগুলো ফিল্টার করে টেবিলে দেখানো হচ্ছে
        const approvedTickets = data.filter(
          (ticket) => ticket.status === "approved",
        );
        setTickets(approvedTickets);
      } catch (error) {
        toast.error("Failed to load tickets! ❌");
      } finally {
        setLoading(false);
      }
    };
    fetchTickets();
  }, []);

  // ২. অ্যাডভার্টাইজড টিকিটের সংখ্যা গণনা করা
  const advertisedCount = tickets.filter(
    (t) => t.adbatice === true || t.adbatice === "true",
  ).length;

  // ৩. টগল হ্যান্ডেলার ফাংশন
  const handleToggleAdvertise = async (id, currentStatus) => {
    const nextStatus = !currentStatus;
    console.log(nextStatus);

    // কন্ডিশন: ৬টির বেশি টিকিট অ্যাডভার্টাইজ করা যাবে না
    if (nextStatus && advertisedCount >= 3) {
      toast.error("Maximum 3 tickets can be advertised at a time! ⚠️");
      return;
    }

    setUpdatingId(id);

    try {
      // আপনার API এন্ডপয়েন্ট অনুযায়ী PATCH/PUT রিকোয়েস্ট পাঠান
      // এখানে ধরে নেওয়া হয়েছে বডিতে adbatice ফিল্ড যাবে
      let res = await MMiyotationApiClient(`/api/adbatice/${id}`, "POST", {
        adbatice: nextStatus,
      });

      // API রেসপন্স চেক (আপনার ব্যাকএন্ড স্ট্রাকচার অনুযায়ী modifiedCount চেক করতে পারেন)
      if (res) {
        // লোকাল স্টেট আপডেট
        setTickets((prev) =>
          prev.map((t) => (t._id === id ? { ...t, adbatice: nextStatus } : t)),
        );
        toast.success(
          nextStatus
            ? "Ticket added to advertisement section! 🚀"
            : "Ticket removed from advertisement! ❌",
        );
      }
    } catch (err) {
      toast.error("Something went wrong. Try again. ❌");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full box-border">
      {/* টাইটেল এবং ডেসক্রিপশন সেকশন */}
      <Title
        title="Promote & Advertise Tickets"
        description={`Manage homepage featured slots. Active Advertisements: ${advertisedCount}/3`}
      />

      {/* লোডিং স্টেট */}
      {loading ? (
        <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed bg-gray-50">
          <p className="text-lg text-gray-500 animate-pulse">
            Loading approved tickets...
          </p>
        </div>
      ) : !tickets.length ? (
        /* খালি স্টেট */
        <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50">
          <p className="text-lg text-gray-500">
            No approved tickets available for advertisement.
          </p>
        </div>
      ) : (
        /* টেবিল ভিউ */
        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl shadow-gray-100/40">
          <div className="overflow-x-auto w-full">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="w-[90px] px-4 py-4 text-left font-semibold text-gray-600">
                    Image
                  </th>
                  <th className="min-w-[180px] px-4 py-4 text-left font-semibold text-gray-600">
                    Title
                  </th>
                  <th className="w-[150px] px-4 py-4 text-left font-semibold text-gray-600">
                    Route
                  </th>
                  <th className="w-[100px] px-4 py-4 text-left font-semibold text-gray-600">
                    Transport
                  </th>
                  <th className="w-[90px] px-4 py-4 text-left font-semibold text-gray-600">
                    Price
                  </th>
                  <th className="w-[140px] px-4 py-4 text-left font-semibold text-gray-600">
                    Departure
                  </th>
                  <th className="w-[130px] px-4 py-4 text-center font-semibold text-gray-600">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 bg-white">
                {tickets.map((ticket) => {
                  const isAdvertised =
                    ticket.adbatice === true || ticket.adbatice === "true";

                  return (
                    <tr
                      key={ticket._id}
                      className="group transition-all hover:bg-gray-50/60"
                    >
                      {/* ইমেজ */}
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="h-11 w-16 overflow-hidden rounded-lg border border-gray-200 bg-gray-50 shadow-sm">
                          <img
                            src={ticket.image}
                            alt={ticket.title}
                            className="h-full w-full object-cover transition-transform group-hover:scale-105"
                          />
                        </div>
                      </td>

                      {/* টাইটেল */}
                      <td className="px-4 py-4">
                        <div className="line-clamp-2 font-semibold text-gray-900 pr-2">
                          {ticket.title}
                        </div>
                        <div className="text-[11px] text-gray-400 mt-0.5">
                          By: {ticket.vendorName}
                        </div>
                      </td>

                      {/* রুট */}
                      <td className="px-4 py-4">
                        <div className="font-medium text-gray-700 truncate max-w-[140px]">
                          {ticket.from} → {ticket.to}
                        </div>
                      </td>

                      {/* ট্রান্সপোর্ট টাইপ */}
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="inline-block rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold capitalize text-blue-700 ring-1 ring-blue-100">
                          {ticket.transportType}
                        </span>
                      </td>

                      {/* প্রাইস */}
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="text-base font-bold text-emerald-600">
                          ৳{ticket.price}
                        </div>
                      </td>

                      {/* ডিপার্চার টাইম */}
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="font-semibold text-gray-600 block">
                          {new Date(ticket.departureDate).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            },
                          )}
                        </span>
                        <div className="text-gray-400 text-xs mt-0.5">
                          {new Date(ticket.departureDate).toLocaleTimeString(
                            [],
                            {
                              hour: "2-digit",
                              minute: "2-digit",
                            },
                          )}
                        </div>
                      </td>

                      {/* অ্যাডভার্টাইজ বাটন */}
                      <td className="px-4 py-4 whitespace-nowrap text-center">
                        <button
                          disabled={updatingId === ticket._id}
                          onClick={() =>
                            handleToggleAdvertise(ticket._id, isAdvertised)
                          }
                          className={`min-w-[110px] rounded-xl px-3 py-2 text-xs font-bold transition-all shadow-sm ${
                            isAdvertised
                              ? "bg-amber-500 text-white hover:bg-amber-600 ring-1 ring-amber-400"
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
                          } disabled:cursor-not-allowed disabled:opacity-50`}
                        >
                          {updatingId === ticket._id ? (
                            <span className="animate-pulse">Updating...</span>
                          ) : isAdvertised ? (
                            "Unadvertise ⚡"
                          ) : (
                            "Advertise 📢"
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
