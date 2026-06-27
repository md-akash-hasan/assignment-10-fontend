"use client";

import { authClient } from "@/lib/auth-client";
// import { authClient } from "@/lib/auth-client";
import { Avatar, Button, Dropdown, Label } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useState } from "react";
import { BiLogOut } from "react-icons/bi";
import { CgProfile } from "react-icons/cg";
import { MdDashboard, MdLockPerson } from "react-icons/md";
import { SiGnuprivacyguard } from "react-icons/si";
import { ThemeSwitch } from "./ThemeSwitch";

const NavBarPage = () => {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  //   const user = {
  //     name: "fahad",
  //     email: "fahad",
  //   };

  //   const pathname = usePathname();
  //   if (pathname.includes("dashboard")) {
  //     return null;
  //   }

  const handleSignOut = async () => {
    await authClient.signOut();
    router.push("/auth/login");
  };
  let path = usePathname();
  // console.log(path);

  let Li = (
    <>
      <li
        className={`${path == "/" ? "text-[#6ac045] font-bold" : " font-medium"} `}
      >
        <Link href="/" aria-current="page">
          Home
        </Link>
      </li>
      <li
        className={`${path == "/tickets" ? "text-[#6ac045] font-bold" : "font-medium"} `}
      >
        <Link href="/tickets">All Tickets</Link>
      </li>

      {!isPending && user && (
        <li
          className={`${path === `/dashboard/${user?.role}` ? "text-[#6ac045] font-bold" : "font-medium"}`}
        >
          <Link href={`/dashboard/${user?.role}`}>Dashboard</Link>
        </li>
      )}
    </>
  );
  return (
    <div className="sticky top-0 z-50">
      {/* <div className=" p-1">
        <marquee>
          🎉 Easy Online Booking for Train, Bus, Flight & Launch Tickets |
          Secure Payment | Instant Confirmation | 24/7 Support
        </marquee>
      </div> */}

      <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
        <header className="mx-auto flex h-16 max-w-7xl items-center justify-between px-2 ">
          <div className="flex items-center gap-4 ">
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              <span className="sr-only">Menu</span>
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
            <Link href={"/"}>
              <div className="flex items-center gap-3 ">
                <Image
                  height={60}
                  width={60}
                  loading="eager"
                  src="/logo.png"
                  alt="logo"
                />
                <p className="font-bold bg-[radial-gradient(circle,_#008cff,_#ff2600)] bg-clip-text text-transparent">
                  TravelHub
                </p>
              </div>
            </Link>
          </div>
          <div className="md:hidden">
            <ThemeSwitch />
          </div>
          {/* laptop divice */}
          <ul className="hidden items-center gap-4 md:flex">{Li}</ul>
          {!user && (
            <div className="hidden items-center gap-4 md:flex text-[14px]">
              <ThemeSwitch />
              <Link
                href="/auth/login"
                className="flex justify-center items-center gap-1"
              >
                Login <MdLockPerson />
              </Link>
              <Link
                href="/auth/singup"
                className="flex justify-center items-center gap-1 text-white bg-[#6ac045] px-4 py-[3px] rounded"
              >
                SingUp <SiGnuprivacyguard />
              </Link>
            </div>
          )}

          {user && (
            <div className="flex items-center gap-2">
              <div className="hidden md:flex">
                <ThemeSwitch />
              </div>
              <div className="hidden items-center gap-4 md:flex">
                <Dropdown>
                  <Dropdown.Trigger className="rounded-full">
                    <Avatar size="sm" aria-label="Menu">
                      <Avatar.Image
                        referrerPolicy="no-referrer"
                        alt="John Doe"
                        src={user?.profileImage}
                      />
                      <Avatar.Fallback>{user.name.charAt(0)}</Avatar.Fallback>
                    </Avatar>
                  </Dropdown.Trigger>
                  <Dropdown.Popover>
                    <div className="px-3 pt-3 pb-1">
                      <div className="flex items-center gap-2">
                        <Avatar size="sm">
                          <Avatar.Image
                            alt={user?.name}
                            src={user?.profileImage}
                          />
                          <Avatar.Fallback delayMs={600}>JD</Avatar.Fallback>
                        </Avatar>
                        <div className="flex flex-col gap-0">
                          <p className="text-sm leading-5 font-medium">
                            {user?.name}
                          </p>
                          <p className="text-xs leading-none text-muted">
                            {user?.email}
                          </p>
                        </div>
                      </div>
                    </div>
                    <Dropdown.Menu
                      onAction={(key) => console.log(`Selected: ${key}`)}
                    >
                      {/* <Dropdown.Item id="new-file" textValue="New file">
                      <Link
                        className="flex items-center gap-2"
                        href={`/dashboard/${user?.role}`}
                      >
                        <MdDashboard />
                        <Label>Dashboard</Label>
                      </Link>
                    </Dropdown.Item> */}

                      <Dropdown.Item id="copy-link" textValue="Copy link">
                        <Link
                          className="flex items-center gap-2"
                          href={`/dashboard/${user?.role}  `}
                        >
                          <MdDashboard />
                          <Label>My Profile</Label>
                        </Link>
                      </Dropdown.Item>

                      <Dropdown.Item
                        id="delete-file"
                        textValue="Delete file"
                        variant="danger"
                        onClick={handleSignOut}
                      >
                        <BiLogOut />
                        <Label>Logout</Label>
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown.Popover>
                </Dropdown>
              </div>
            </div>
          )}
        </header>
        {isMenuOpen && (
          <div className="border-t border-separator md:hidden ">
            <ul className="flex flex-col gap-2 p-4">{Li}</ul>

            {!user && (
              <div className="flex flex-col items-start ml-4 gap-4 text-[14px]">
                <Link
                  href="/auth/login"
                  className="flex justify-center items-center gap-1"
                >
                  Login <MdLockPerson />
                </Link>
                <Link
                  href="/auth/singup"
                  className="flex justify-center items-center gap-1 text-white bg-[#6ac045] px-4 py-[3px] rounded"
                >
                  SingUp <SiGnuprivacyguard />
                </Link>
              </div>
            )}

            {user && (
              <div className="flex items-center gap-2 ml-4">
                <div className="flex items-center gap-4">
                  <Dropdown>
                    <Dropdown.Trigger className="rounded-full">
                      <Avatar size="sm" aria-label="Menu">
                        <Avatar.Image
                          referrerPolicy="no-referrer"
                          alt="John Doe"
                          src={user?.profileImage}
                        />
                        <Avatar.Fallback>{user.name.charAt(0)}</Avatar.Fallback>
                      </Avatar>
                    </Dropdown.Trigger>
                    <Dropdown.Popover>
                      <div className="px-3 pt-3 pb-1">
                        <div className="flex items-center gap-2">
                          <Avatar size="sm">
                            <Avatar.Image
                              alt={user?.name}
                              src={user?.profileImage}
                            />
                            <Avatar.Fallback delayMs={600}>JD</Avatar.Fallback>
                          </Avatar>
                          <div className="flex flex-col gap-0">
                            <p className="text-sm leading-5 font-medium">
                              {user?.name}
                            </p>
                            <p className="text-xs leading-none text-muted">
                              {user?.email}
                            </p>
                          </div>
                        </div>
                      </div>
                      <Dropdown.Menu
                        onAction={(key) => console.log(`Selected: ${key}`)}
                      >
                        <Dropdown.Item id="copy-link" textValue="Copy link">
                          <Link
                            className="flex items-center gap-2"
                            href={`/dashboard/${user?.role}`}
                          >
                            <MdDashboard />
                            <Label>My Profile</Label>
                          </Link>
                        </Dropdown.Item>

                        <Dropdown.Item
                          id="delete-file"
                          textValue="Delete file"
                          variant="danger"
                          onClick={handleSignOut}
                        >
                          <BiLogOut />
                          <Label>Logout</Label>
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown.Popover>
                  </Dropdown>
                </div>
              </div>
            )}
          </div>
        )}
      </nav>
    </div>
  );
};

export default NavBarPage;
