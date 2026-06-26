"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Title from "@/components/dashbordcontent/Title";
// import Getapi from "@/lib/Getapi";
// import mutationApi from "@/lib/miyotationapi";
import GetClientToken from "@/lib/GetClientToken";
import MMiyotationApiClient from "@/lib/MMiyotationApiClient";

export default function ManageTickets() {
  const router = useRouter();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingId, setLoadingId] = useState(null);

  // ১. ক্লায়েন্ট সাইড থেকে ডেটা ফেচ করা
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await GetClientToken("/api/alltickets/admin/collaction");
        const data = Array.isArray(res) ? res : (res?.data ?? []);
        setTickets(data);
      } catch (error) {
        toast.error("Failed to load tickets! ❌");
      } finally {
        setLoading(false);
      }
    };
    fetchTickets();
  }, []);

  // এক্সপায়ারড টিকিট চেক করার লজিক
  const isPastDeparture = (departureDate) => {
    return new Date(departureDate) < new Date();
  };

  // স্ট্যাটাস আপডেট করার ফাংশন
  const updateStatus = async (id, status) => {
    setLoadingId(id);
    try {
      let res = await MMiyotationApiClient(
        `/api/alltickets/admin/${id}`,
        "PATCH",
        {
          status,
        },
      );

      if (!res || !res.modifiedCount) {
        toast.error("Status update failed!");
        return;
      }

      // স্টেট আপডেট
      setTickets((prev) =>
        prev.map((t) => (t._id === id ? { ...t, status } : t)),
      );

      toast.success("Status updated successfully! ✅");
      router.refresh();
    } catch (err) {
      toast.error("Something went wrong. Try again. ❌");
    } finally {
      setLoadingId(null);
    }
  };

  // ডায়নামিক স্ট্যাটাস কালার স্কিম
  const getStatusStyle = (status) => {
    switch (status) {
      case "approved":
        return "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200";
      case "rejected":
        return "bg-red-100 text-red-700 ring-1 ring-red-200";
      default:
        return "bg-amber-100 text-amber-700 ring-1 ring-amber-200";
    }
  };

  return (
    <div className="space-y-6 p-4 sm:p-6  mx-auto w-full">
      {/* হেডার / টাইটেল */}
      <Title
        title="Manage Tickets"
        description={`Total Tickets: ${tickets.length}`}
      />

      {/* লোডিং স্টেট */}
      {loading ? (
        <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed bg-gray-50">
          <p className="text-lg text-gray-500 animate-pulse">
            Loading tickets...
          </p>
        </div>
      ) : !tickets.length ? (
        /* খালি স্টেট */
        <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50">
          <p className="text-lg text-gray-500">No vendor tickets found.</p>
        </div>
      ) : (
        <>
          {/* ========== MOBILE CARD VIEW (স্মার্টফোন এবং ছোট ডিভাইসের জন্য) ========== */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {tickets.map((ticket) => {
              const isExpired = isPastDeparture(ticket.departureDate);
              const canModify =
                !isExpired &&
                ticket.status !== "approved" &&
                ticket.status !== "rejected";

              return (
                <article
                  key={ticket._id}
                  className={`overflow-hidden rounded-2xl border bg-white shadow-md transition-all hover:shadow-lg ${
                    isExpired ? "border-gray-200 bg-gray-50" : "border-gray-200"
                  }`}
                >
                  <div className="relative h-44 w-full bg-gray-100">
                    <img
                      src={ticket.image}
                      alt={ticket.title}
                      className="h-full w-full object-cover"
                    />
                    <span
                      className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(
                        ticket.status,
                      )}`}
                    >
                      {ticket.status}
                    </span>
                    {isExpired && (
                      <span className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
                        Expired
                      </span>
                    )}
                  </div>

                  <div className="p-4">
                    <h3 className="line-clamp-2 text-base font-bold text-gray-900">
                      {ticket.title}
                    </h3>

                    <p className="mt-2 text-sm font-semibold text-gray-700">
                      {ticket.from} <span className="text-blue-500">→</span>{" "}
                      {ticket.to}
                    </p>

                    <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                      {/* <div className="rounded-xl bg-gray-50 p-2.5 border border-gray-100">
                        <p className="text-[11px] text-gray-400 uppercase">
                          Transport
                        </p>
                        <p className="font-semibold capitalize text-gray-800 truncate">
                          {ticket.transportType}
                        </p>
                      </div> */}
                      <div className="rounded-xl bg-gray-50 p-2.5 border border-gray-100">
                        <p className="text-[11px] text-gray-400 uppercase">
                          Price
                        </p>
                        <p className="text-base font-bold text-emerald-600">
                          ৳{ticket.price}
                        </p>
                      </div>
                      <div className="rounded-xl bg-gray-50 p-2.5 border border-gray-100">
                        <p className="text-[11px] text-gray-400 uppercase">
                          Quantity
                        </p>
                        <p className="font-mono font-semibold text-gray-800">
                          {ticket.present_quantity}
                          <span className="text-gray-400">
                            /{ticket.quantity}
                          </span>
                        </p>
                      </div>
                      <div className="rounded-xl bg-gray-50 p-2.5 border border-gray-100">
                        <p className="text-[11px] text-gray-400 uppercase">
                          Departure
                        </p>
                        <p className="text-xs font-semibold text-gray-700 truncate">
                          {new Date(ticket.departureDate).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                            },
                          )}
                        </p>
                        <p className="text-[10px] text-gray-500">
                          {new Date(ticket.departureDate).toLocaleTimeString(
                            [],
                            {
                              hour: "2-digit",
                              minute: "2-digit",
                            },
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 rounded-xl border border-gray-100 bg-gray-50/50 p-2.5">
                      <p className="text-[11px] text-gray-400 uppercase">
                        Vendor
                      </p>
                      <p className="text-xs font-semibold text-gray-800 truncate">
                        {ticket.vendorName}
                      </p>
                      <p className="truncate text-[11px] text-gray-500">
                        {ticket.vendorEmail}
                      </p>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <button
                        disabled={!canModify || loadingId === ticket._id}
                        onClick={() => updateStatus(ticket._id, "approved")}
                        className="flex-1 rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white transition-all hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {loadingId === ticket._id ? "Loading..." : "Approve"}
                      </button>
                      <button
                        disabled={!canModify || loadingId === ticket._id}
                        onClick={() => updateStatus(ticket._id, "rejected")}
                        className="flex-1 rounded-xl bg-red-600 py-2.5 text-xs font-bold text-white transition-all hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {loadingId === ticket._id ? "Loading..." : "Reject"}
                      </button>
                    </div>

                    {isExpired && (
                      <p className="mt-2 text-center text-xs font-medium text-red-500">
                        Cannot modify - Date passed
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* ========== DESKTOP TABLE VIEW (ট্যাবলেট এবং বড় স্ক্রিনের জন্য) ========== */}
          <div className="hidden overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl shadow-gray-100/40 md:block">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 text-sm table-fixed">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="w-[90px] px-4 py-4 text-left font-semibold text-gray-600">
                      Image
                    </th>
                    <th className="w-[180px] px-4 py-4 text-left font-semibold text-gray-600">
                      Title
                    </th>
                    <th className="w-[140px] px-4 py-4 text-left font-semibold text-gray-600">
                      Route
                    </th>
                    {/* <th className="w-[110px] px-4 py-4 text-left font-semibold text-gray-600">
                      Transport
                    </th> */}
                    <th className="w-[90px] px-4 py-4 text-left font-semibold text-gray-600">
                      Price
                    </th>
                    <th className="w-[90px] px-4 py-4 text-left font-semibold text-gray-600">
                      Qty
                    </th>
                    <th className="w-[140px] px-4 py-4 text-left font-semibold text-gray-600">
                      Departure
                    </th>
                    <th className="w-[150px] px-4 py-4 text-left font-semibold text-gray-600">
                      Vendor
                    </th>
                    <th className="w-[100px] px-4 py-4 text-left font-semibold text-gray-600">
                      Status
                    </th>
                    <th className="w-[170px] px-4 py-4 text-center font-semibold text-gray-600">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100 bg-white">
                  {tickets.map((ticket) => {
                    const isExpired = isPastDeparture(ticket.departureDate);
                    const canModify =
                      !isExpired &&
                      ticket.status !== "approved" &&
                      ticket.status !== "rejected";

                    return (
                      <tr
                        key={ticket._id}
                        className={`group transition-all hover:bg-gray-50/60 ${
                          isExpired ? "bg-gray-50/40" : ""
                        }`}
                      >
                        <td className="px-4 py-4">
                          <div className="h-11 w-16 overflow-hidden rounded-lg border border-gray-200 bg-gray-50 shadow-sm">
                            <img
                              src={ticket.image}
                              alt={ticket.title}
                              className="h-full w-full object-cover transition-transform group-hover:scale-105"
                            />
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <div className="line-clamp-2 font-semibold text-gray-900 pr-2">
                            {ticket.title}
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <div className="font-medium text-gray-700 truncate">
                            <span className="line-clamp-1">{ticket.from}</span>{" "}
                            → {ticket.to}
                          </div>
                        </td>

                        {/* <td className="px-4 py-4">
                          <span className="inline-block rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold capitalize text-blue-700 ring-1 ring-blue-100">
                            {ticket.transportType}
                          </span>
                        </td> */}

                        <td className="px-4 py-4">
                          <div className="text-base font-bold text-emerald-600">
                            ৳{ticket.price}
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <div className="font-mono text-xs">
                            <span className="font-bold text-gray-800">
                              {ticket.present_quantity}
                            </span>
                            <span className="text-gray-400">
                              /{ticket.quantity}
                            </span>
                          </div>
                        </td>

                        <td className="px-4 py-4 text-xs text-gray-600">
                          <span className="font-semibold">
                            {new Date(ticket.departureDate).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              },
                            )}
                          </span>
                          <div className="text-gray-400 mt-0.5">
                            {new Date(ticket.departureDate).toLocaleTimeString(
                              [],
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                              },
                            )}
                          </div>
                          {isExpired && (
                            <span className="mt-1 inline-block text-[10px] font-bold text-red-500 uppercase">
                              Expired
                            </span>
                          )}
                        </td>

                        <td className="px-4 py-4">
                          <div className="text-xs font-semibold text-gray-800 truncate">
                            {ticket.vendorName}
                          </div>
                          <div className="truncate text-[11px] text-gray-400 mt-0.5">
                            {ticket.vendorEmail}
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold capitalize ${getStatusStyle(
                              ticket.status,
                            )}`}
                          >
                            {ticket.status}
                          </span>
                        </td>

                        <td className="px-4 py-4 text-center">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              disabled={!canModify || loadingId === ticket._id}
                              onClick={() =>
                                updateStatus(ticket._id, "approved")
                              }
                              className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white transition-all hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              Approve
                            </button>
                            <button
                              disabled={!canModify || loadingId === ticket._id}
                              onClick={() =>
                                updateStatus(ticket._id, "rejected")
                              }
                              className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white transition-all hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              Reject
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      <p className="mt-4 text-center text-xs text-gray-400 font-medium">
        Tickets with past departure dates cannot be approved or rejected.
      </p>
    </div>
  );
}
