"use client";

import MMiyotationApiClient from "@/lib/MMiyotationApiClient";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

const UserCard = ({ users: initialUsers }) => {
  const router = useRouter();
  const [users, setUsers] = useState(initialUsers);
  const [loadingId, setLoadingId] = useState(null);
  const [actionType, setActionType] = useState(null);

  const updateRole = async (id, role) => {
    setLoadingId(id);
    setActionType("role");
    try {
      const res = await MMiyotationApiClient(`/api/admin/user/${id}`, "PATCH", {
        role,
      });
      if (!res.modifiedCount) {
        toast.error("Role update failed!");
        return;
      }
      setUsers((prev) => prev.map((u) => (u._id === id ? { ...u, role } : u)));
      router.refresh();
    } catch {
      toast.error("Failed to update role. Try again.");
    } finally {
      setLoadingId(null);
      setActionType(null);
    }
  };

  const markAsFraud = async (id) => {
    toast(
      (t) => (
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
            Mark this vendor as fraud? All tickets will be hidden.
          </p>
          <div className="flex justify-end gap-2">
            <button
              onClick={() => toast.dismiss(t.id)}
              className="rounded bg-gray-200 px-3 py-1 text-xs font-semibold text-gray-700 dark:bg-gray-700 dark:text-gray-200"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                toast.dismiss(t.id);
                executeMarkAsFraud(id);
              }}
              className="rounded bg-red-600 px-3 py-1 text-xs font-semibold text-white"
            >
              Yes, Mark Fraud
            </button>
          </div>
        </div>
      ),
      { duration: Infinity },
    );
  };

  const executeMarkAsFraud = async (id) => {
    setLoadingId(id);
    setActionType("fraud");
    try {
      const res = await MMiyotationApiClient(`/api/fraute/${id}`, "POST", {
        fraute: true,
      });
      if (!res || res.modifiedCount === 0) {
        toast.error("Failed to update status!");
        return;
      }
      setUsers((prev) =>
        prev.map((u) => (u._id === id ? { ...u, fraute: true } : u)),
      );
      toast.success("Vendor has been marked as fraud.");
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("An error occurred. Try again.");
    } finally {
      setLoadingId(null);
      setActionType(null);
    }
  };

  const getRoleStyle = (role) => {
    switch (role) {
      case "admin":
        return "bg-purple-100 text-purple-700 ring-1 ring-purple-200 dark:bg-purple-900/40 dark:text-purple-300 dark:ring-purple-700";
      case "vendor":
        return "bg-blue-100 text-blue-700 ring-1 ring-blue-200 dark:bg-blue-900/40 dark:text-blue-300 dark:ring-blue-700";
      default:
        return "bg-gray-100 text-gray-700 ring-1 ring-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:ring-gray-600";
    }
  };

  if (!users.length) {
    return (
      <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/50">
        <p className="text-lg text-gray-500 dark:text-gray-400">
          No users found.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* ===== MOBILE CARD VIEW ===== */}
      <div className="space-y-4 md:hidden">
        {users.map((user) => {
          const isVendor = user.role === "vendor";
          const isFraud = user.fraute === true;
          const isLoading = loadingId === user._id;

          return (
            <article
              key={user._id}
              className={`overflow-hidden rounded-2xl border bg-white shadow-md transition-all hover:shadow-lg
                dark:bg-gray-900 dark:shadow-black/30
                ${
                  isFraud
                    ? "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/30"
                    : "border-gray-200 dark:border-gray-700"
                }`}
            >
              {/* User Info */}
              <div className="flex items-center gap-4 p-4">
                <img
                  src={user.profileImage || "/default-avatar.png"}
                  alt={user.name}
                  className="h-14 w-14 rounded-full border-2 border-white object-cover shadow dark:border-gray-700"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 dark:text-gray-100">
                    {user.name}
                  </h3>
                  <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                    {user.email}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <span
                      className={`rounded-full px-3 py-0.5 text-xs font-semibold capitalize ${getRoleStyle(user.role)}`}
                    >
                      {user.role}
                    </span>
                    {isFraud && (
                      <span className="rounded-full bg-red-500 px-3 py-0.5 text-xs font-semibold text-white dark:bg-red-600">
                        Fraud
                      </span>
                    )}
                    <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-medium capitalize text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                      {user.ispremium || "free"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="border-t border-gray-100 p-4 dark:border-gray-800">
                <div className="flex flex-col gap-2">
                  <button
                    disabled={isLoading || user.role === "admin"}
                    onClick={() => updateRole(user._id, "admin")}
                    className="w-full rounded-xl bg-purple-600 py-2.5 text-sm font-semibold text-white transition-all
                      hover:bg-purple-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50
                      dark:bg-purple-700 dark:hover:bg-purple-600"
                  >
                    {isLoading && actionType === "role"
                      ? "Loading..."
                      : "Make Admin"}
                  </button>
                  <button
                    disabled={isLoading || user.role === "vendor"}
                    onClick={() => updateRole(user._id, "vendor")}
                    className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white transition-all
                      hover:bg-blue-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50
                      dark:bg-blue-700 dark:hover:bg-blue-600"
                  >
                    {isLoading && actionType === "role"
                      ? "Loading..."
                      : "Make Vendor"}
                  </button>
                  {isVendor && (
                    <button
                      disabled={isLoading || isFraud}
                      onClick={() => markAsFraud(user._id)}
                      className="w-full rounded-xl bg-red-600 py-2.5 text-sm font-semibold text-white transition-all
                        hover:bg-red-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50
                        dark:bg-red-700 dark:hover:bg-red-600"
                    >
                      {isLoading && actionType === "fraud"
                        ? "Loading..."
                        : isFraud
                          ? "Already Fraud"
                          : "Mark as Fraud"}
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* ===== DESKTOP TABLE VIEW ===== */}
      <div
        className="hidden overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl shadow-gray-100 md:block
        dark:border-gray-700 dark:bg-gray-900 dark:shadow-black/30"
      >
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 text-sm dark:divide-gray-700">
            <thead className="sticky top-0 z-10 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
              <tr>
                {["User", "Email", "Role", "Plan", "Actions"].map((heading) => (
                  <th
                    key={heading}
                    className={`px-6 py-5 text-left font-medium text-gray-600 dark:text-gray-300
                      ${heading === "Actions" ? "text-center" : ""}`}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {users.map((user) => {
                const isVendor = user.role === "vendor";
                const isFraud = user.fraute === true;
                const isLoading = loadingId === user._id;

                return (
                  <tr
                    key={user._id}
                    className={`group transition-all
                      hover:bg-blue-50/50 dark:hover:bg-gray-800/60
                      ${isFraud ? "bg-red-50 dark:bg-red-950/20" : ""}`}
                  >
                    {/* Name + Avatar */}
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <img
                          src={user.profileImage || "/default-avatar.png"}
                          alt={user.name}
                          className="h-11 w-11 rounded-full border border-gray-200 object-cover transition-transform group-hover:scale-105 dark:border-gray-700"
                        />
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-gray-100">
                            {user.name}
                          </p>
                          {isFraud && (
                            <span className="text-xs font-medium text-red-500 dark:text-red-400">
                              Fraud Vendor
                            </span>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="px-6 py-5">
                      <p className="max-w-[220px] truncate text-gray-700 dark:text-gray-300">
                        {user.email}
                      </p>
                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        {user.emailVerified ? "Verified" : "Not verified"}
                      </p>
                    </td>

                    {/* Role */}
                    <td className="px-6 py-5">
                      <span
                        className={`inline-flex rounded-full px-4 py-1.5 text-xs font-semibold capitalize ${getRoleStyle(user.role)}`}
                      >
                        {user.role}
                      </span>
                    </td>

                    {/* Plan */}
                    <td className="px-6 py-5">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium capitalize text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                        {user.ispremium || "free"}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-5">
                      <div className="flex flex-wrap justify-center gap-2">
                        <button
                          disabled={isLoading || user.role === "admin"}
                          onClick={() => updateRole(user._id, "admin")}
                          className="rounded-xl bg-purple-600 px-4 py-2 text-xs font-semibold text-white transition-all
                            hover:bg-purple-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50
                            dark:bg-purple-700 dark:hover:bg-purple-600"
                        >
                          Make Admin
                        </button>
                        <button
                          disabled={isLoading || user.role === "vendor"}
                          onClick={() => updateRole(user._id, "vendor")}
                          className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-all
                            hover:bg-blue-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50
                            dark:bg-blue-700 dark:hover:bg-blue-600"
                        >
                          Make Vendor
                        </button>
                        {isVendor && (
                          <button
                            disabled={isLoading || isFraud}
                            onClick={() => markAsFraud(user._id)}
                            className="rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white transition-all
                              hover:bg-red-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50
                              dark:bg-red-700 dark:hover:bg-red-600"
                          >
                            {isFraud ? "Fraud" : "Mark as Fraud"}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
