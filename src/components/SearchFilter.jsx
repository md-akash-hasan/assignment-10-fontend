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
    <div className="mx-4 md:mx-10 mb-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl shadow-sm p-4 transition-colors duration-300">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
        {/* From Input */}
        <input
          type="text"
          placeholder="From (location)"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#6ac045] dark:focus:border-[#7ae053] placeholder-gray-400 dark:placeholder-gray-500"
        />

        {/* To Input */}
        <input
          type="text"
          placeholder="To (location)"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#6ac045] dark:focus:border-[#7ae053] placeholder-gray-400 dark:placeholder-gray-500"
        />

        {/* Transport Type Select */}
        <select
          value={transportType}
          onChange={(e) => setTransportType(e.target.value)}
          className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#6ac045] dark:focus:border-[#7ae053]"
        >
          <option value="" className="dark:bg-gray-800">
            All Transport
          </option>
          <option value="bus" className="dark:bg-gray-800">
            Bus
          </option>
          <option value="train" className="dark:bg-gray-800">
            Train
          </option>
          <option value="flight" className="dark:bg-gray-800">
            Flight
          </option>
          <option value="launch" className="dark:bg-gray-800">
            Launch
          </option>
        </select>

        {/* Sort Select */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#6ac045] dark:focus:border-[#7ae053]"
        >
          <option value="" className="dark:bg-gray-800">
            Sort by
          </option>
          <option value="price_asc" className="dark:bg-gray-800">
            Price: Low to High
          </option>
          <option value="price_desc" className="dark:bg-gray-800">
            Price: High to Low
          </option>
        </select>
      </div>

      <div className="flex gap-2">
        {/* Search Button */}
        <button
          onClick={handleSearch}
          className="bg-[#6ac045] hover:bg-[#5aa838] dark:bg-[#6ac045] dark:hover:bg-[#5aa838] text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          Search
        </button>

        {/* Reset Button */}
        <button
          onClick={handleReset}
          className="border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 px-5 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default SearchFilter;
