import React from "react";
import Title from "./dashbordcontent/Title";

const destinations = [
  {
    id: 1,
    from: "Dhaka",
    to: "Cox's Bazar",
    icon: "🏖️",
  },
  {
    id: 2,
    from: "Dhaka",
    to: "Sylhet",
    icon: "🌿",
  },
  {
    id: 3,
    from: "Dhaka",
    to: "Chattogram",
    icon: "🌊",
  },
  {
    id: 4,
    from: "Dhaka",
    to: "Khulna",
    icon: "🌇",
  },
];

const PopularDestinations = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm transition-colors duration-300">
      <Title
        title="Popular Destinations"
        description="Explore the most booked travel routes and start your journey with ease."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {destinations.map((destination) => (
          <div
            key={destination.id}
            className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-800/40 dark:via-gray-900 dark:to-gray-800/40 p-6 border border-gray-100 dark:border-gray-800 hover:shadow-2xl dark:hover:shadow-black/40 hover:-translate-y-2 transition-all duration-300 cursor-pointer"
          >
            {/* Background Blur Effect - ডার্ক মোডে আপনার ব্র্যান্ড কালার সবুজের একটি গ্লো দেবে */}
            <div className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-[#6ac045]/10 dark:bg-[#6ac045]/20 blur-2xl group-hover:scale-150 transition-all duration-500"></div>

            <div className="relative z-10">
              <div className="text-5xl mb-5 drop-shadow-sm">
                {destination.icon}
              </div>

              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">
                {destination.from}
              </h3>

              <div className="flex items-center gap-1.5 text-xs font-medium text-[#6ac045] dark:text-[#7ae053] mb-1">
                <span>📍</span>
                <span>to</span>
              </div>

              <h2 className="text-2xl font-extrabold text-gray-800 dark:text-gray-100 group-hover:text-[#6ac045] dark:group-hover:text-[#7ae053] transition-colors duration-300">
                {destination.to}
              </h2>

              <div className="mt-5 flex items-center justify-between border-t border-gray-100 dark:border-gray-800/60 pt-3">
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                  Popular Route
                </span>

                <span className="text-xl text-[#6ac045] dark:text-[#7ae053] group-hover:translate-x-2 transition-transform duration-300">
                  →
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularDestinations;
