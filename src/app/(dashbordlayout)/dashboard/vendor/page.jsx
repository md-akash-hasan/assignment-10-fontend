"use client";

import { EditProfileModal } from "@/components/dashbordcontent/EditeProfileModal";
import Title from "@/components/dashbordcontent/Title";
import { authClient } from "@/lib/auth-client";
import GetClientToken from "@/lib/GetClientToken";
import { useEffect, useState } from "react";

const VendorPage = () => {
  const [ticketCount, setTicketCount] = useState(0);
  const [booking, setBooking] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  useEffect(() => {
    if (!user?.email) return;

    // Fetch all stats simultaneously when user email is available
    GetClientToken(`/api/totalticket/${user.email}`).then((res) => {
      setTicketCount(res?.count ?? 0);
    });

    GetClientToken(`/api/bookingvandor/${user.email}`).then((res) => {
      setBooking(res?.count ?? 0);
    });

    GetClientToken(`/api/vandorpayment/${user.email}`).then((res) => {
      setTotalRevenue(res?.totalRevenue ?? 0);
    });
  }, [user?.email]);

  if (isPending) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-950">
        <span className="loading loading-spinner loading-lg text-[#6ac045]"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-800 dark:text-gray-100 transition-colors duration-300">
      {/* Page Title */}
      <Title
        title="My Profile"
        description="View and update your personal profile information."
      />

      <div className="max-w-3xl mx-auto p-4 sm:p-6 space-y-4">
        {/* Cover + Card */}
        <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm transition-colors">
          {/* Top Banner Gradient */}
          <div className="h-16 sm:h-24 bg-gradient-to-r from-[#6ac045] to-emerald-500" />

          {/* Profile Details Area */}
          <div className="px-4 sm:px-6 pb-6">
            {/* Avatar + Name Row */}
            <div className="flex flex-col sm:flex-row sm:items-end gap-3 -mt-8 sm:-mt-10 mb-6">
              <div className="size-20 sm:size-24 rounded-2xl border-4 border-white dark:border-gray-900 bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-200 text-3xl font-bold flex items-center justify-center overflow-hidden shrink-0 shadow-sm">
                {user?.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt={user.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span>{user?.name?.charAt(0).toUpperCase()}</span>
                )}
              </div>
              <div className="pb-1">
                <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-gray-50">
                  {user?.name}
                </h1>
                <span className="inline-block mt-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#6ac045] text-white capitalize shadow-sm">
                  {user?.role}
                </span>
              </div>
            </div>

            {/* Information Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Email Card */}
              <div className="bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800/40 rounded-xl p-4 space-y-1 transition-colors">
                <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Email Address
                </p>
                <p className="text-sm font-semibold break-all text-gray-700 dark:text-gray-300">
                  {user?.email}
                </p>
              </div>

              {/* Premium Status Card */}
              <div className="bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800/40 rounded-xl p-4 space-y-1 transition-colors">
                <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Premium Badge
                </p>
                <div className="pt-0.5">
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                      user?.isPremium
                        ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/30"
                        : "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
                    }`}
                  >
                    {user?.isPremium ? "✓ Active" : "✗ Not Active"}
                  </span>
                </div>
              </div>

              {/* Update Log Card */}
              <div className="bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800/40 rounded-xl p-4 space-y-1 transition-colors">
                <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Last Updated
                </p>
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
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

            {/* Edit Action Button Trigger */}
            <div className="mt-4">
              <EditProfileModal user={user} />
            </div>
          </div>
        </div>

        {/* Analytical Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { label: "Tickets Added", value: ticketCount },
            { label: "Confirmed Bookings", value: booking },
            { label: "Total Revenue", value: `৳${totalRevenue}` },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800/80 rounded-2xl p-5 text-center shadow-sm transition-colors"
            >
              <p className="text-2xl sm:text-3xl font-extrabold text-[#6ac045] dark:text-[#7ae053] tabular-nums">
                {stat.value}
              </p>
              <p className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mt-1.5">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VendorPage;
