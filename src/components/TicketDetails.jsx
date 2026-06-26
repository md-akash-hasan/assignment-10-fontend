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
// import mutationApi from "@/lib/miyotationapi";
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
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* LEFT — main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero image */}
            <div className="relative h-72 sm:h-96 w-full rounded-2xl overflow-hidden shadow-sm group">
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
              <span className="absolute top-4 left-4 bg-white/95 backdrop-blur text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-full capitalize flex items-center gap-1.5 shadow-sm transition-transform duration-300 hover:scale-105">
                <TransportIcon size={14} className="text-[#6ac045]" />
                {transportType}
              </span>
              <span
                className={`absolute top-4 right-4 text-xs font-semibold px-3 py-1.5 rounded-full transition-transform duration-300 hover:scale-105 ${
                  isSoldOut
                    ? "bg-gray-700/90 text-white"
                    : "bg-[#6ac045] text-white"
                }`}
              >
                {isSoldOut ? "Sold out" : `${availableQty} seats left`}
              </span>
              <h1 className="absolute bottom-5 left-5 right-5 text-white text-xl sm:text-2xl md:text-3xl font-bold drop-shadow-sm line-clamp-2">
                {title}
              </h1>
            </div>

            {/* Route timeline */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-5">
                Route
              </h2>
              <div className="flex items-start gap-4">
                <div className="flex flex-col items-center pt-1">
                  <CircleDot size={18} className="text-[#6ac045]" />
                  <div className="w-px flex-1 min-h-[36px] border-l-2 border-dashed border-gray-200 my-1" />
                  <MapPin size={18} className="text-gray-400" />
                </div>
                <div className="flex-1 space-y-6">
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide">
                      From
                    </p>
                    <p className="text-base font-semibold text-gray-800">
                      {from}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide">
                      To
                    </p>
                    <p className="text-base font-semibold text-gray-800">
                      {to}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg shrink-0">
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

            {/* Countdown */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                Departs in
              </h2>
              {timeLeft ? (
                <div className="grid grid-cols-4 gap-3">
                  {countdownUnits.map((unit) => (
                    <div
                      key={unit.label}
                      className="flex flex-col items-center justify-center bg-gradient-to-b from-[#6ac045]/10 to-[#6ac045]/5 border border-[#6ac045]/20 rounded-xl py-4"
                    >
                      <span className="text-2xl sm:text-3xl font-bold text-[#6ac045] tabular-nums">
                        {String(unit.value).padStart(2, "0")}
                      </span>
                      <span className="text-[11px] uppercase tracking-wide text-gray-500 mt-1">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-red-50 border border-red-100 text-red-600 text-sm font-medium px-4 py-3 rounded-xl">
                  Departure time has passed
                </div>
              )}
            </div>

            {/* Perks */}
            {perks?.length > 0 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                  Amenities
                </h2>
                <div className="flex flex-wrap gap-2">
                  {perks.map((perk, idx) => (
                    <span
                      key={idx}
                      className="bg-[#6ac045]/10 text-[#3f7a23] text-sm px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-medium"
                    >
                      <Tag size={14} />
                      {perk}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Vendor */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                Operated by
              </h2>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#6ac045]/15 flex items-center justify-center text-[#3f7a23] font-semibold">
                  {vendorName?.charAt(0) ?? "V"}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800 flex items-center gap-1.5">
                    <User size={14} className="text-gray-400" />
                    {vendorName}
                  </p>
                  <p className="text-sm text-gray-500 flex items-center gap-1.5 mt-0.5">
                    <Mail size={14} className="text-gray-400" />
                    {vendorEmail}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — sticky booking panel */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-6 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5">
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
                  Price per ticket
                </p>
                <p className="text-3xl font-bold text-[#6ac045]">
                  ৳{price}
                  <span className="text-sm font-normal text-gray-500">
                    {" "}
                    / unit
                  </span>
                </p>
              </div>

              <div className="flex items-center justify-between text-sm border-t border-gray-100 pt-4">
                <span className="flex items-center gap-1.5 text-gray-600">
                  <Layers size={14} />
                  Availability
                </span>
                <span
                  className={`font-semibold ${isSoldOut ? "text-red-500" : "text-gray-800"}`}
                >
                  {isSoldOut ? "Sold out" : `${availableQty} tickets`}
                </span>
              </div>

              <button
                onClick={() => {
                  booknow();
                }}
                disabled={isBookDisabled}
                className="w-full bg-[#6ac045] hover:bg-[#5aa838] text-white py-3 rounded-xl text-sm font-semibold transition-colors disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed"
              >
                {isDeparted
                  ? "Departure passed"
                  : isSoldOut
                    ? "Sold out"
                    : "Book now"}
              </button>

              {!isBookDisabled && (
                <p className="text-xs text-gray-400 text-center">
                  Booking will be marked as pending until confirmed
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1.5 rounded-full transition-colors"
            >
              <X size={18} />
            </button>

            {success ? (
              <div className="py-10 text-center">
                <div className="w-14 h-14 bg-[#6ac045]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={28} className="text-[#6ac045]" />
                </div>
                <p className="text-gray-800 text-lg font-semibold">
                  Booking submitted
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Status: Pending confirmation
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-lg font-semibold text-gray-800 mb-1">
                  Book this ticket
                </h2>
                <p className="text-sm text-gray-500 mb-5 line-clamp-1">
                  {title}
                </p>

                <form onSubmit={handleBookSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quantity
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => adjustQty(-1)}
                        className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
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
                        className="flex-1 text-center border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#6ac045]"
                      />
                      <button
                        type="button"
                        onClick={() => adjustQty(1)}
                        className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <p className="text-xs text-gray-400 mt-2">
                      Max available: {availableQty}
                    </p>
                    {error && (
                      <p className="text-xs text-red-500 mt-1">{error}</p>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-sm bg-gray-50 rounded-xl px-4 py-3">
                    <span className="text-gray-600">Total amount</span>
                    <span className="font-bold text-gray-800 text-base">
                      ৳{(Number(price) * Number(bookQty || 0)).toFixed(0)}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#6ac045] hover:bg-[#5aa838] text-white py-3 rounded-xl text-sm font-semibold transition-colors disabled:opacity-60"
                  >
                    {isSubmitting ? "Booking..." : "Confirm booking"}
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
