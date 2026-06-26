"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

const SearchFilter = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [from, setFrom] = useState(searchParams.get("from") || "");
  const [to, setTo] = useState(searchParams.get("to") || "");
  const [transportType, setTransportType] = useState(
    searchParams.get("transportType") || "",
  );
  const [sort, setSort] = useState(searchParams.get("sort") || "");

  const handleSearch = () => {
    const params = new URLSearchParams();
    params.set("page", "1");
    if (from) params.set("from", from);
    if (to) params.set("to", to);
    if (transportType) params.set("transportType", transportType);
    if (sort) params.set("sort", sort);
    router.push(`?${params.toString()}`);
  };

  const handleReset = () => {
    setFrom("");
    setTo("");
    setTransportType("");
    setSort("");
    router.push("?page=1");
  };

  return (
    <div className="mx-10 mb-6 bg-white border border-gray-100 rounded-xl shadow-sm p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
        <input
          type="text"
          placeholder="From (location)"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#6ac045]"
        />
        <input
          type="text"
          placeholder="To (location)"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#6ac045]"
        />
        <select
          value={transportType}
          onChange={(e) => setTransportType(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#6ac045] text-gray-600"
        >
          <option value="">All Transport</option>
          <option value="bus">Bus</option>
          <option value="train">Train</option>
          <option value="flight">Flight</option>
          <option value="launch">Launch</option>
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#6ac045] text-gray-600"
        >
          <option value="">Sort by</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>
      <div className="flex gap-2">
        <button
          onClick={handleSearch}
          className="bg-[#6ac045] hover:bg-[#5aa838] text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          Search
        </button>
        <button
          onClick={handleReset}
          className="border border-gray-200 hover:bg-gray-50 text-gray-600 px-5 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default SearchFilter;
