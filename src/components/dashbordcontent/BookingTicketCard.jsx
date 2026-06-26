"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Bus,
  MapPin,
  Calendar,
  Layers,
  Clock,
  XCircle,
  CreditCard,
  DownloadCloud,
} from "lucide-react";
import Link from "next/link";

// লাইট এবং ডার্ক মোডের জন্য আলাদা স্ট্যাটাস কালার কম্বিনেশন
const statusStyles = {
  pending:
    "bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900/50",
  accepted:
    "bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-900/50",
  rejected:
    "bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 border-red-200 dark:border-red-900/50",
  paid: "bg-[#6ac045]/10 dark:bg-[#6ac045]/20 text-[#3f7a23] dark:text-[#7ae053] border-[#6ac045]/30 dark:border-[#6ac045]/40",
};

const BookingTicketCard = ({ book }) => {
  const {
    _id,
    ticketId,
    title,
    transportType,
    from,
    to,
    departureDate,
    price,
    quantity,
    image,
    status,
    vendorEmail,
  } = book;

  const normalizedStatus = status?.toString().trim().toLowerCase();

  const totalPrice = Number(price) * Number(quantity);
  const isDeparted = new Date(departureDate).getTime() <= Date.now();
  const showCountdown = normalizedStatus !== "rejected";
  const canPay = normalizedStatus === "accepted" && !isDeparted;

  // ---------- Countdown ----------
  const calculateTimeLeft = () => {
    const diff = new Date(departureDate).getTime() - Date.now();
    if (diff <= 0) return null;
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    if (!showCountdown) return;
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, [departureDate, showCountdown]);

  const [isPaying, setIsPaying] = useState(false);

  const handlePayNow = async () => {
    setIsPaying(true);
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId: _id,
          ticketId,
          title,
          quantity,
          vendorEmail,
          amount: totalPrice,
        }),
      });

      const data = await res.json();

      if (data?.url) {
        window.location.href = data.url;
      } else {
        throw new Error("No checkout URL returned");
      }
    } catch (err) {
      console.error("Payment init failed:", err);
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800/80 overflow-hidden flex flex-col transition-colors duration-300">
      {/* Top Image & Badges */}
      <div className="relative h-44 w-full bg-gray-100 dark:bg-gray-800">
        <Image src={image} alt={title} fill className="object-cover" />

        {/* Transport Type Badge */}
        <span className="absolute top-3 left-3 bg-white/95 dark:bg-gray-900/95 backdrop-blur text-gray-800 dark:text-gray-200 text-xs font-semibold px-2.5 py-1 rounded-full capitalize flex items-center gap-1 shadow-sm">
          <Bus size={12} className="text-[#6ac045] dark:text-[#7ae053]" />
          {transportType}
        </span>

        {/* Status Badge */}
        <span
          className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full capitalize border ${
            statusStyles[normalizedStatus] ?? statusStyles.pending
          }`}
        >
          {status}
        </span>
      </div>

      {/* Card Body Content */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        <h3 className="text-base font-bold text-gray-800 dark:text-gray-100 line-clamp-1">
          {title}
        </h3>

        {/* From -> To Locations */}
        <div className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400">
          <MapPin
            size={14}
            className="text-[#6ac045] dark:text-[#7ae053] shrink-0"
          />
          <span className="line-clamp-1">{from}</span>
          <span className="text-gray-300 dark:text-gray-700">→</span>
          <span className="line-clamp-1">{to}</span>
        </div>

        {/* Date & Time */}
        <div className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400">
          <Calendar
            size={14}
            className="text-[#6ac045] dark:text-[#7ae053] shrink-0"
          />
          <span>
            {new Date(departureDate).toLocaleString("en-US", {
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </span>
        </div>

        {/* Quantity & Pricing Panel */}
        <div className="flex items-center justify-between text-sm bg-gray-50 dark:bg-gray-800/50 rounded-lg px-3 py-2 border border-gray-100/50 dark:border-gray-800">
          <span className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400 font-medium">
            <Layers size={14} className="text-gray-400" />
            Qty: {quantity}
          </span>
          <span className="font-bold text-gray-800 dark:text-gray-100">
            ৳{totalPrice}
          </span>
        </div>

        {/* Countdown / Timer Section */}
        {showCountdown && (
          <div className="mt-0.5">
            {timeLeft ? (
              <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                <Clock
                  size={13}
                  className="text-[#6ac045] dark:text-[#7ae053]"
                />
                <span>
                  {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m left
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-xs text-red-500 dark:text-red-400 font-medium">
                <Clock size={13} />
                <span>Departure has passed</span>
              </div>
            )}
          </div>
        )}

        {/* Status Alerts */}
        {normalizedStatus === "rejected" && (
          <div className="flex items-center gap-1.5 text-xs text-red-500 dark:text-red-400 font-medium mt-0.5">
            <XCircle size={13} />
            <span>Booking was rejected</span>
          </div>
        )}

        {/* Download Section (Paid State) */}
        {normalizedStatus === "paid" && (
          <div className="flex flex-col gap-2 w-full mt-1">
            <Link
              href={`/dashboard/user/bookedticket/${_id}`}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#ff00c8] hover:bg-[#d600a7] py-2 text-sm font-semibold text-white transition-colors shadow-sm"
            >
              <DownloadCloud size={15} />
              Download Ticket
            </Link>
          </div>
        )}

        {/* Call-to-Actions (Bottom Sticky Area) */}
        <div className="mt-auto pt-1">
          {canPay && (
            <button
              type="button"
              onClick={handlePayNow}
              disabled={isPaying}
              className="w-full bg-[#6ac045] hover:bg-[#5aa838] dark:bg-[#6ac045] dark:hover:bg-[#5aa838] text-white py-2 rounded-lg text-sm font-semibold transition-colors disabled:opacity-60 flex items-center justify-center gap-1.5 shadow-sm"
            >
              <CreditCard size={15} />
              {isPaying ? "Redirecting..." : "Pay now"}
            </button>
          )}

          {normalizedStatus === "accepted" && isDeparted && (
            <p className="text-xs text-gray-400 dark:text-gray-500 text-center font-medium">
              Payment unavailable — departure passed
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingTicketCard;
