"use client";
import React, { useState, useEffect } from "react";
import { Pencil, Trash2, MapPin, Calendar, Ticket, Clock } from "lucide-react";
import { FaDollarSign } from "react-icons/fa";
import { UpdateTicketModal } from "./UpdateTicketModal";
import { DeleteAddTicket } from "./DeleteAddTickets";

const statusStyles = {
  pending: "bg-amber-100 text-amber-700 border-amber-300",
  approved: "bg-emerald-100 text-emerald-700 border-emerald-300",
  rejected: "bg-rose-100 text-rose-700 border-rose-300",
};

const getCountdown = (target, now) => {
  const diff = new Date(target).getTime() - now;
  if (diff <= 0) return { label: "Departed", urgent: false, expired: true };

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  let label;
  if (days > 0) label = `${days}d ${hours}h ${minutes}m ${seconds}s left`;
  else if (hours > 0) label = `${hours}h ${minutes}m ${seconds}s left`;
  else label = `${minutes}m ${seconds}s left`;

  return { label, urgent: diff < 1000 * 60 * 60 * 24, expired: false };
};

const TTicket = ({ ticket, user }) => {
  const {
    title,
    from,
    to,
    transportType,
    price,
    quantity,
    present_quantity,
    departureDate,
    perks,
    image,
    vendorName,
    vendorEmail,
    status,
  } = ticket;

  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const isRejected = status === "rejected";
  const badge = statusStyles[status] || statusStyles.pending;
  const countdown = departureDate ? getCountdown(departureDate, now) : null;

  return (
    <div className="group border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-lg transition-shadow duration-200 flex flex-col">
      <div className="relative h-44 w-full bg-gray-100">
        {image ? (
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-gray-300">
            <Ticket size={36} />
          </div>
        )}

        <span
          className={`absolute top-3 right-3 text-xs font-medium px-2.5 py-1 rounded-full border capitalize backdrop-blur-sm bg-opacity-90 ${badge}`}
        >
          {status}
        </span>
      </div>

      <div className="p-4 flex flex-col gap-3 flex-1 ">
        <div>
          <h3 className="font-semibold text-lg text-gray-900 leading-tight line-clamp-1">
            {title}
          </h3>
          <div className="flex items-center gap-1.5 text-sm text-gray-500 mt-1">
            <MapPin size={14} className="shrink-0" />
            <span className="truncate">
              {from} → {to}
            </span>
          </div>
        </div>

        <div className="flex gap-2  justify-between">
          <div className="flex items-center gap-2 flex-wrap ">
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
              {transportType}
            </span>
          </div>

          {departureDate && (
            <div className="flex flex-col gap-1 bg-gray-50 rounded-lg px-10 py-2">
              <span className="flex items-center gap-1.5 text-xs text-gray-600">
                <Calendar size={13} className="shrink-0" />
                {new Date(departureDate).toLocaleString("en-US", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </span>
              {countdown && (
                <span
                  className={`flex items-center gap-1.5 text-xs font-medium ${
                    countdown.expired
                      ? "text-gray-400"
                      : countdown.urgent
                        ? "text-rose-600"
                        : "text-indigo-600"
                  }`}
                >
                  <Clock size={13} className="shrink-0" />
                  {countdown.label}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="flex-1">
          {perks?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 ">
              {perks.map((perk, i) => (
                <span
                  key={i}
                  className="text-[11px] text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full"
                >
                  {perk}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-1">
          <span className="text-xl font-semibold text-gray-900 flex gap-0.5 items-center">
            <FaDollarSign size={16} /> {price}
          </span>
          <span className="text-xs text-gray-500">
            {present_quantity}/{quantity} left
          </span>
        </div>

        {/* <div className="border-t border-gray-100 pt-3 mt-1">
          <p className="text-xs text-gray-400 truncate">
            {vendorName} · {vendorEmail}
          </p>
        </div> */}

        <div className="flex gap-2 mt-1">
          {/* <button
            disabled={isRejected}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 active:scale-[0.98] transition disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed disabled:active:scale-100"
          >
            <Pencil size={15} />
            Update
          </button> */}
          <UpdateTicketModal
            ticket={ticket}
            user={user}
            isRejected={isRejected}
          />
          <DeleteAddTicket ticket={ticket} user={user} />
          {/* <button
            disabled={isRejected}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border border-rose-200 text-rose-600 hover:bg-rose-50 active:scale-[0.98] transition disabled:border-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed disabled:active:scale-100"
          >
            <Trash2 size={15} />
            Delete
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default TTicket;
