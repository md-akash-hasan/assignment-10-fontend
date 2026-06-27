"use client";

import { EditProfileModal } from "@/components/dashbordcontent/EditeProfileModal";
import Title from "@/components/dashbordcontent/Title";
import { authClient } from "@/lib/auth-client";

import { useState, useEffect } from "react";
import {
  Users,
  Ticket,
  Mail,
  Shield,
  Clock,
  Star,
  BarChart2,
} from "lucide-react";
import Image from "next/image";
import GetClientToken from "@/lib/GetClientToken";

const AdminPage = () => {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [totalUsers, setTotalUsers] = useState(0);
  const [totalTickets, setTotalTickets] = useState(0);

  useEffect(() => {
    GetClientToken(`/api/alluser`).then((res) => {
      setTotalUsers(Array.isArray(res) ? res.length : 0);
    });
    GetClientToken(`/api/alltickets/collaction`).then((res) => {
      setTotalTickets(Array.isArray(res) ? res.length : 0);
    });
  }, []);

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-transparent">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-transparent">
        <p className="text-gray-500 dark:text-gray-400 font-medium">
          User not found. Please login again.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-transparent text-gray-800 dark:text-gray-100 transition-colors duration-300">
      <Title
        title="Admin Profile"
        description="View and manage your admin account information."
      />

      <div className="mx-auto max-w-3xl space-y-5 p-4 sm:p-6">
        {/* Profile Card */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm transition-colors">
          {/* Cover Header */}
          <div className="relative h-28 bg-gradient-to-r from-[#6ac045] to-emerald-400 sm:h-36">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
                backgroundSize: "30px 30px",
              }}
            />
          </div>

          <div className="bg-white dark:bg-gray-900 px-4 pb-6 sm:px-6 transition-colors">
            {/* Avatar + Name section */}
            <div className="-mt-6 mb-6 flex flex-col gap-3 sm:flex-row sm:items-end">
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
                  <span>{user?.name?.charAt(0)?.toUpperCase() ?? "A"}</span>
                )}
              </div>

              <div className="flex-1 sm:pb-1">
                <h1 className="text-xl font-bold text-gray-900 dark:text-gray-50">
                  {user?.name}
                </h1>
                <div className="mt-1 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-red-200 dark:border-red-900/40 bg-red-50 dark:bg-red-950/30 px-2.5 py-0.5 text-xs font-semibold capitalize text-red-600 dark:text-red-400">
                    <Shield size={10} />
                    {user?.role}
                  </span>
                </div>
              </div>
            </div>

            {/* Info Grid Boxes */}
            <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {/* Email */}
              <div className="space-y-1.5 rounded-xl border border-gray-100 dark:border-gray-800/60 bg-gray-50 dark:bg-gray-950/40 p-4">
                <div className="flex items-center gap-1.5">
                  <Mail size={12} className="text-[#6ac045]" />
                  <p className="text-[11px] font-bold uppercase tracking-wide text-gray-400 dark:text-gray-500">
                    Email
                  </p>
                </div>
                <p className="break-all text-sm font-medium text-gray-700 dark:text-gray-300">
                  {user?.email}
                </p>
              </div>

              {/* Access Level */}
              <div className="space-y-1.5 rounded-xl border border-gray-100 dark:border-gray-800/60 bg-gray-50 dark:bg-gray-950/40 p-4">
                <div className="flex items-center gap-1.5">
                  <Star size={12} className="text-[#6ac045]" />
                  <p className="text-[11px] font-bold uppercase tracking-wide text-gray-400 dark:text-gray-500">
                    Access Level
                  </p>
                </div>
                <div>
                  <span className="inline-flex items-center rounded-full border border-red-200 dark:border-red-900/40 bg-red-50 dark:bg-red-950/30 px-2 py-0.5 text-xs font-semibold text-red-600 dark:text-red-400">
                    Full Access
                  </span>
                </div>
              </div>

              {/* Last Updated */}
              <div className="space-y-1.5 rounded-xl border border-gray-100 dark:border-gray-800/60 bg-gray-50 dark:bg-gray-950/40 p-4">
                <div className="flex items-center gap-1.5">
                  <Clock size={12} className="text-[#6ac045]" />
                  <p className="text-[11px] font-bold uppercase tracking-wide text-gray-400 dark:text-gray-500">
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

        {/* Bottom Analytics Stats */}
        <div className="grid grid-cols-3 gap-3">
          {/* Total Tickets */}
          <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 text-center shadow-sm transition-all hover:shadow-md">
            <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-[#6ac045]/10 dark:bg-[#6ac045]/20">
              <Ticket size={16} className="text-[#6ac045]" />
            </div>
            <p className="text-2xl font-black text-[#6ac045]">{totalTickets}</p>
            <p className="mt-0.5 text-[11px] font-medium text-gray-400 dark:text-gray-500">
              Total Tickets
            </p>
          </div>

          {/* Total Users */}
          <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 text-center shadow-sm transition-all hover:shadow-md">
            <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/40">
              <Users size={16} className="text-blue-500 dark:text-blue-400" />
            </div>
            <p className="text-2xl font-black text-blue-500 dark:text-blue-400">
              {totalUsers}
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-gray-400 dark:text-gray-500">
              Total Users
            </p>
          </div>

          {/* Admin Role */}
          <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 text-center shadow-sm transition-all hover:shadow-md">
            <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 dark:bg-red-950/40">
              <BarChart2 size={16} className="text-red-500 dark:text-red-400" />
            </div>
            <p className="text-2xl font-black text-red-500 dark:text-red-400">
              Admin
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-gray-400 dark:text-gray-500">
              Role
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
