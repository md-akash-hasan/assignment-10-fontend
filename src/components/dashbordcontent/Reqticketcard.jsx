"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Bus,
  MapPin,
  Layers,
  Mail,
  Check,
  X,
  Clock,
  CheckCircle2,
  XCircle,
  CreditCard,
} from "lucide-react";
import MMiyotationApiClient from "@/lib/MMiyotationApiClient";

// ডার্ক মোডের জন্য ব্যাজ এবং আইকন স্টাইলিং কন্টেন্ট
const statusConfig = {
  pending: {
    badge:
      "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900/50",
    icon: Clock,
  },
  accepted: {
    badge:
      "bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-900/50",
    icon: CheckCircle2,
  },
  rejected: {
    badge:
      "bg-red-50 text-red-600 border-red-200 dark:bg-red-950/40 dark:text-red-400 dark:border-red-900/50",
    icon: XCircle,
  },
  paid: {
    badge:
      "bg-[#6ac045]/10 text-[#3f7a23] border-[#6ac045]/30 dark:bg-[#6ac045]/20 dark:text-[#84e05c] dark:border-[#6ac045]/40",
    icon: CreditCard,
  },
};

const Reqticketcard = ({ reqticket }) => {
  const {
    _id,
    title,
    transportType,
    from,
    to,
    price,
    quantity,
    image,
    userEmail,
    status,
  } = reqticket;

  const normalizedStatus = status?.toString().trim().toLowerCase();
  const totalPrice = Number(price) * Number(quantity);

  const [currentStatus, setCurrentStatus] = useState(normalizedStatus);
  const [isUpdating, setIsUpdating] = useState(false);
  const [actionError, setActionError] = useState("");

  const handleDecision = async (newStatus) => {
    setIsUpdating(true);
    setActionError("");
    try {
      const res = await MMiyotationApiClient(
        `/api/bookingticket/${_id}`,
        "PATCH",
        {
          status: newStatus,
        },
      );

      if (!res?.acknowledged && !res?.modifiedCount) {
        throw new Error("Update failed");
      }

      setCurrentStatus(newStatus);
    } catch (err) {
      console.error("Status update failed:", err);
      setActionError("Failed to update, please try again");
    } finally {
      setIsUpdating(false);
    }
  };

  const StatusIcon = statusConfig[currentStatus]?.icon ?? Clock;

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm hover:shadow-md border border-gray-100 dark:border-gray-800 overflow-hidden flex flex-col transition-all duration-300 h-full">
      {/* Image Block */}
      <div className="relative h-40 w-full shrink-0">
        <Image src={image} alt={title} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />

        {/* Vehicle Badge */}
        <span className="absolute top-3 left-3 bg-white/95 dark:bg-gray-900/95 backdrop-blur text-gray-800 dark:text-gray-100 text-xs font-semibold px-2.5 py-1 rounded-full capitalize flex items-center gap-1 shadow-sm border border-transparent dark:border-gray-800">
          <Bus size={12} className="text-[#6ac045]" />
          {transportType}
        </span>

        {/* Status Badge */}
        <span
          className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full capitalize border flex items-center gap-1 shadow-sm transition-colors ${
            statusConfig[currentStatus]?.badge ?? statusConfig.pending.badge
          }`}
        >
          <StatusIcon size={11} />
          {currentStatus}
        </span>

        <h3 className="absolute bottom-3 left-3 right-3 text-white text-base font-bold line-clamp-1 drop-shadow-md">
          {title}
        </h3>
      </div>

      {/* Content Block */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
          <MapPin size={14} className="text-[#6ac045] shrink-0" />
          <span className="line-clamp-1 font-medium">{from}</span>
          <span className="text-gray-300 dark:text-gray-600">→</span>
          <span className="line-clamp-1 font-medium">{to}</span>
        </div>

        {/* User Card info */}
        <div className="flex items-center gap-2.5 bg-gray-50 dark:bg-gray-950 rounded-xl px-3 py-2 border border-transparent dark:border-gray-800/60">
          <div className="w-7 h-7 rounded-full bg-[#6ac045]/15 dark:bg-[#6ac045]/20 flex items-center justify-center text-[#3f7a23] dark:text-[#6ac045] text-xs font-bold shrink-0">
            {userEmail?.charAt(0)?.toUpperCase() ?? "U"}
          </div>
          <div className="min-w-0">
            <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-wide leading-none mb-0.5">
              Requested by
            </p>
            <p className="text-xs text-gray-700 dark:text-gray-300 font-medium line-clamp-1 flex items-center gap-1">
              <Mail
                size={11}
                className="text-gray-400 dark:text-gray-500 shrink-0"
              />
              {userEmail}
            </p>
          </div>
        </div>

        {/* Quantity & Pricing */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="bg-gray-50 dark:bg-gray-950 rounded-xl px-3 py-2 border border-transparent dark:border-gray-800/60">
            <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-wide flex items-center gap-1 mb-0.5">
              <Layers size={10} />
              Quantity
            </p>
            <p className="text-sm font-bold text-gray-800 dark:text-gray-200">
              {quantity}
            </p>
          </div>
          <div className="bg-[#6ac045]/10 dark:bg-[#6ac045]/15 rounded-xl px-3 py-2">
            <p className="text-[10px] text-[#3f7a23]/70 dark:text-[#6ac045]/70 uppercase tracking-wide mb-0.5">
              Total price
            </p>
            <p className="text-sm font-bold text-[#3f7a23] dark:text-[#6ac045]">
              ৳{totalPrice}
            </p>
          </div>
        </div>

        {actionError && (
          <p className="text-xs text-red-500 dark:text-red-400 -mt-1">
            {actionError}
          </p>
        )}

        {/* Action Buttons */}
        {currentStatus === "pending" ? (
          <div className="flex gap-2 mt-auto pt-1">
            <button
              onClick={() => handleDecision("accepted")}
              disabled={isUpdating}
              className="flex-1 bg-[#6ac045] hover:bg-[#5aa838] text-white py-2 rounded-xl text-xs font-semibold transition-colors disabled:opacity-60 flex items-center justify-center gap-1.5 shadow-sm shadow-[#6ac045]/20"
            >
              <Check size={14} />
              Accept
            </button>
            <button
              onClick={() => handleDecision("rejected")}
              disabled={isUpdating}
              className="flex-1 bg-white dark:bg-transparent border border-red-200 dark:border-red-900/50 hover:bg-red-50 dark:hover:bg-red-950/30 text-red-600 dark:text-red-400 py-2 rounded-xl text-xs font-semibold transition-colors disabled:opacity-60 flex items-center justify-center gap-1.5"
            >
              <X size={14} />
              Reject
            </button>
          </div>
        ) : (
          <div
            className={`mt-auto pt-1 flex items-center gap-1.5 text-xs font-semibold ${
              currentStatus === "accepted"
                ? "text-blue-500 dark:text-blue-400"
                : currentStatus === "rejected"
                  ? "text-red-500 dark:text-red-400"
                  : "text-[#3f7a23] dark:text-[#6ac045]"
            }`}
          >
            <StatusIcon size={13} />
            Already {currentStatus}
          </div>
        )}
      </div>
    </div>
  );
};

export default Reqticketcard;
