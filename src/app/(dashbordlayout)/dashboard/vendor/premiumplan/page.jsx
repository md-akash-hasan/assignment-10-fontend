import Okprimium from "@/components/dashbordcontent/Okprimium";
import Getpremium from "@/components/dashbordcontent/primium";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

const premiumPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(), // you need to pass the headers object.
  });
  let user = session?.user;

  console.log(user);
  return (
    <div>{user?.ispremium === "pro" ? <Okprimium /> : <Getpremium />}</div>
  );
};

export default premiumPage;
