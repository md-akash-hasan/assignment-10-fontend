"use client";

import { EditProfileModal } from "@/components/dashbordcontent/EditeProfileModal";
import Title from "@/components/dashbordcontent/Title";
import { authClient } from "@/lib/auth-client";
import { useState, useEffect } from "react";
import { Ticket, ShoppingBag, Mail, Shield, Clock, Star } from "lucide-react";
import Image from "next/image";
import GetClientToken from "@/lib/GetClientToken";

const UserPage = () => {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [ticketCount, setTicketCount] = useState(0);
  const [bookingCount, setBookingCount] = useState(0);

  const isPremium =
    user?.isPremium === true ||
    user?.ispremium === "premium" ||
    user?.ispremium === true;

  useEffect(() => {
    if (!user?.email) return;

    GetClientToken(`/api/booking/${user.email}`).then((res) => {
      setTicketCount(res?.count ?? 0);
    });

    GetClientToken(`/api/Totalbooking/${user.email}`).then((ress) => {
      setBookingCount(ress?.count ?? 0);
    });
  }, [user?.email]);

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
        <span className="loading loading-spinner loading-lg text-[#6ac045]" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
        <p className="text-gray-500 dark:text-gray-400">
          User not found. Please login again.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-800 dark:text-gray-100 transition-colors duration-300">
      <Title
        title="My Profile"
        description="View and update your personal profile information."
      />

      <div className="mx-auto max-w-3xl space-y-4 p-4 sm:p-6">
        {/* Profile Card */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 dark:border-gray-900 bg-white dark:bg-gray-900 shadow-sm">
          {/* Cover */}
          <div className="relative h-12 bg-gradient-to-r from-[#6ac045] to-emerald-400 dark:from-[#5aa838] dark:to-emerald-600 sm:h-20">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
                backgroundSize: "30px 30px",
              }}
            />
          </div>

          <div className="bg-white dark:bg-gray-900 px-4  mt-4 pb-6 sm:px-6">
            {/* Avatar + Name */}
            <div className="-mt-8 mb-6 flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-white dark:border-gray-900 bg-[#6ac045] text-3xl font-bold text-white shadow-md">
                {user?.profileImage ? (
                  <Image
                    src={user.profileImage}
                    alt={user?.name || "Profile"}
                    width={80}
                    height={80}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span>{user?.name?.charAt(0)?.toUpperCase() ?? "U"}</span>
                )}
              </div>

              <div className="flex-1 sm:pb-1">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100 ">
                      {user?.name}
                    </h1>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#6ac045]/20 bg-[#6ac045]/10 dark:bg-[#6ac045]/20 px-2.5 py-0.5 text-xs font-semibold capitalize text-[#3f7a23] dark:text-[#7ae053]">
                        <Shield size={10} />
                        {user?.role}
                      </span>
                      {isPremium && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-950/30 px-2.5 py-0.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
                          <Star size={10} />
                          Premium
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Info Grid */}
            <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {/* Email Box */}
              <div className="space-y-1.5 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/40 p-4">
                <div className="flex items-center gap-1.5">
                  <Mail
                    size={12}
                    className="text-[#6ac045] dark:text-[#7ae053]"
                  />
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500">
                    Email
                  </p>
                </div>
                <p className="break-all text-sm font-medium text-gray-700 dark:text-gray-300">
                  {user?.email}
                </p>
              </div>

              {/* Premium Status Box */}
              <div className="space-y-1.5 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/40 p-4">
                <div className="flex items-center gap-1.5">
                  <Star
                    size={12}
                    className="text-[#6ac045] dark:text-[#7ae053]"
                  />
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500">
                    Premium
                  </p>
                </div>
                <div>
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${
                      isPremium
                        ? "border border-green-200 dark:border-green-900/50 bg-green-50 dark:bg-green-950/20 text-green-600 dark:text-green-400"
                        : "border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500"
                    }`}
                  >
                    {isPremium ? "✓ Active" : "✗ Not Active"}
                  </span>
                </div>
              </div>

              {/* Last Updated Box */}
              <div className="space-y-1.5 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/40 p-4">
                <div className="flex items-center gap-1.5">
                  <Clock
                    size={12}
                    className="text-[#6ac045] dark:text-[#7ae053]"
                  />
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500">
                    Last Updated
                  </p>
                </div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {user?.updatedAt
                    ? new Date(user.updatedAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })
                    : "N/A"}
                </p>
              </div>
            </div>

            <EditProfileModal user={user} />
          </div>
        </div>

        {/* Bottom Stats Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {/* Total Tickets Booking */}
          <div className="rounded-2xl border border-gray-100 dark:border-gray-900 bg-white dark:bg-gray-900 p-4 text-center shadow-sm transition-shadow hover:shadow-md dark:hover:shadow-black/30">
            <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-[#6ac045]/10 dark:bg-[#6ac045]/20">
              <Ticket
                size={16}
                className="text-[#6ac045] dark:text-[#7ae053]"
              />
            </div>
            <p className="text-2xl font-bold text-[#6ac045] dark:text-[#7ae053]">
              {bookingCount}
            </p>
            <p className="mt-0.5 text-[11px] text-gray-400 dark:text-gray-500">
              Total Tickets booking
            </p>
          </div>

          {/* Confirm Bookings */}
          <div className="rounded-2xl border border-gray-100 dark:border-gray-900 bg-white dark:bg-gray-900 p-4 text-center shadow-sm transition-shadow hover:shadow-md dark:hover:shadow-black/30">
            <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/30">
              <ShoppingBag
                size={16}
                className="text-blue-500 dark:text-blue-400"
              />
            </div>
            <p className="text-2xl font-bold text-blue-500 dark:text-blue-400">
              {ticketCount}
            </p>
            <p className="mt-0.5 text-[11px] text-gray-400 dark:text-gray-500">
              Confam Bookings
            </p>
          </div>

          {/* Plan Status */}
          <div className="rounded-2xl border border-gray-100 dark:border-gray-900 bg-white dark:bg-gray-900 p-4 text-center shadow-sm transition-shadow hover:shadow-md dark:hover:shadow-black/30">
            <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-950/30">
              <Star size={16} className="text-amber-500 dark:text-amber-400" />
            </div>
            <p className="text-2xl font-bold text-amber-500 dark:text-amber-400">
              {isPremium ? "Pro" : "Free"}
            </p>
            <p className="mt-0.5 text-[11px] text-gray-400 dark:text-gray-500">
              Plan
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserPage;
