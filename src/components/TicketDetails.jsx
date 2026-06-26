"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Bus,
  TrainFront,
  Plane,
  Ship,
  Tag,
  MapPin,
  Layers,
  Mail,
  User,
  Calendar,
  X,
  Minus,
  Plus,
  CheckCircle2,
  CircleDot,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";
import MMiyotationApiClient from "@/lib/MMiyotationApiClient";

const transportIcons = {
  bus: Bus,
  train: TrainFront,
  flight: Plane,
  launch: Ship,
};

const TicketDetails = ({ ticket }) => {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  let role = user?.role;

  const {
    _id,
    title,
    transportType,
    from,
    to,
    departureDate,
    price,
    quantity,
    present_quantity,
    perks,
    image,
    vendorName,
    vendorEmail,
  } = ticket;

  const TransportIcon = transportIcons[transportType?.toLowerCase()] ?? Bus;

  const availableQty = Number(present_quantity ?? quantity);
  const isDeparted = new Date(departureDate).getTime() <= Date.now();
  const isSoldOut = availableQty <= 0;
  const isBookDisabled = isDeparted || isSoldOut;

  // ---------- Countdown ----------
  const calculateTimeLeft = () => {
    const diff = new Date(departureDate).getTime() - Date.now();
    if (diff <= 0) return null;
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, [departureDate]);

  // ---------- Modal / Booking ----------
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookQty, setBookQty] = useState(1);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const adjustQty = (delta) => {
    setError("");
    setBookQty((prev) => {
      const next = Number(prev || 0) + delta;
      if (next < 1) return 1;
      if (next > availableQty) return availableQty;
      return next;
    });
  };

  const booknow = async () => {
    if (role === "vendor" || role === "admin") {
      setIsModalOpen(false);
      toast.error("Can't book vendor/admin");
      return;
    } else {
      setIsModalOpen(true);
    }
  };

  const handleBookSubmit = async (e) => {
    e.preventDefault();
    const qty = Number(bookQty);

    if (!qty || qty < 1) return setError("Quantity must be at least 1");
    if (qty > availableQty)
      return setError(`Only ${availableQty} ticket(s) available`);

    setError("");
    setIsSubmitting(true);

    try {
      const bookingData = {
        ticketId: _id,
        title,
        transportType,
        from,
        to,
        departureDate,
        price,
        quantity: qty,
        image,
        vendorName,
        vendorEmail,
        userEmail: user?.email,
        status: "pending",
        createdAt: new Date(),
      };

      const res = await MMiyotationApiClient(
        "/api/bookingticket",
        "POST",
        bookingData,
      );

      if (!res?.acknowledged) {
        throw new Error("Booking failed");
      }

      setSuccess(true);
      setTimeout(() => {
        setIsModalOpen(false);
        setSuccess(false);
        setBookQty(1);
      }, 1200);
    } catch (err) {
      console.error("Booking failed:", err);
      setError("Something went wrong, please try again");
    } finally {
      setIsSubmitting(false);
    }
  };

  const countdownUnits = timeLeft
    ? [
        { label: "Days", value: timeLeft.days },
        { label: "Hrs", value: timeLeft.hours },
        { label: "Min", value: timeLeft.minutes },
        { label: "Sec", value: timeLeft.seconds },
      ]
    : [];

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen text-gray-800 dark:text-gray-100 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* LEFT — Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero Image Card */}
            <div className="relative h-72 sm:h-96 w-full rounded-2xl overflow-hidden shadow-md group">
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />

              <span className="absolute top-4 left-4 bg-white/95 dark:bg-gray-900/95 backdrop-blur text-gray-800 dark:text-gray-100 text-xs font-semibold px-3 py-1.5 rounded-full capitalize flex items-center gap-1.5 shadow-sm transition-all">
                <TransportIcon size={14} className="text-[#6ac045]" />
                {transportType}
              </span>

              <span
                className={`absolute top-4 right-4 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm ${
                  isSoldOut
                    ? "bg-gray-800/90 text-gray-300 border border-gray-700"
                    : "bg-[#6ac045] text-white"
                }`}
              >
                {isSoldOut ? "Sold out" : `${availableQty} seats left`}
              </span>

              <h1 className="absolute bottom-5 left-5 right-5 text-white text-xl sm:text-2xl md:text-3xl font-extrabold drop-shadow-md line-clamp-2">
                {title}
              </h1>
            </div>

            {/* Route Timeline */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800/80 p-6 transition-colors">
              <h2 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-5">
                Route Details
              </h2>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="flex flex-col items-center pt-1">
                    <CircleDot size={18} className="text-[#6ac045]" />
                    <div className="w-px flex-1 min-h-[36px] border-l-2 border-dashed border-gray-200 dark:border-gray-800 my-1" />
                    <MapPin
                      size={18}
                      className="text-gray-400 dark:text-gray-500"
                    />
                  </div>
                  <div className="flex-1 space-y-5">
                    <div>
                      <p className="text-[11px] text-gray-400 dark:text-gray-500 uppercase tracking-wide">
                        From
                      </p>
                      <p className="text-base font-bold text-gray-800 dark:text-gray-200">
                        {from}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-gray-400 dark:text-gray-500 uppercase tracking-wide">
                        To
                      </p>
                      <p className="text-base font-bold text-gray-800 dark:text-gray-200">
                        {to}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800/60 px-4 py-2.5 rounded-xl self-start sm:self-center shrink-0">
                  <Calendar size={16} className="text-[#6ac045]" />
                  <span>
                    {new Date(departureDate).toLocaleString("en-US", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </span>
                </div>
              </div>
            </div>

            {/* Countdown Component */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800/80 p-6 transition-colors">
              <h2 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">
                Departs In
              </h2>
              {timeLeft ? (
                <div className="grid grid-cols-4 gap-3">
                  {countdownUnits.map((unit) => (
                    <div
                      key={unit.label}
                      className="flex flex-col items-center justify-center bg-[#6ac045]/5 dark:bg-[#6ac045]/10 border border-[#6ac045]/15 dark:border-[#6ac045]/20 rounded-xl py-4"
                    >
                      <span className="text-2xl sm:text-3xl font-extrabold text-[#6ac045] dark:text-[#7ae053] tabular-nums">
                        {String(unit.value).padStart(2, "0")}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-gray-400 dark:text-gray-500 mt-1">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/40 text-red-600 dark:text-red-400 text-sm font-semibold px-4 py-3 rounded-xl">
                  Departure time has passed
                </div>
              )}
            </div>

            {/* Perks / Amenities */}
            {perks?.length > 0 && (
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800/80 p-6 transition-colors">
                <h2 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">
                  Amenities
                </h2>
                <div className="flex flex-wrap gap-2">
                  {perks.map((perk, idx) => (
                    <span
                      key={idx}
                      className="bg-[#6ac045]/10 dark:bg-[#6ac045]/20 text-[#3f7a23] dark:text-[#8be065] text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-bold border border-[#6ac045]/10 dark:border-transparent"
                    >
                      <Tag size={13} />
                      {perk}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Vendor Details */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800/80 p-6 transition-colors">
              <h2 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">
                Operated By
              </h2>
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-[#6ac045]/15 dark:bg-[#6ac045]/20 flex items-center justify-center text-[#3f7a23] dark:text-[#8be065] font-bold text-lg">
                  {vendorName?.charAt(0) ?? "V"}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1.5">
                    <User
                      size={14}
                      className="text-gray-400 dark:text-gray-500"
                    />
                    {vendorName}
                  </p>
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1.5 mt-1">
                    <Mail
                      size={14}
                      className="text-gray-400 dark:text-gray-500"
                    />
                    {vendorEmail}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — Sticky Booking Panel */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-6 bg-white dark:bg-gray-900 rounded-2xl shadow-md border border-gray-100 dark:border-gray-800/80 p-6 space-y-5 transition-colors">
              <div>
                <p className="text-[11px] text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-1">
                  Price per ticket
                </p>
                <p className="text-3xl font-extrabold text-[#6ac045] dark:text-[#7ae053]">
                  ৳{price}
                  <span className="text-xs font-normal text-gray-400 dark:text-gray-500 ml-1">
                    / unit
                  </span>
                </p>
              </div>

              <div className="flex items-center justify-between text-sm border-t border-gray-100 dark:border-gray-800/80 pt-4">
                <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 font-medium">
                  <Layers size={14} />
                  Availability
                </span>
                <span
                  className={`font-bold ${isSoldOut ? "text-red-500" : "text-gray-800 dark:text-gray-200"}`}
                >
                  {isSoldOut ? "Sold out" : `${availableQty} tickets`}
                </span>
              </div>

              <button
                onClick={booknow}
                disabled={isBookDisabled}
                className="w-full bg-[#6ac045] hover:bg-[#5aa838] dark:bg-[#6ac045] dark:hover:bg-[#5aa838] text-white py-3 rounded-xl text-sm font-bold shadow-md transition-all duration-200 disabled:bg-gray-200 dark:disabled:bg-gray-800 disabled:text-gray-400 dark:disabled:text-gray-600 disabled:cursor-not-allowed disabled:shadow-none"
              >
                {isDeparted
                  ? "Departure passed"
                  : isSoldOut
                    ? "Sold out"
                    : "Book now"}
              </button>

              {!isBookDisabled && (
                <p className="text-[11px] text-gray-400 dark:text-gray-500 text-center font-medium">
                  Booking will be marked as pending until confirmed
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md p-6 relative border border-transparent dark:border-gray-800 animate-in fade-in zoom-in-95 duration-200 text-gray-800 dark:text-gray-100">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 p-1.5 rounded-full transition-colors"
            >
              <X size={18} />
            </button>

            {success ? (
              <div className="py-10 text-center">
                <div className="w-14 h-14 bg-[#6ac045]/10 dark:bg-[#6ac045]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2
                    size={28}
                    className="text-[#6ac045] dark:text-[#7ae053]"
                  />
                </div>
                <p className="text-gray-800 dark:text-gray-200 text-lg font-bold">
                  Booking Submitted
                </p>
                <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                  Status: Pending confirmation
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-1">
                  Book this ticket
                </h2>
                <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 mb-5 line-clamp-1">
                  {title}
                </p>

                <form onSubmit={handleBookSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                      Quantity
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => adjustQty(-1)}
                        className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <input
                        type="number"
                        min={1}
                        max={availableQty}
                        value={bookQty}
                        onChange={(e) => {
                          setError("");
                          setBookQty(e.target.value);
                        }}
                        className="flex-1 text-center bg-gray-50 dark:bg-gray-800/50 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2.5 font-bold focus:outline-none focus:ring-2 focus:ring-[#6ac045] transition"
                      />
                      <button
                        type="button"
                        onClick={() => adjustQty(1)}
                        className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-2 font-medium">
                      Max available: {availableQty}
                    </p>
                    {error && (
                      <p className="text-xs font-semibold text-red-500 dark:text-red-400 mt-1">
                        {error}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-sm bg-gray-50 dark:bg-gray-800/40 rounded-xl px-4 py-3 border border-transparent dark:border-gray-800">
                    <span className="text-gray-500 dark:text-gray-400 font-medium">
                      Total Amount
                    </span>
                    <span className="font-extrabold text-gray-800 dark:text-gray-200 text-lg">
                      ৳{(Number(price) * Number(bookQty || 0)).toFixed(0)}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#6ac045] hover:bg-[#5aa838] text-white py-3 rounded-xl text-sm font-bold transition-colors shadow-md disabled:opacity-60"
                  >
                    {isSubmitting ? "Booking..." : "Confirm Booking"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TicketDetails;
