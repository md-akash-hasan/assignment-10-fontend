"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Title from "@/components/dashbordcontent/Title";
import GetClientToken from "@/lib/GetClientToken";
import MMiyotationApiClient from "@/lib/MMiyotationApiClient";

export default function ManageTickets() {
  const router = useRouter();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingId, setLoadingId] = useState(null);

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

  const isPastDeparture = (departureDate) => {
    return new Date(departureDate) < new Date();
  };

  const updateStatus = async (id, status) => {
    setLoadingId(id);
    try {
      let res = await MMiyotationApiClient(
        `/api/alltickets/admin/${id}`,
        "PATCH",
        { status },
      );

      if (!res || !res.modifiedCount) {
        toast.error("Status update failed!");
        return;
      }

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

  const getStatusStyle = (status) => {
    switch (status) {
      case "approved":
        return "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-300 dark:ring-emerald-700";
      case "rejected":
        return "bg-red-100 text-red-700 ring-1 ring-red-200 dark:bg-red-900/40 dark:text-red-300 dark:ring-red-700";
      default:
        return "bg-amber-100 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-900/40 dark:text-amber-300 dark:ring-amber-700";
    }
  };

  return (
    <div className="space-y-6 p-4 sm:p-6 mx-auto w-full">
      {/* Header */}
      <Title
        title="Manage Tickets"
        description={`Total Tickets: ${tickets.length}`}
      />

      {/* Loading State */}
      {loading ? (
        <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed bg-gray-50 dark:bg-gray-800/50 dark:border-gray-700">
          <p className="text-lg text-gray-500 dark:text-gray-400 animate-pulse">
            Loading tickets...
          </p>
        </div>
      ) : !tickets.length ? (
        /* Empty State */
        <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/50">
          <p className="text-lg text-gray-500 dark:text-gray-400">
            No vendor tickets found.
          </p>
        </div>
      ) : (
        <>
          {/* ===== MOBILE CARD VIEW ===== */}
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
                  className={`overflow-hidden rounded-2xl border bg-white shadow-md transition-all hover:shadow-lg
                    dark:bg-gray-900 dark:shadow-black/30 dark:hover:shadow-black/50
                    ${
                      isExpired
                        ? "border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/60"
                        : "border-gray-200 dark:border-gray-700"
                    }`}
                >
                  {/* Card Image */}
                  <div className="relative h-44 w-full bg-gray-100 dark:bg-gray-800">
                    <img
                      src={ticket.image}
                      alt={ticket.title}
                      className="h-full w-full object-cover"
                    />
                    <span
                      className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(ticket.status)}`}
                    >
                      {ticket.status}
                    </span>
                    {isExpired && (
                      <span className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white dark:bg-red-600">
                        Expired
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-4">
                    <h3 className="line-clamp-2 text-base font-bold text-gray-900 dark:text-gray-100">
                      {ticket.title}
                    </h3>

                    <p className="mt-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                      {ticket.from}{" "}
                      <span className="text-blue-500 dark:text-blue-400">
                        →
                      </span>{" "}
                      {ticket.to}
                    </p>

                    <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                      <div className="rounded-xl bg-gray-50 p-2.5 border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
                        <p className="text-[11px] text-gray-400 dark:text-gray-500 uppercase">
                          Price
                        </p>
                        <p className="text-base font-bold text-emerald-600 dark:text-emerald-400">
                          ৳{ticket.price}
                        </p>
                      </div>
                      <div className="rounded-xl bg-gray-50 p-2.5 border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
                        <p className="text-[11px] text-gray-400 dark:text-gray-500 uppercase">
                          Quantity
                        </p>
                        <p className="font-mono font-semibold text-gray-800 dark:text-gray-200">
                          {ticket.present_quantity}
                          <span className="text-gray-400 dark:text-gray-500">
                            /{ticket.quantity}
                          </span>
                        </p>
                      </div>
                      <div className="rounded-xl bg-gray-50 p-2.5 border border-gray-100 dark:bg-gray-800 dark:border-gray-700">
                        <p className="text-[11px] text-gray-400 dark:text-gray-500 uppercase">
                          Departure
                        </p>
                        <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 truncate">
                          {new Date(ticket.departureDate).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                            },
                          )}
                        </p>
                        <p className="text-[10px] text-gray-500 dark:text-gray-400">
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

                    <div className="mt-3 rounded-xl border border-gray-100 bg-gray-50/50 p-2.5 dark:border-gray-700 dark:bg-gray-800/50">
                      <p className="text-[11px] text-gray-400 dark:text-gray-500 uppercase">
                        Vendor
                      </p>
                      <p className="text-xs font-semibold text-gray-800 dark:text-gray-200 truncate">
                        {ticket.vendorName}
                      </p>
                      <p className="truncate text-[11px] text-gray-500 dark:text-gray-400">
                        {ticket.vendorEmail}
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-4 flex gap-2">
                      <button
                        disabled={!canModify || loadingId === ticket._id}
                        onClick={() => updateStatus(ticket._id, "approved")}
                        className="flex-1 rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white transition-all
                          hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40
                          dark:bg-emerald-700 dark:hover:bg-emerald-600"
                      >
                        {loadingId === ticket._id ? "Loading..." : "Approve"}
                      </button>
                      <button
                        disabled={!canModify || loadingId === ticket._id}
                        onClick={() => updateStatus(ticket._id, "rejected")}
                        className="flex-1 rounded-xl bg-red-600 py-2.5 text-xs font-bold text-white transition-all
                          hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40
                          dark:bg-red-700 dark:hover:bg-red-600"
                      >
                        {loadingId === ticket._id ? "Loading..." : "Reject"}
                      </button>
                    </div>

                    {isExpired && (
                      <p className="mt-2 text-center text-xs font-medium text-red-500 dark:text-red-400">
                        Cannot modify - Date passed
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* ===== DESKTOP TABLE VIEW ===== */}
          <div
            className="hidden overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl shadow-gray-100/40 md:block
            dark:border-gray-700 dark:bg-gray-900 dark:shadow-black/30"
          >
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 text-sm table-fixed dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-800">
                  <tr>
                    {[
                      "Image",
                      "Title",
                      "Route",
                      "Price",
                      "Qty",
                      "Departure",
                      "Vendor",
                      "Status",
                      "Actions",
                    ].map((heading) => (
                      <th
                        key={heading}
                        className={`px-4 py-4 text-left font-semibold text-gray-600 dark:text-gray-300
                          ${heading === "Actions" ? "text-center" : ""}
                          ${heading === "Image" ? "w-[90px]" : ""}
                          ${heading === "Title" ? "w-[180px]" : ""}
                          ${heading === "Route" ? "w-[140px]" : ""}
                          ${heading === "Price" ? "w-[90px]" : ""}
                          ${heading === "Qty" ? "w-[90px]" : ""}
                          ${heading === "Departure" ? "w-[140px]" : ""}
                          ${heading === "Vendor" ? "w-[150px]" : ""}
                          ${heading === "Status" ? "w-[100px]" : ""}
                          ${heading === "Actions" ? "w-[170px]" : ""}
                        `}
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100 bg-white dark:divide-gray-800 dark:bg-gray-900">
                  {tickets.map((ticket) => {
                    const isExpired = isPastDeparture(ticket.departureDate);
                    const canModify =
                      !isExpired &&
                      ticket.status !== "approved" &&
                      ticket.status !== "rejected";

                    return (
                      <tr
                        key={ticket._id}
                        className={`group transition-all
                          hover:bg-gray-50/60 dark:hover:bg-gray-800/60
                          ${isExpired ? "bg-gray-50/40 dark:bg-gray-800/20" : ""}
                        `}
                      >
                        {/* Image */}
                        <td className="px-4 py-4">
                          <div className="h-11 w-16 overflow-hidden rounded-lg border border-gray-200 bg-gray-50 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                            <img
                              src={ticket.image}
                              alt={ticket.title}
                              className="h-full w-full object-cover transition-transform group-hover:scale-105"
                            />
                          </div>
                        </td>

                        {/* Title */}
                        <td className="px-4 py-4">
                          <div className="line-clamp-2 font-semibold text-gray-900 dark:text-gray-100 pr-2">
                            {ticket.title}
                          </div>
                        </td>

                        {/* Route */}
                        <td className="px-4 py-4">
                          <div className="font-medium text-gray-700 dark:text-gray-300 truncate">
                            <span className="line-clamp-1">{ticket.from}</span>{" "}
                            <span className="text-blue-500 dark:text-blue-400">
                              →
                            </span>{" "}
                            {ticket.to}
                          </div>
                        </td>

                        {/* Price */}
                        <td className="px-4 py-4">
                          <div className="text-base font-bold text-emerald-600 dark:text-emerald-400">
                            ৳{ticket.price}
                          </div>
                        </td>

                        {/* Quantity */}
                        <td className="px-4 py-4">
                          <div className="font-mono text-xs">
                            <span className="font-bold text-gray-800 dark:text-gray-200">
                              {ticket.present_quantity}
                            </span>
                            <span className="text-gray-400 dark:text-gray-500">
                              /{ticket.quantity}
                            </span>
                          </div>
                        </td>

                        {/* Departure */}
                        <td className="px-4 py-4 text-xs text-gray-600 dark:text-gray-400">
                          <span className="font-semibold text-gray-700 dark:text-gray-300">
                            {new Date(ticket.departureDate).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              },
                            )}
                          </span>
                          <div className="text-gray-400 dark:text-gray-500 mt-0.5">
                            {new Date(ticket.departureDate).toLocaleTimeString(
                              [],
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                              },
                            )}
                          </div>
                          {isExpired && (
                            <span className="mt-1 inline-block text-[10px] font-bold text-red-500 dark:text-red-400 uppercase">
                              Expired
                            </span>
                          )}
                        </td>

                        {/* Vendor */}
                        <td className="px-4 py-4">
                          <div className="text-xs font-semibold text-gray-800 dark:text-gray-200 truncate">
                            {ticket.vendorName}
                          </div>
                          <div className="truncate text-[11px] text-gray-400 dark:text-gray-500 mt-0.5">
                            {ticket.vendorEmail}
                          </div>
                        </td>

                        {/* Status Badge */}
                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold capitalize ${getStatusStyle(ticket.status)}`}
                          >
                            {ticket.status}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="px-4 py-4 text-center">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              disabled={!canModify || loadingId === ticket._id}
                              onClick={() =>
                                updateStatus(ticket._id, "approved")
                              }
                              className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white transition-all
                                hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40
                                dark:bg-emerald-700 dark:hover:bg-emerald-600"
                            >
                              Approve
                            </button>
                            <button
                              disabled={!canModify || loadingId === ticket._id}
                              onClick={() =>
                                updateStatus(ticket._id, "rejected")
                              }
                              className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white transition-all
                                hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40
                                dark:bg-red-700 dark:hover:bg-red-600"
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

      <p className="mt-4 text-center text-xs text-gray-400 dark:text-gray-500 font-medium">
        Tickets with past departure dates cannot be approved or rejected.
      </p>
    </div>
  );
}
