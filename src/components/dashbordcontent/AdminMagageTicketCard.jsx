"use client";

// import mutationApi from "@/lib/miyotationapi";
import MMiyotationApiClient from "@/lib/MMiyotationApiClient";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

const AdminManageTicketsTable = ({ tickets: initialTickets }) => {
  const router = useRouter();
  const [tickets, setTickets] = useState(initialTickets);
  const [loadingId, setLoadingId] = useState(null);

  const isPastDeparture = (departureDate) => {
    return new Date(departureDate) < new Date();
  };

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

      if (!res.modifiedCount) {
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
        return "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200";
      case "rejected":
        return "bg-red-100 text-red-700 ring-1 ring-red-200";
      default:
        return "bg-amber-100 text-amber-700 ring-1 ring-amber-200";
    }
  };

  if (!tickets.length) {
    return (
      <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50">
        <p className="text-lg text-gray-500">No vendor tickets found.</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Header */}
      {/* <div className="mb-4 flex flex-col gap-2 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-gray-500">
          Total Tickets:{" "}
          <span className="font-medium text-gray-700">{tickets.length}</span>
        </div>
      </div> */}

      {/* ========== MOBILE CARD VIEW (small devices) ========== */}
      <div className="space-y-4 md:hidden">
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
              {/* Image + Status */}
              <div className="relative h-40 w-full">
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
                  <span className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
                    Expired
                  </span>
                )}
              </div>

              <div className="p-4">
                <h3 className="line-clamp-2 text-base font-bold text-gray-900">
                  {ticket.title}
                </h3>

                <p className="mt-2 text-sm font-medium text-gray-700">
                  {ticket.from} → {ticket.to}
                </p>

                <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs text-gray-400">Transport</p>
                    <p className="font-medium capitalize text-gray-800">
                      {ticket.transportType}
                    </p>
                  </div>
                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs text-gray-400">Price</p>
                    <p className="text-lg font-bold text-emerald-600">
                      ৳{ticket.price}
                    </p>
                  </div>
                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs text-gray-400">Quantity</p>
                    <p className="font-mono font-semibold text-gray-800">
                      {ticket.present_quantity}
                      <span className="text-gray-400">/{ticket.quantity}</span>
                    </p>
                  </div>
                  <div className="rounded-xl bg-gray-50 p-3">
                    <p className="text-xs text-gray-400">Departure</p>
                    <p className="text-xs font-medium text-gray-700">
                      {new Date(ticket.departureDate).toLocaleDateString(
                        "en-US",
                        { month: "short", day: "numeric", year: "numeric" },
                      )}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(ticket.departureDate).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>

                <div className="mt-3 rounded-xl border border-gray-100 p-3">
                  <p className="text-xs text-gray-400">Vendor</p>
                  <p className="text-sm font-medium text-gray-800">
                    {ticket.vendorName}
                  </p>
                  <p className="truncate text-xs text-gray-500">
                    {ticket.vendorEmail}
                  </p>
                </div>

                <div className="mt-4 flex flex-col gap-2 xs:flex-row">
                  <button
                    disabled={!canModify || loadingId === ticket._id}
                    onClick={() => updateStatus(ticket._id, "approved")}
                    className="flex-1 rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white transition-all hover:bg-emerald-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {loadingId === ticket._id ? "Loading..." : "Approve"}
                  </button>
                  <button
                    disabled={!canModify || loadingId === ticket._id}
                    onClick={() => updateStatus(ticket._id, "rejected")}
                    className="flex-1 rounded-xl bg-red-600 py-2.5 text-sm font-semibold text-white transition-all hover:bg-red-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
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

      {/* ========== DESKTOP TABLE VIEW (md and up) ========== */}
      <div className="hidden overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl shadow-gray-100 md:block">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="sticky top-0 z-10 bg-gradient-to-r from-gray-50 to-white">
              <tr>
                {[
                  "Image",
                  "Title",
                  "Route",
                  "Transport",
                  "Price",
                  "Quantity",
                  "Departure",
                  "Vendor",
                  "Status",
                  "Actions",
                ].map((head) => (
                  <th
                    key={head}
                    className={`px-6 py-5 font-medium text-gray-600 ${
                      head === "Actions" ? "text-center" : "text-left"
                    }`}
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {tickets.map((ticket) => {
                const isExpired = isPastDeparture(ticket.departureDate);
                const canModify =
                  !isExpired &&
                  ticket.status !== "approved" &&
                  ticket.status !== "rejected";

                return (
                  <tr
                    key={ticket._id}
                    className={`group transition-all hover:bg-blue-50/50 ${
                      isExpired ? "bg-gray-50" : ""
                    }`}
                  >
                    <td className="px-6 py-5">
                      <div className="h-14 w-20 overflow-hidden rounded-xl border border-gray-200 shadow-sm">
                        <img
                          src={ticket.image}
                          alt={ticket.title}
                          className="h-full w-full object-cover transition-transform group-hover:scale-105"
                        />
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <div className="line-clamp-2 font-semibold text-gray-900">
                        {ticket.title}
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <div className="font-medium text-gray-700">
                        {ticket.from} → {ticket.to}
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-medium capitalize text-blue-700">
                        {ticket.transportType}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <div className="text-lg font-bold text-emerald-600">
                        ৳{ticket.price}
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <div className="font-mono text-sm">
                        <span className="font-semibold text-gray-800">
                          {ticket.present_quantity}
                        </span>
                        <span className="text-gray-400">
                          /{ticket.quantity}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-5 text-sm text-gray-600">
                      {new Date(ticket.departureDate).toLocaleDateString(
                        "en-US",
                        {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        },
                      )}
                      <br />
                      <span className="text-xs text-gray-500">
                        {new Date(ticket.departureDate).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                      {isExpired && (
                        <div className="mt-1 text-xs font-medium text-red-500">
                          Expired
                        </div>
                      )}
                    </td>

                    <td className="px-6 py-5">
                      <div className="text-sm font-medium text-gray-800">
                        {ticket.vendorName}
                      </div>
                      <div className="max-w-[160px] truncate text-xs text-gray-500">
                        {ticket.vendorEmail}
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition-all ${getStatusStyle(ticket.status)}`}
                      >
                        {ticket.status}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex flex-wrap justify-center gap-2">
                        <button
                          disabled={!canModify || loadingId === ticket._id}
                          onClick={() => updateStatus(ticket._id, "approved")}
                          className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-emerald-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          Approve
                        </button>
                        <button
                          disabled={!canModify || loadingId === ticket._id}
                          onClick={() => updateStatus(ticket._id, "rejected")}
                          className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-red-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          Reject
                        </button>
                      </div>
                      {isExpired && (
                        <p className="mt-2 text-center text-xs font-medium text-red-500">
                          Cannot modify - Date passed
                        </p>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-gray-400">
        Tickets with past departure dates cannot be approved or rejected
      </p>
    </div>
  );
};

export default AdminManageTicketsTable;
