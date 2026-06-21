import Getapi from "@/lib/Getapi";
import TicketDetails from "@/components/TicketDetails";

const IdPage = async ({ params }) => {
  const { id } = await params;
  const ticket = await Getapi(`/api/alltickets/${id}`);

  return <TicketDetails ticket={ticket} />;
};

export default IdPage;
