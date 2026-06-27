import { Check } from "lucide-react"; // দেখতে সুন্দর লাগবে
import Title from "./Title";

const plans = [
  {
    label: "Basic",
    duration: "3 Months",
    price: "৳299",
    color: "gray",
    features: ["Early ticket access", "Priority support", "PDF download"],
    // ডার্ক মোড ক্লাস সহ বাটন স্টাইল
    btnClass:
      "border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800/50",
  },
  {
    label: "Pro",
    duration: "6 Months",
    price: "৳499",
    color: "amber",
    popular: true,
    features: [
      "Early ticket access",
      "Priority support",
      "PDF download",
      "Exclusive discounts",
      "Ad-free experience",
    ],
    btnClass:
      "bg-amber-600 hover:bg-amber-700 text-white shadow-sm shadow-amber-600/10",
  },
  {
    label: "Elite",
    duration: "12 Months",
    price: "৳899",
    color: "purple",
    features: [
      "Early ticket access",
      "Priority support",
      "PDF download",
      "Exclusive discounts",
      "Ad-free experience",
      "Cancel booking anytime",
    ],
    btnClass:
      "border border-purple-600 dark:border-purple-500 text-purple-700 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/20",
  },
];

const Getpremium = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <Title
        title="Choose Your Premium Plan"
        description="Unlock exclusive benefits and travel smarter. Pick the plan that suits you best and enjoy priority access, discounts, and much more."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        {plans.map((plan) => (
          <div
            key={plan.duration}
            className={`relative bg-white dark:bg-gray-900 rounded-2xl p-6 flex flex-col justify-between border transition-all duration-300 ${
              plan.popular
                ? "border-2 border-amber-600 dark:border-amber-500 shadow-md scale-[1.02] md:scale-105 z-10"
                : "border-gray-200 dark:border-gray-800 shadow-sm"
            }`}
          >
            {/* Popular Badge */}
            {plan.popular && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-600 text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full whitespace-nowrap shadow-sm">
                Most popular
              </span>
            )}

            {/* Top Info Area */}
            <div>
              {/* Plan Label */}
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-md mb-4 inline-block capitalize
                  ${plan.color === "gray" ? "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300" : ""}
                  ${plan.color === "amber" ? "bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400" : ""}
                  ${plan.color === "purple" ? "bg-purple-50 text-purple-800 dark:bg-purple-950/40 dark:text-purple-400" : ""}
                `}
              >
                {plan.label}
              </span>

              <p className="font-medium text-sm text-gray-500 dark:text-gray-400 mb-1">
                {plan.duration}
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-6">
                {plan.price}
              </p>

              {/* Features List */}
              <ul className="flex flex-col gap-3 mb-8">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-xs text-gray-600 dark:text-gray-300"
                  >
                    <Check
                      size={14}
                      className="text-green-600 dark:text-green-400 shrink-0 mt-0.5"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Button Action Area */}
            <div className="w-full mt-auto">
              {plan.label === "Pro" ? (
                <form
                  action="/api/subscription"
                  method="POST"
                  className="w-full"
                >
                  <button
                    type="submit"
                    className={`w-full py-2.5 text-sm font-semibold rounded-xl transition-all active:scale-[0.99] ${plan.btnClass}`}
                  >
                    Get Started Pro
                  </button>
                </form>
              ) : (
                <button
                  className={`w-full py-2.5 text-sm font-semibold rounded-xl transition-all active:scale-[0.99] ${plan.btnClass}`}
                >
                  Get Started
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Getpremium;
