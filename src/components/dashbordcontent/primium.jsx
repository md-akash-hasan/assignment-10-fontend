import Title from "./Title";

const plans = [
  {
    label: "Basic",
    duration: "3 Months",
    price: "৳299",
    color: "gray",
    features: ["Early ticket access", "Priority support", "PDF download"],
    btnClass: "border border-gray-300 text-gray-800 hover:bg-gray-50",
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
    btnClass: "bg-amber-600 hover:bg-amber-700 text-white",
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
    btnClass: "border border-purple-600 text-purple-700 hover:bg-purple-50",
  },
];

const Getpremium = () => {
  return (
    <div>
      <Title
        title="Choose Your Premium Plan"
        description="Unlock exclusive benefits and travel smarter. Pick the plan that suits you best and enjoy priority access, discounts, and much more."
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 mt-7">
        {plans.map((plan) => (
          <div
            key={plan.duration}
            className={`relative bg-white rounded-2xl p-5 border ${
              plan.popular ? "border-2 border-amber-600" : "border-gray-200"
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-600 text-white text-xs font-medium px-3 py-1 rounded-md whitespace-nowrap">
                Most popular
              </span>
            )}

            <span
              className={`text-xs font-medium px-2 py-1 rounded-md mb-3 inline-block
            ${plan.color === "gray" ? "bg-gray-100 text-gray-700" : ""}
            ${plan.color === "amber" ? "bg-amber-100 text-amber-800" : ""}
            ${plan.color === "purple" ? "bg-purple-100 text-purple-800" : ""}
          `}
            >
              {plan.label}
            </span>

            <p className="font-medium text-sm mb-1">{plan.duration}</p>
            <p className="text-2xl font-semibold mb-4">{plan.price}</p>

            <ul className="flex flex-col gap-2 mb-5">
              {plan.features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-2 text-xs text-gray-500"
                >
                  <span className="text-green-600">✔</span> {f}
                </li>
              ))}
            </ul>

            {plan.label == "Basic" ? (
              <button
                className={`w-full py-2 text-sm font-medium rounded-xl transition-colors ${plan.btnClass}`}
              >
                Get Started
              </button>
            ) : plan.label == "Pro" ? (
              <form action="/api/subscription" method="POST">
                <button
                  type="submit"
                  className={`w-full py-2 text-sm font-medium rounded-xl transition-colors ${plan.btnClass}`}
                >
                  Get Started pro
                </button>
              </form>
            ) : (
              <button
                className={`w-full py-2 text-sm font-medium rounded-xl transition-colors ${plan.btnClass}`}
              >
                Get Started
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Getpremium;
