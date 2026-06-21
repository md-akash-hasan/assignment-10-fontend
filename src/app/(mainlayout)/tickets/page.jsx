import Title from "@/components/dashbordcontent/Title";
import TicketCart from "@/components/TicketCart";
import Getapi from "@/lib/Getapi";

const TicketsPage = async () => {
  let res = await Getapi(`/api/allticketss/ticket`);
  return (
    <div>
      <div className="my-8 mx-10">
        <Title
          title="Our All Ticket "
          description="Book Tickets Easily, Travel with Peace of Mind"
        />
      </div>
      <div className="md:grid-cols-2 lg:grid-cols-3 grid gap-5 mx-10 mb-8">
        {res.map((ticket) => (
          <TicketCart key={ticket._id} ticket={ticket} />
        ))}
      </div>
    </div>
  );
};

export default TicketsPage;
