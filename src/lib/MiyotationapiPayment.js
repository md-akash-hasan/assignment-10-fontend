// import { headers } from "next/headers";
// import { auth } from "./auth";

const MiyotationapiPayment = async (path, method, formData) => {
  //   const { token } = await auth.api.getToken({
  //     headers: await headers(),
  //   });
  //   console.log("sercer miu", token);

  let res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}${path}`, {
    method: method,
    headers: {
      "Content-Type": "application/json",
      //   Authorization: `Bearer ${tokens}`,
    },
    body: JSON.stringify(formData),
  });
  let datas = await res.json();
  return datas;
};

export default MiyotationapiPayment;
