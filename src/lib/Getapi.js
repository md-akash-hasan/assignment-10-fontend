const Getapi = async (path) => {
  let res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}${path}`, {
    cache: "no-store",
  });
  let tickets = await res.json();
  return tickets;
};

export default Getapi;
