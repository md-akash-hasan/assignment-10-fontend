import { auth } from "@/lib/auth";
import { Bell, Magnifier } from "@gravity-ui/icons";
import { Avatar } from "@heroui/react";
import { headers } from "next/headers";
import React from "react";

const NavProfile = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  let user = session?.user;
  // console.log(user.role);
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-3">
        <div>
          <Magnifier className="w-5 h-5" />
        </div>
        <div>
          <Bell className="w-5 h-5" />
        </div>
      </div>
      <Avatar size="sm">
        <Avatar.Image alt={user?.name} src={user?.profileImage} />
        <Avatar.Fallback>JD</Avatar.Fallback>
      </Avatar>
    </div>
  );
};

export default NavProfile;
