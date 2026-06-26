import React from "react";
import { LuPanelLeftOpen } from "react-icons/lu";
import NavProfile from "./NavProfile";

const DashbordNav = () => {
  return (
    <nav className="navbar w-full bg-base-300 sticky top-0 z-50">
      <label
        htmlFor="my-drawer-4"
        aria-label="open sidebar"
        className="btn btn-square btn-ghost"
      >
        {/* Sidebar toggle icon */}
        <LuPanelLeftOpen size={16} />
      </label>
      <div className="flex-1">
        <div className="w-full flex justify-between items-center  ">
          <label
            htmlFor="my-drawer-4"
            className=" font-semibold cursor-pointer"
          >
            <p className="font-bold bg-[radial-gradient(circle,_#008cff,_#ff2600)] bg-clip-text text-transparent">
              TravelHub
            </p>
          </label>
          {/* <NavProfile /> */}
        </div>
      </div>
    </nav>
  );
};

export default DashbordNav;
