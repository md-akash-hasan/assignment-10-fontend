"use client";

import { EditProfileModal } from "@/components/dashbordcontent/EditeProfileModal";

import Title from "@/components/dashbordcontent/Title";
import { authClient } from "@/lib/auth-client";
import GetClientToken from "@/lib/GetClientToken";
// import Getapi from "@/lib/Getapi";
import { useEffect, useState } from "react";

const VendorPage = () => {
  const [ticketCount, setTicketCount] = useState(0);
  const [booking, setbooking] = useState(0);
  const [totalRevenue, settotalRevenue] = useState(0);
  // console.log(totalRevenue);
  // console.log(booking);
  // console.log(ticketCount);
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  useEffect(() => {
    if (user?.email) {
      GetClientToken(`/api/totalticket/${user.email}`).then((res) => {
        setTicketCount(res?.count ?? 0);
      });
    }
    if (user?.email) {
      GetClientToken(`/api/bookingvandor/${user.email}`).then((res) => {
        setbooking(res?.count ?? 0);
      });
    }
    if (user?.email) {
      GetClientToken(`/api/vandorpayment/${user.email}`).then((res) => {
        settotalRevenue(res?.totalRevenue ?? 0);
      });
    }
  }, [user?.email]);

  if (isPending) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div>
      <Title
        title="My Profile"
        description="View and update your personal profile information."
      />
      <div className="max-w-3xl mx-auto p-4 sm:p-6 space-y-3">
        {/* Cover + Card */}
        <div className="rounded-2xl overflow-hidden border border-base-300">
          {/* Cover */}
          <div className="h-10 sm:h-20 bg-gradient-to-r from-[#6ac045] to-emerald-400" />

          {/* Profile Info */}
          <div className="bg-base-100 px-4 sm:px-6 pb-6">
            {/* Avatar + Name */}
            <div className="flex flex-col sm:flex-row sm:items-end gap-3 -mt-9 mb-5">
              <div className="size-20 rounded-2xl border-4 border-base-100 bg-primary text-primary-content text-3xl font-bold flex items-center justify-center overflow-hidden shrink-0 mt-3">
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
              <div className="sm:pb-1">
                <h1 className="text-lg sm:text-xl font-bold">{user?.name}</h1>
                <span className="badge badge-sm bg-[#6ac045] text-white border-none capitalize">
                  {user?.role}
                </span>
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-base-200 rounded-xl p-4 space-y-1">
                <p className="text-[11px] text-base-content/50 uppercase tracking-wide">
                  Email
                </p>
                <p className="text-sm font-medium break-all">{user?.email}</p>
              </div>

              <div className="bg-base-200 rounded-xl p-4 space-y-1">
                <p className="text-[11px] text-base-content/50 uppercase tracking-wide">
                  Premium
                </p>
                <span
                  className={`badge badge-sm ${user?.isPremium ? "badge-success" : "badge-ghost"}`}
                >
                  {user?.isPremium ? "✓ Active" : "✗ Not Active"}
                </span>
              </div>

              <div className="bg-base-200 rounded-xl p-4 space-y-1">
                <p className="text-[11px] text-base-content/50 uppercase tracking-wide">
                  Last Updated
                </p>
                <p className="text-sm font-medium">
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

            {/* Edit Button */}
            {/* <button className="btn btn-outline btn-sm w-full mt-4 rounded-xl">
            Edit Profile
          </button> */}
            <EditProfileModal user={user} />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Tickets Added", value: `${ticketCount}` },
            { label: "Confam Bookings", value: `${booking}` },
            { label: "Revenue", value: `${totalRevenue}` },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-base-100 border border-base-300 rounded-2xl p-4 text-center"
            >
              <p className="text-2xl font-bold text-[#6ac045]">{stat.value}</p>
              <p className="text-[11px] text-base-content/50 mt-1">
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
