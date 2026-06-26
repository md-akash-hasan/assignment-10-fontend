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
  CheckCircle2,
  CreditCard,
  DownloadCloud,
} from "lucide-react";
import Link from "next/link";

const statusStyles = {
  pending: "bg-amber-50 text-amber-600 border-amber-200",
  accepted: "bg-blue-50 text-blue-600 border-blue-200",
  rejected: "bg-red-50 text-red-600 border-red-200",
  paid: "bg-[#6ac045]/10 text-[#3f7a23] border-[#6ac045]/30",
};

const BookingTicketCard = ({ book }) => {
  // console.log(book);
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

  // status normalize kora hocche, jate case/extra-space mismatch e bug na hoy
  const normalizedStatus = status?.toString().trim().toLowerCase();

  const totalPrice = Number(price) * Number(quantity);
  const isDeparted = new Date(departureDate).getTime() <= Date.now();
  const showCountdown = normalizedStatus !== "rejected";
  const canPay = normalizedStatus === "accepted" && !isDeparted;

  // Debug korar jonno - thik hoye gele ei line ta mucheh felben
  useEffect(() => {
    // console.log({ rawStatus: status, normalizedStatus, isDeparted, canPay });
  }, [status, normalizedStatus, isDeparted, canPay]);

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
    console.log(vendorEmail);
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
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
      {/* Image */}
      <div className="relative h-44 w-full">
        <Image src={image} alt={title} fill className="object-cover" />
        <span className="absolute top-3 left-3 bg-white/95 backdrop-blur text-gray-800 text-xs font-semibold px-2.5 py-1 rounded-full capitalize flex items-center gap-1 shadow-sm">
          <Bus size={12} className="text-[#6ac045]" />
          {transportType}
        </span>
        <span
          className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full capitalize border ${
            statusStyles[normalizedStatus] ?? statusStyles.pending
          }`}
        >
          {status}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        <h3 className="text-base font-semibold text-gray-800 line-clamp-1">
          {title}
        </h3>

        <div className="flex items-center gap-1.5 text-sm text-gray-600">
          <MapPin size={14} className="text-[#6ac045] shrink-0" />
          <span className="line-clamp-1">{from}</span>
          <span className="text-gray-300">→</span>
          <span className="line-clamp-1">{to}</span>
        </div>

        <div className="flex items-center gap-1.5 text-sm text-gray-600">
          <Calendar size={14} className="text-[#6ac045] shrink-0" />
          <span>
            {new Date(departureDate).toLocaleString("en-US", {
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm bg-gray-50 rounded-lg px-3 py-2">
          <span className="flex items-center gap-1.5 text-gray-600">
            <Layers size={14} />
            Qty: {quantity}
          </span>
          <span className="font-bold text-gray-800">৳{totalPrice}</span>
        </div>

        {/* Countdown */}
        {showCountdown && (
          <div>
            {timeLeft ? (
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <Clock size={13} className="text-[#6ac045]" />
                {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m left
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-xs text-red-500">
                <Clock size={13} />
                Departure has passed
              </div>
            )}
          </div>
        )}

        {normalizedStatus === "rejected" && (
          <div className="flex items-center gap-1.5 text-xs text-red-500">
            <XCircle size={13} />
            Booking was rejected
          </div>
        )}

        {normalizedStatus === "paid" && (
          <div className="flex flex-col gap-2">
            {/* <div className="flex items-center gap-1.5 text-xs text-[#3f7a23]">
              <CheckCircle2 size={13} />
              Payment completed
            </div> */}
            <Link
              href={`/dashboard/user/bookedticket/${_id}`}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#ff00c8] py-2 text-sm font-semibold text-white transition-colors hover:bg-[#df74e9]"
            >
              <DownloadCloud size={15} />
              Download Ticket
            </Link>
          </div>
        )}

        <div className="mt-auto pt-1">
          {canPay && (
            <button
              type="button"
              onClick={handlePayNow}
              disabled={isPaying}
              className="w-full bg-[#6ac045] hover:bg-[#5aa838] text-white py-2 rounded-lg text-sm font-semibold transition-colors disabled:opacity-60 flex items-center justify-center gap-1.5"
            >
              <CreditCard size={15} />
              {isPaying ? "Redirecting..." : "Pay now"}
            </button>
          )}

          {normalizedStatus === "accepted" && isDeparted && (
            <p className="text-xs text-gray-400 text-center">
              Payment unavailable — departure passed
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingTicketCard;
