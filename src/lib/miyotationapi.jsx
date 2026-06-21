const mutationApi = async (path, method, formData) => {
  let res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}${path}`, {
    method: method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });
  let datas = await res.json();
  return datas;
};

export default mutationApi;
