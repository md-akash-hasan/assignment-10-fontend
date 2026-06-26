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
      <div className="flex min-h-screen items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">User not found. Please login again.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Title
        title="Admin Profile"
        description="View and manage your admin account information."
      />

      <div className="mx-auto max-w-3xl space-y-4 p-4 sm:p-6">
        {/* Profile Card */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          {/* Cover */}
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

          <div className="bg-white px-4 pb-6 sm:px-6">
            {/* Avatar + Name */}
            <div className="-mt-6 mb-6 flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-[#6ac045] text-3xl font-bold text-white shadow-md">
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
                <h1 className="text-xl font-bold text-gray-800">
                  {user?.name}
                </h1>
                <div className="mt-1 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-semibold capitalize text-red-600">
                    <Shield size={10} />
                    {user?.role}
                  </span>
                </div>
              </div>
            </div>

            {/* Info Grid */}
            <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="space-y-1.5 rounded-xl border border-gray-100 bg-gray-50 p-4">
                <div className="flex items-center gap-1.5">
                  <Mail size={12} className="text-[#6ac045]" />
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                    Email
                  </p>
                </div>
                <p className="break-all text-sm font-medium text-gray-700">
                  {user?.email}
                </p>
              </div>

              <div className="space-y-1.5 rounded-xl border border-gray-100 bg-gray-50 p-4">
                <div className="flex items-center gap-1.5">
                  <Star size={12} className="text-[#6ac045]" />
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                    Access Level
                  </p>
                </div>
                <span className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-2 py-0.5 text-xs font-semibold text-red-600">
                  Full Access
                </span>
              </div>

              <div className="space-y-1.5 rounded-xl border border-gray-100 bg-gray-50 p-4">
                <div className="flex items-center gap-1.5">
                  <Clock size={12} className="text-[#6ac045]" />
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                    Last Updated
                  </p>
                </div>
                <p className="text-sm font-medium text-gray-700">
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

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-sm transition-shadow hover:shadow-md">
            <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-[#6ac045]/10">
              <Ticket size={16} className="text-[#6ac045]" />
            </div>
            <p className="text-2xl font-bold text-[#6ac045]">{totalTickets}</p>
            <p className="mt-0.5 text-[11px] text-gray-400">Total Tickets</p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-sm transition-shadow hover:shadow-md">
            <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50">
              <Users size={16} className="text-blue-500" />
            </div>
            <p className="text-2xl font-bold text-blue-500">{totalUsers}</p>
            <p className="mt-0.5 text-[11px] text-gray-400">Total Users</p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-sm transition-shadow hover:shadow-md">
            <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-red-50">
              <BarChart2 size={16} className="text-red-500" />
            </div>
            <p className="text-2xl font-bold text-red-500">Admin</p>
            <p className="mt-0.5 text-[11px] text-gray-400">Role</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
