"use client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const RevenueCharts = ({ data }) => {
  const { totalTickets, totalSold, totalRevenue } = data;

  const barData = [
    { name: "Total Tickets", value: totalTickets, color: "#6ac045" },
    { name: "Tickets Sold", value: "#3b82f6" }, // CSS ক্লাসের সাথে মিল রেখে ডিরেক্ট কালার কোড
  ];

  return (
    <div className="p-6 space-y-6 bg-transparent text-gray-800 dark:text-gray-100 transition-colors duration-300">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total Tickets */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm p-5 transition-colors">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1 font-medium">
            Total Tickets Added
          </p>
          <p className="text-3xl font-black text-[#6ac045]">{totalTickets}</p>
        </div>

        {/* Total Sold */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm p-5 transition-colors">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1 font-medium">
            Total Tickets Sold
          </p>
          <p className="text-3xl font-black text-blue-500 dark:text-blue-400">
            {totalSold}
          </p>
        </div>

        {/* Total Revenue */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm p-5 transition-colors">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1 font-medium">
            Total Revenue
          </p>
          <p className="text-3xl font-black text-purple-500 dark:text-purple-400">
            ৳{totalRevenue.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Bar Chart — Tickets */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm p-5 transition-colors">
        <h2 className="text-base font-bold text-gray-700 dark:text-gray-200 mb-4">
          Tickets Overview
        </h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={barData} barSize={60}>
            {/* CartesianGrid stroke handles light/dark lines natively using currentColor or variable */}
            <CartesianGrid
              strokeDasharray="3 3"
              className="stroke-gray-200 dark:stroke-gray-800"
            />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 13 }}
              className="fill-gray-500 dark:fill-gray-400"
              stroke="currentColor"
              opacity={0.3}
            />
            <YAxis
              tick={{ fontSize: 13 }}
              className="fill-gray-500 dark:fill-gray-400"
              stroke="currentColor"
              opacity={0.3}
            />
            <Tooltip
              formatter={(value) => [value, "Count"]}
              contentStyle={{ borderRadius: "12px", fontSize: "13px" }}
              className="!bg-white dark:!bg-gray-950 !border-gray-200 dark:!border-gray-800 !text-gray-800 dark:!text-gray-100 shadow-md"
            />
            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
              <Cell fill="#6ac045" />
              <Cell fill="#3b82f6" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Revenue Card */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm p-5 transition-colors">
        <h2 className="text-base font-bold text-gray-700 dark:text-gray-200 mb-4">
          Revenue Summary
        </h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart
            data={[{ name: "Total Revenue", value: totalRevenue }]}
            barSize={80}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              className="stroke-gray-200 dark:stroke-gray-800"
            />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 13 }}
              className="fill-gray-500 dark:fill-gray-400"
              stroke="currentColor"
              opacity={0.3}
            />
            <YAxis
              tick={{ fontSize: 13 }}
              className="fill-gray-500 dark:fill-gray-400"
              stroke="currentColor"
              opacity={0.3}
            />
            <Tooltip
              formatter={(value) => [`৳${value.toLocaleString()}`, "Revenue"]}
              contentStyle={{ borderRadius: "12px", fontSize: "13px" }}
              className="!bg-white dark:!bg-gray-950 !border-gray-200 dark:!border-gray-800 !text-gray-800 dark:!text-gray-100 shadow-md"
            />
            <Bar dataKey="value" fill="#a855f7" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueCharts;
