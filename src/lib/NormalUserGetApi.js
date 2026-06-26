import React from "react";

const NormalUserGetApi = async (path) => {
  const reselt = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}${path}`);
  return reselt.json();
};

export default NormalUserGetApi;

//  const reselt = await fetch(
//     `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/allticketss/ticket?${query.toString()}`,
//   );
//   const res = await reselt.json();
//   console.log(res);
