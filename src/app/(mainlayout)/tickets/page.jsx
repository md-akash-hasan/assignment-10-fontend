import Title from "@/components/dashbordcontent/Title";
import PaginationControls from "@/components/PaginationControls";
import SearchFilter from "@/components/SearchFilter";
import TicketCart from "@/components/TicketCart";
import Getapi from "@/lib/Getapi";
import NormalUserGetApi from "@/lib/NormalUserGetApi";
import { Suspense } from "react";

const TicketsPage = async ({ searchParams }) => {
  const params = await searchParams;
  const page = params?.page || "1";
  const limit = "9";
  const from = params?.from || "";
  const to = params?.to || "";
  const transportType = params?.transportType || "";
  const sort = params?.sort || "";

  const query = new URLSearchParams({ page, limit });
  if (from) query.set("from", from);
  if (to) query.set("to", to);
  if (transportType) query.set("transportType", transportType);
  if (sort) query.set("sort", sort);

  // let res = await Getapi(`/api/allticketss/ticket?${query.toString()}`);

  // const reselt = await fetch(
  //   `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/allticketss/ticket?${query.toString()}`,
  // );
  // const res = await reselt.json();
  // console.log(res);
  let res = await NormalUserGetApi(
    `/api/allticketss/ticket?${query.toString()}`,
  );

  console.log("totalpages:", res.totalpages); // ← এটা add করো temporarily
  return (
    <div>
      <div className="my-8 mx-10">
        <Title
          title="Our All Ticket"
          description="Book Tickets Easily, Travel with Peace of Mind"
        />
      </div>

      <Suspense>
        <SearchFilter />
      </Suspense>

      <div className="md:grid-cols-2 lg:grid-cols-3 grid gap-5 mx-10 mb-8">
        {res.result?.length > 0 ? (
          res.result.map((ticket) => (
            <TicketCart key={ticket._id} ticket={ticket} />
          ))
        ) : (
          <p className="col-span-3 text-center text-gray-400 py-10">
            No tickets found.
          </p>
        )}
      </div>

      <Suspense>
        <PaginationControls
          currentPage={Number(page)}
          totalPages={res.totalpages}
        />
      </Suspense>
    </div>
  );
};

export default TicketsPage;
