// components/vendor/RevenueCharts.jsx (Client Component)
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
    { name: "Tickets Sold", value: totalSold, color: "#3b82f6" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <p className="text-sm text-gray-500 mb-1">Total Tickets Added</p>
          <p className="text-3xl font-bold text-[#6ac045]">{totalTickets}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <p className="text-sm text-gray-500 mb-1">Total Tickets Sold</p>
          <p className="text-3xl font-bold text-blue-500">{totalSold}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <p className="text-sm text-gray-500 mb-1">Total Revenue</p>
          <p className="text-3xl font-bold text-purple-500">
            ৳{totalRevenue.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Bar Chart — Tickets */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <h2 className="text-base font-semibold text-gray-700 mb-4">
          Tickets Overview
        </h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={barData} barSize={60}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 13 }} />
            <YAxis tick={{ fontSize: 13 }} />
            <Tooltip
              formatter={(value) => [value, "Count"]}
              contentStyle={{ borderRadius: "8px", fontSize: "13px" }}
            />
            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
              {barData.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Revenue Card */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <h2 className="text-base font-semibold text-gray-700 mb-4">
          Revenue Summary
        </h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart
            data={[{ name: "Total Revenue", value: totalRevenue }]}
            barSize={80}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 13 }} />
            <YAxis tick={{ fontSize: 13 }} />
            <Tooltip
              formatter={(value) => [`৳${value.toLocaleString()}`, "Revenue"]}
              contentStyle={{ borderRadius: "8px", fontSize: "13px" }}
            />
            <Bar dataKey="value" fill="#a855f7" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueCharts;
