import React from "react";
import Title from "./dashbordcontent/Title";

const features = [
  {
    id: 1,
    icon: "⚡",
    title: "Fast Booking",
    description:
      "Book your bus, train, launch, or flight tickets within minutes.",
  },
  {
    id: 2,
    icon: "🔒",
    title: "Secure Payments",
    description:
      "Enjoy safe and secure online payment methods for every booking.",
  },
  {
    id: 3,
    icon: "🎫",
    title: "Instant Confirmation",
    description: "Receive your e-ticket instantly after successful payment.",
  },
  {
    id: 4,
    icon: "📞",
    title: "24/7 Support",
    description: "Our customer support team is always ready to help you.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <Title
        title="Why Choose Us?"
        description="Experience a smarter, faster, and more reliable way to book your travel tickets."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
        {features.map((feature) => (
          <div
            key={feature.id}
            className="p-6 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/40 hover:shadow-lg dark:hover:shadow-black/30 hover:-translate-y-1 transition-all duration-300"
          >
            {/* Icon Container */}
            <div className="text-4xl mb-4 bg-white dark:bg-gray-800 w-14 h-14 flex items-center justify-center rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
              {feature.icon}
            </div>

            <h3 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-100">
              {feature.title}
            </h3>

            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
