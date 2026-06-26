"use client";

import { authClient } from "@/lib/auth-client";
import {
  User,
  Ticket,
  CreditCard,
  LayoutDashboard,
  PlusCircle,
  ListChecks,
  BookCheck,
  BarChart2,
  Users,
  Settings,
  Megaphone,
} from "lucide-react";
import { Avatar } from "@heroui/react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { MdOutlineHome, MdWorkspacePremium } from "react-icons/md";
import { GoSignOut } from "react-icons/go";

const SideBerPage = () => {
  let path = usePathname();
  let router = useRouter();
  const { data: session } = authClient.useSession();
  let user = session?.user;

  const dashboardItems = {
    user: [
      { icon: User, label: "Profile", link: "/dashboard/user" },
      {
        icon: Ticket,
        label: "My Booked Tickets",
        link: "/dashboard/user/bookedticket",
      },
      {
        icon: CreditCard,
        label: "Transaction History",
        link: "/dashboard/user/transaction",
      },
    ],

    vendor: [
      {
        icon: LayoutDashboard,
        label: "Profile",
        link: "/dashboard/vendor",
      },
      {
        icon: PlusCircle,
        label: "Add Ticket",
        link: "/dashboard/vendor/addtickets",
      },
      {
        icon: ListChecks,
        label: "My Added Tickets",
        link: "/dashboard/vendor/myaddedticket",
      },
      {
        icon: BookCheck,
        label: "Requested Bookings",
        link: "/dashboard/vendor/requestedbooking",
      },
      {
        icon: BarChart2,
        label: "Revenue Overview",
        link: "/dashboard/vendor/revenue",
      },
      {
        icon: MdWorkspacePremium,
        label: "Premium Plan",
        link: "/dashboard/vendor/premiumplan",
      },
    ],

    admin: [
      { icon: Settings, label: "Profile", link: "/dashboard/admin" },
      {
        icon: Ticket,
        label: "Manage Tickets",
        link: "/dashboard/admin/managetickets",
      },
      {
        icon: Users,
        label: "Manage Users",
        link: "/dashboard/admin/manageusers",
      },
      {
        icon: Megaphone,
        label: "Advertise Tickets",
        link: "/dashboard/admin/advertisetickets",
      },
    ],
  };

  const navItems = dashboardItems[user?.role] || [];

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/auth/login");
        },
      },
    });
  };

  return (
    <div className="drawer-side is-drawer-close:overflow-visible z-50">
      <label
        htmlFor="my-drawer-4"
        aria-label="close sidebar"
        className="drawer-overlay"
      ></label>

      <div className="flex min-h-full flex-col items-start bg-gray-50 dark:bg-gray-950 text-gray-800 dark:text-gray-100 is-drawer-close:w-14 is-drawer-open:w-64 border-r border-gray-200/80 dark:border-gray-900 transition-all duration-300">
        {/* Logo area */}
        <div className="flex items-center gap-3 px-3 py-4 w-full border-b border-gray-200 dark:border-gray-900">
          <div className="size-8 rounded-xl bg-[#6ac045] flex items-center justify-center shrink-0 shadow-sm">
            <span className="text-white font-bold text-sm capitalize">
              {user?.role ? user.role[0] : "U"}
            </span>
          </div>
          <span className="flex flex-col is-drawer-close:hidden text-base whitespace-nowrap">
            <span className="font-bold tracking-wide">Dashboard</span>
            <span className="font-semibold text-[11px] text-[#6ac045] dark:text-[#7ae053] capitalize">
              {user?.role} Role
            </span>
          </span>
        </div>

        {/* Nav items */}
        <ul className="menu w-full grow p-2 gap-1 flex flex-col list-none">
          {navItems.map((item) => (
            <li key={item.label} className="w-full">
              <Link
                href={item.link}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 w-full transition-all duration-200 is-drawer-close:tooltip is-drawer-close:tooltip-right ${
                  path === item.link
                    ? "bg-[#6ac045]/10 text-[#6ac045] dark:text-[#7ae053] font-semibold"
                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-900 hover:text-gray-900 dark:hover:text-gray-100"
                }`}
                data-tip={item.label}
              >
                <item.icon className="size-5 shrink-0" />
                <span className="is-drawer-close:hidden text-sm font-medium whitespace-nowrap">
                  {item.label}
                </span>
              </Link>
            </li>
          ))}

          {/* Divider */}
          <div className="flex items-center gap-3 my-2 px-2">
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
            <span className="text-xs text-gray-400 dark:text-gray-600 font-medium uppercase tracking-wider">
              or
            </span>
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
          </div>

          {/* Back to Home */}
          <li className="w-full">
            <Link
              href={`/`}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 w-full text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-900 hover:text-gray-900 dark:hover:text-gray-100 transition-colors is-drawer-close:tooltip is-drawer-close:tooltip-right"
              data-tip="Back to Home"
            >
              <MdOutlineHome className="size-5 shrink-0" />
              <span className="is-drawer-close:hidden text-sm font-medium whitespace-nowrap">
                Back to Home
              </span>
            </Link>
          </li>

          {/* Log Out Button */}
          <li className="w-full mt-auto">
            <button
              onClick={handleSignOut}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 w-full text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors text-left is-drawer-close:tooltip is-drawer-close:tooltip-right"
              data-tip="Log Out"
            >
              <GoSignOut className="size-5 shrink-0" />
              <span className="is-drawer-close:hidden text-sm font-medium whitespace-nowrap">
                Log Out
              </span>
            </button>
          </li>
        </ul>

        {/* Bottom user section */}
        <div className="w-full border-t border-gray-200 dark:border-gray-900 p-2 bg-gray-100/50 dark:bg-gray-900/30">
          <button
            className="flex items-center gap-3 rounded-xl px-2 py-2 w-full hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors text-left is-drawer-close:tooltip is-drawer-close:tooltip-right"
            data-tip="Account"
            type="button"
          >
            <Avatar size="sm" className="shrink-0">
              <Avatar.Image alt={user?.name} src={user?.profileImage} />
              <Avatar.Fallback className="bg-[#6ac045] text-white">
                {user?.name?.slice(0, 2).toUpperCase() || "US"}
              </Avatar.Fallback>
            </Avatar>
            <div className="is-drawer-close:hidden overflow-hidden">
              <p className="text-sm font-bold text-gray-800 dark:text-gray-200 truncate">
                {user?.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 truncate">
                {user?.email}
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SideBerPage;
