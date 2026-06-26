// app/dashboard/vendor/revenue/page.jsx (Server Component)
import RevenueCharts from "@/components/dashbordcontent/RevenueCharts";
import { auth } from "@/lib/auth";
import Getapi from "@/lib/Getapi";
import { headers } from "next/headers";

const RevenuePage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  let user = session?.user;

  let [totalticket, totalBooking, totalrevenue] = await Promise.all([
    Getapi(`/api/totalticket/${user.email}`),
    Getapi(`/api/bookingvandor/${user.email}`),
    Getapi(`/api/vandorpayment/${user.email}`),
  ]);

  let data = {
    totalTickets: totalticket?.count || 0,
    totalSold: totalBooking?.count || 0,
    totalRevenue: totalrevenue?.totalRevenue || 0,
  };

  return <RevenueCharts data={data} />;
};

export default RevenuePage;
