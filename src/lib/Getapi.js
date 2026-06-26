"use server";

import { headers } from "next/headers";
import { auth } from "./auth";
// import { authClient } from "./auth-client";

// import { headers } from "next/headers";
// import { auth } from "./auth";

// import { headers } from "next/headers";
// import { auth } from "./auth";

const Getapi = async (path) => {
  // const { token } = await auth.api.getToken({
  //   headers: await headers(),
  // });
  // const session = await auth.api.getSession({
  //   headers: await headers(),
  // });
  // console.log(session?.session?.token);

  // const { token } = await auth.api.getAccessToken({
  //   headers: await headers(),
  // });
  // console.log(token);
  const { token } = await auth.api.getToken({
    headers: await headers(),
  });
  // console.log("token server", token);
  // const { data: token } = await authClient.token();
  // const tokens = token?.token;
  // console.log(tokens);

  let res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}${path}`, {
    // cache: "no-store",
    headers: { Authorization: `Bearer ${token}` },
  });
  let tickets = await res.json();
  return tickets;
};

export default Getapi;
