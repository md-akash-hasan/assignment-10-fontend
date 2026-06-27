const Okprimium = ({ plan = "6 Months", expires = "Dec 2025" }) => {
  return (
    <div className="flex justify-center py-10 px-4 bg-transparent transition-colors duration-300">
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 sm:p-10 max-w-md w-full text-center shadow-sm">
        {/* Icon Badge */}
        <div className="w-16 h-16 bg-green-100 dark:bg-green-950/50 rounded-full flex items-center justify-center mx-auto mb-5 border border-transparent dark:border-green-900/30">
          <span className="text-3xl drop-shadow-sm">👑</span>
        </div>

        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-50">
          You're now Premium!
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
          Congratulations! Your premium membership is active. Enjoy all
          exclusive benefits.
        </p>

        {/* Membership Details Block */}
        <div className="bg-gray-50 dark:bg-gray-950/50 border border-transparent dark:border-gray-800/60 rounded-xl p-4 flex justify-around mb-6">
          <div className="flex-1 text-center">
            <p className="text-xs text-gray-400 dark:text-gray-500 mb-1 font-medium">
              Plan
            </p>
            <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
              {plan}
            </p>
          </div>
          <div className="border-l border-gray-200 dark:border-gray-800" />
          <div className="flex-1 text-center">
            <p className="text-xs text-gray-400 dark:text-gray-500 mb-1 font-medium">
              Expires
            </p>
            <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
              {expires}
            </p>
          </div>
          <div className="border-l border-gray-200 dark:border-gray-800" />
          <div className="flex-1 text-center">
            <p className="text-xs text-gray-400 dark:text-gray-500 mb-1 font-medium">
              Status
            </p>
            <p className="text-sm font-bold text-green-600 dark:text-green-400">
              Active
            </p>
          </div>
        </div>

        {/* Action Button */}
        <button className="w-full py-2.5 text-sm font-semibold bg-amber-600 hover:bg-amber-700 active:scale-[0.99] text-white rounded-xl transition-all shadow-sm shadow-amber-600/10">
          Go to Dashboard
        </button>
      </div>
    </div>
  );
};

export default Okprimium;
