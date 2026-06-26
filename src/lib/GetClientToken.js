// import { authClient } from "./auth-client";

import { authClient } from "./auth-client";

const GetClientToken = async (path) => {
  const { data: token } = await authClient.token();
  const tokens = token?.token;
  console.log("Client", tokens);

  let res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}${path}`, {
    // cache: "no-store",
    headers: { Authorization: `Bearer ${tokens}` },
  });
  let tickets = await res.json();
  return tickets;
};

export default GetClientToken;
