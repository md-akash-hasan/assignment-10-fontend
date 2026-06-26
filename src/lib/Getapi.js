"use server";

import { headers } from "next/headers";
import { auth } from "./auth";

const Getapi = async (path) => {
  const { token } = await auth.api.getToken({
    headers: await headers(),
  });

  let res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  let tickets = await res.json();
  return tickets;
};

export default Getapi;
