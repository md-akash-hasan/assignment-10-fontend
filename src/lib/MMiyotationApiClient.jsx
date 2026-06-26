import { authClient } from "./auth-client";

const MMiyotationApiClient = async (path, method, formData) => {
  const { data: token } = await authClient.token();
  const tokens = token?.token;
  // console.log("Client Mi", tokens);

  let res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}${path}`, {
    method: method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${tokens}`,
    },
    body: JSON.stringify(formData),
  });
  let datas = await res.json();
  return datas;
};

export default MMiyotationApiClient;
