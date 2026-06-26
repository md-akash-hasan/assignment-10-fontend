import React from "react";
import Title from "./dashbordcontent/Title";

const stats = [
  {
    id: 1,
    value: "50K+",
    label: "Tickets Booked",
  },
  {
    id: 2,
    value: "10K+",
    label: "Happy Travelers",
  },
  {
    id: 3,
    value: "100+",
    label: "Available Tickets",
  },
  {
    id: 4,
    value: "24/7",
    label: "Customer Support",
  },
];

const TravelSection = () => {
  return (
    <section className="p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <Title
        title="Travel Statistics"
        description="Trusted by thousands of travelers for booking bus, train, launch, and flight tickets."
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-6">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-6 text-center border border-transparent dark:border-gray-800 hover:shadow-lg dark:hover:shadow-black/30 hover:-translate-y-0.5 transition-all duration-300"
          >
            {/* Statistics Value - লাইট মোডে ব্র্যান্ড কালার সবুজ এবং ডার্ক মোডে একটু ব্রাইট সবুজ */}
            <h3 className="text-3xl font-extrabold mb-2 text-[#6ac045] dark:text-[#7ae053]">
              {stat.value}
            </h3>

            {/* Label */}
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TravelSection;
