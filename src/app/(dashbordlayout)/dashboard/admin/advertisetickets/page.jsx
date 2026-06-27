"use client";

import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Title from "@/components/dashbordcontent/Title";
import GetClientToken from "@/lib/GetClientToken";
import MMiyotationApiClient from "@/lib/MMiyotationApiClient";

export default function AdvertiseTickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await GetClientToken(`/api/adbatice/ticket`);
        const data = Array.isArray(res) ? res : (res?.data ?? []);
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

  const advertisedCount = tickets.filter(
    (t) => t.adbatice === true || t.adbatice === "true",
  ).length;

  const handleToggleAdvertise = async (id, currentStatus) => {
    const nextStatus = !currentStatus;

    if (nextStatus && advertisedCount >= 3) {
      toast.error("Maximum 3 tickets can be advertised at a time! ⚠️");
      return;
    }

    setUpdatingId(id);

    try {
      let res = await MMiyotationApiClient(`/api/adbatice/${id}`, "POST", {
        adbatice: nextStatus,
      });

      if (res) {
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
      <Title
        title="Promote & Advertise Tickets"
        description={`Manage homepage featured slots. Active Advertisements: ${advertisedCount}/3`}
      />

      {/* Loading State */}
      {loading ? (
        <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed bg-gray-50 dark:bg-gray-800/50 dark:border-gray-700">
          <p className="text-lg text-gray-500 dark:text-gray-400 animate-pulse">
            Loading approved tickets...
          </p>
        </div>
      ) : !tickets.length ? (
        /* Empty State */
        <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/50">
          <p className="text-lg text-gray-500 dark:text-gray-400">
            No approved tickets available for advertisement.
          </p>
        </div>
      ) : (
        /* Table */
        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl shadow-gray-100/40 dark:border-gray-700 dark:bg-gray-900 dark:shadow-black/30">
          <div className="overflow-x-auto w-full">
            <table className="min-w-full divide-y divide-gray-200 text-sm dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  {[
                    { label: "Image", cls: "w-[90px]" },
                    { label: "Title", cls: "min-w-[180px]" },
                    { label: "Route", cls: "w-[150px]" },
                    { label: "Transport", cls: "w-[100px]" },
                    { label: "Price", cls: "w-[90px]" },
                    { label: "Departure", cls: "w-[140px]" },
                    { label: "Action", cls: "w-[130px] text-center" },
                  ].map(({ label, cls }) => (
                    <th
                      key={label}
                      className={`${cls} px-4 py-4 text-left font-semibold text-gray-600 dark:text-gray-300`}
                    >
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 bg-white dark:divide-gray-800 dark:bg-gray-900">
                {tickets.map((ticket) => {
                  const isAdvertised =
                    ticket.adbatice === true || ticket.adbatice === "true";

                  return (
                    <tr
                      key={ticket._id}
                      className="group transition-all hover:bg-gray-50/60 dark:hover:bg-gray-800/60"
                    >
                      {/* Image */}
                      <td className="px-4 py-4 whitespace-nowrap">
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
                        <div className="text-[11px] text-gray-400 dark:text-gray-500 mt-0.5">
                          By: {ticket.vendorName}
                        </div>
                      </td>

                      {/* Route */}
                      <td className="px-4 py-4">
                        <div className="font-medium text-gray-700 dark:text-gray-300 truncate max-w-[140px]">
                          {ticket.from}{" "}
                          <span className="text-blue-500 dark:text-blue-400">
                            →
                          </span>{" "}
                          {ticket.to}
                        </div>
                      </td>

                      {/* Transport Type */}
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="inline-block rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold capitalize text-blue-700 ring-1 ring-blue-100 dark:bg-blue-900/40 dark:text-blue-300 dark:ring-blue-700">
                          {ticket.transportType}
                        </span>
                      </td>

                      {/* Price */}
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div className="text-base font-bold text-emerald-600 dark:text-emerald-400">
                          ৳{ticket.price}
                        </div>
                      </td>

                      {/* Departure */}
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="font-semibold text-gray-600 dark:text-gray-300 block">
                          {new Date(ticket.departureDate).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            },
                          )}
                        </span>
                        <div className="text-gray-400 dark:text-gray-500 text-xs mt-0.5">
                          {new Date(ticket.departureDate).toLocaleTimeString(
                            [],
                            {
                              hour: "2-digit",
                              minute: "2-digit",
                            },
                          )}
                        </div>
                      </td>

                      {/* Advertise Toggle Button */}
                      <td className="px-4 py-4 whitespace-nowrap text-center">
                        <button
                          disabled={updatingId === ticket._id}
                          onClick={() =>
                            handleToggleAdvertise(ticket._id, isAdvertised)
                          }
                          className={`min-w-[110px] rounded-xl px-3 py-2 text-xs font-bold transition-all shadow-sm disabled:cursor-not-allowed disabled:opacity-50
                            ${
                              isAdvertised
                                ? "bg-amber-500 text-white hover:bg-amber-600 ring-1 ring-amber-400 dark:bg-amber-600 dark:hover:bg-amber-500 dark:ring-amber-500"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 dark:border-gray-600"
                            }`}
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
