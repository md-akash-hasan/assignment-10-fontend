"use client";
import React, { useState, useEffect } from "react";
import { Pencil, Trash2, MapPin, Calendar, Ticket, Clock } from "lucide-react";
import { FaDollarSign } from "react-icons/fa";
import { UpdateTicketModal } from "./UpdateTicketModal";
import { DeleteAddTicket } from "./DeleteAddTickets";

const statusStyles = {
  pending:
    "bg-amber-100 text-amber-700 border-amber-300 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900/50",
  approved:
    "bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900/50",
  rejected:
    "bg-rose-100 text-rose-700 border-rose-300 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-900/50",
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
    <div className="group border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden bg-white dark:bg-gray-900 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full text-gray-800 dark:text-gray-100">
      {/* Ticket Thumbnail Frame */}
      <div className="relative h-44 w-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-gray-300 dark:text-gray-600">
            <Ticket size={36} />
          </div>
        )}

        {/* Floating Status Badge */}
        <span
          className={`absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full border capitalize backdrop-blur-sm bg-opacity-95 shadow-sm ${badge}`}
        >
          {status}
        </span>
      </div>

      {/* Meta Content Area */}
      <div className="p-4 flex flex-col gap-3.5 flex-1">
        {/* Title Block */}
        <div>
          <h3 className="font-bold text-lg text-gray-900 dark:text-gray-50 leading-snug line-clamp-1 group-hover:text-[#6ac045] dark:group-hover:text-[#7ae053] transition-colors">
            {title}
          </h3>
          <div className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 mt-1">
            <MapPin size={14} className="shrink-0 text-[#6ac045]" />
            <span className="font-medium truncate">
              {from} → {to}
            </span>
          </div>
        </div>

        {/* Transport Badge & Departure Information */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800/50 rounded-xl p-2.5">
          <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/40 capitalize">
            {transportType}
          </span>

          {departureDate && (
            <div className="flex flex-col items-end text-right">
              <span className="flex items-center gap-1 text-xs font-semibold text-gray-600 dark:text-gray-300">
                <Calendar size={12} className="shrink-0 text-gray-400" />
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
                  className={`flex items-center gap-1 text-[11px] font-bold mt-0.5 ${
                    countdown.expired
                      ? "text-gray-400 dark:text-gray-500"
                      : countdown.urgent
                        ? "text-rose-600 dark:text-rose-400 animate-pulse"
                        : "text-[#6ac045] dark:text-[#7ae053]"
                  }`}
                >
                  <Clock size={11} className="shrink-0" />
                  {countdown.label}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Perks Section */}
        <div className="flex-1">
          {perks?.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {perks.map((perk, i) => (
                <span
                  key={i}
                  className="text-[10px] font-medium text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700/60 px-2 py-0.5 rounded-md"
                >
                  {perk}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Pricing & Stock Grid */}
        <div className="flex items-center justify-between pt-1 border-t border-gray-100 dark:border-gray-800/60">
          <span className="text-xl font-black text-gray-900 dark:text-gray-50 flex gap-0.5 items-center">
            <FaDollarSign
              size={15}
              className="text-gray-400 dark:text-gray-500"
            />
            {price}
          </span>
          <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
            {present_quantity} / {quantity} left
          </span>
        </div>

        {/* Action Panel Button Triggers */}
        <div className="flex gap-2 mt-1">
          <UpdateTicketModal
            ticket={ticket}
            user={user}
            isRejected={isRejected}
          />
          <DeleteAddTicket ticket={ticket} user={user} />
        </div>
      </div>
    </div>
  );
};

export default TTicket;
