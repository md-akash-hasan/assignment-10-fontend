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
      { icon: User, label: " Profile", link: "/dashboard/user" },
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
      { icon: Settings, label: " Profile", link: "/dashboard/admin" },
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
          router.push("/auth/login"); // redirect to login page
        },
      },
    });
  };
  return (
    <div className="drawer-side is-drawer-close:overflow-visible">
      <label
        htmlFor="my-drawer-4"
        aria-label="close sidebar"
        className="drawer-overlay"
      ></label>

      <div className="flex min-h-full flex-col items-start bg-base-200 is-drawer-close:w-14 is-drawer-open:w-64 transition-all duration-300">
        {/* Logo area */}
        <div className="flex items-center gap-3 px-3 py-4 w-full border-b border-base-300">
          <div className="size-8 rounded-xl bg-primary flex items-center justify-center shrink-0">
            <span className="text-primary-content font-bold text-sm">
              {user?.role[0]}
            </span>
          </div>
          <span className="flex flex-col is-drawer-close:hidden text-base whitespace-nowrap">
            <span className=" font-bold">Dashboard</span>
            <span className="font-semibold text-[11px] text-[#6ac045]">
              {" "}
              {user?.role}
            </span>
          </span>
        </div>

        {/* Nav items */}
        <ul className="menu w-full grow p-2 gap-1">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.link}
                className={` ${path == item.link && "text-[#6ac045]"}    is-drawer-close:tooltip is-drawer-close:tooltip-right flex items-center gap-3 rounded-xl px-3 py-2.5 w-full hover:bg-base-300 transition-colors`}
                data-tip={item.tip}
              >
                <item.icon className="size-5 shrink-0" />
                <span className="is-drawer-close:hidden text-sm font-medium whitespace-nowrap">
                  {item.label}
                </span>
              </Link>
            </li>
          ))}
          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-gray-300" />
            <span className="text-sm text-gray-500 font-medium">or</span>
            <div className="flex-1 h-px bg-gray-300" />
          </div>
          <div className="flex justify-center ">
            <Link
              href={`/`}
              className="is-drawer-close:tooltip is-drawer-close:tooltip-right flex items-center gap-3 rounded-xl px-3 py-2.5 w-full hover:bg-base-300 transition-colors"
              //   data-tip={item.tip}
            >
              <MdOutlineHome className="size-5 shrink-0" />
              <span className="is-drawer-close:hidden text-sm font-medium whitespace-nowrap">
                Back to Home
              </span>
            </Link>
          </div>
        </ul>

        {/* <button
          className="mx-3 px-4 py-1 rounded bg-red-500 hover:bg-red-600 active:scale-95 transition-all duration-200 text-white text-sm font-semibold cursor-pointer"
          onClick={handleSignOut}
        >
          Log Out
        </button> */}
        <div>
          <li>
            <button
              onClick={handleSignOut}
              className="is-drawer-close:tooltip is-drawer-close:tooltip-right flex items-center gap-3 rounded-xl px-3 py-2 w-full hover:bg-base-300 transition-colors "
            >
              <GoSignOut className="size-5 shrink-0" />
              <span className="is-drawer-close:hidden text-sm font-medium whitespace-nowrap">
                Log Out
              </span>
            </button>
          </li>
        </div>

        {/* Bottom user section */}
        <div className="w-full border-t border-base-300 p-2">
          <button
            className="is-drawer-close:tooltip is-drawer-close:tooltip-right flex items-center gap-3 rounded-xl px-3 py-2.5 w-full hover:bg-base-300 transition-colors"
            data-tip="Account"
            type="button"
          >
            <Avatar>
              <Avatar.Image alt={user?.name} src={user?.profileImage} />
              <Avatar.Fallback>JD</Avatar.Fallback>
            </Avatar>
            <div className="is-drawer-close:hidden text-left">
              <p className="text-sm font-semibold whitespace-nowrap">
                {user?.name}
              </p>
              <p className="text-xs text-base-content/60 whitespace-nowrap">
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
