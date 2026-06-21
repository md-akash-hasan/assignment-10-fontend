import DashbordNav from "@/components/dashbordcontent/DashbordNav";
import NavProfile from "@/components/dashbordcontent/NavProfile";
import SideBerPage from "@/components/dashbordcontent/Sidever";
import React from "react";
import { IoMdMenu } from "react-icons/io";
import { LuPanelLeftOpen } from "react-icons/lu";

const DashbordLayout = ({ children }) => {
  return (
    <div className="drawer lg:drawer-open">
      <input
        id="my-drawer-4"
        type="checkbox"
        className="drawer-toggle"
        defaultChecked
        // defaultChecked
      />
      <div className="drawer-content">
        {/* Navbar */}
        <DashbordNav />
        {/* Page content here */}

        <div className="p-4">{children}</div>
      </div>

      <SideBerPage />
    </div>
  );
};

export default DashbordLayout;
