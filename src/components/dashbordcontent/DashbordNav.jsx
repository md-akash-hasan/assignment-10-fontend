import React from "react";
import { LuPanelLeftOpen } from "react-icons/lu";
import NavProfile from "./NavProfile";
import { ThemeSwitch } from "../ThemeSwitch";

const DashbordNav = () => {
  return (
    <nav className="navbar w-full bg-gray-50/80 dark:bg-gray-950/85 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 dark:border-gray-900 px-4 transition-colors duration-300">
      {/* Sidebar Toggle Button */}
      <label
        htmlFor="my-drawer-4"
        aria-label="open sidebar"
        className="btn btn-square btn-ghost text-gray-600 dark:text-gray-400 hover:bg-gray-200/50 dark:hover:bg-gray-900 rounded-lg"
      >
        <LuPanelLeftOpen size={18} />
      </label>

      <div className="flex-1">
        <div className="w-full flex justify-between items-center pl-2">
          {/* Logo Brand Link */}
          <label
            htmlFor="my-drawer-4"
            className="font-semibold cursor-pointer select-none"
          >
            {/* TravelHub Logo - ব্রান্ডিং এর সাথে ম্যাচ করে গ্রিন গ্রাডিয়েন্ট দেওয়া হয়েছে */}
            <p className="text-xl font-black tracking-wide bg-gradient-to-r from-[#6ac045] to-[#4b932f] dark:from-[#7ae053] dark:to-[#6ac045] bg-clip-text text-transparent">
              TravelHub
            </p>
          </label>

          {/* <NavProfile /> */}
          <ThemeSwitch />
        </div>
      </div>
    </nav>
  );
};

export default DashbordNav;
