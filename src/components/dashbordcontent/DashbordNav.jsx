import React from "react";
import { LuPanelLeftOpen } from "react-icons/lu";
import NavProfile from "./NavProfile";

const DashbordNav = () => {
  return (
    <nav className="navbar w-full bg-base-300 ">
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
            Online Web
          </label>
          {/* <NavProfile /> */}
        </div>
      </div>
    </nav>
  );
};

export default DashbordNav;
