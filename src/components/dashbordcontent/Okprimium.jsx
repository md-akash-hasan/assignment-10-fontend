const Okprimium = ({ plan = "6 Months", expires = "Dec 2025" }) => {
  return (
    <div className="flex justify-center py-10 px-4">
      <div className="bg-white border border-gray-200 rounded-2xl p-10 max-w-md w-full text-center">
        {/* Icon */}
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <span className="text-3xl">👑</span>
        </div>

        <h3 className="text-xl font-medium mb-2">You re now Premium!</h3>
        <p className="text-sm text-gray-500 mb-6 leading-relaxed">
          Congratulations! Your premium membership is active. Enjoy all
          exclusive benefits.
        </p>

        {/* Info */}
        <div className="bg-gray-50 rounded-xl p-4 flex justify-around mb-6">
          <div>
            <p className="text-xs text-gray-400 mb-1">Plan</p>
            <p className="text-sm font-medium">{plan}</p>
          </div>
          <div className="border-l border-gray-200" />
          <div>
            <p className="text-xs text-gray-400 mb-1">Expires</p>
            <p className="text-sm font-medium">{expires}</p>
          </div>
          <div className="border-l border-gray-200" />
          <div>
            <p className="text-xs text-gray-400 mb-1">Status</p>
            <p className="text-sm font-medium text-green-700">Active</p>
          </div>
        </div>

        <button className="w-full py-2.5 text-sm font-medium bg-amber-600 hover:bg-amber-700 text-white rounded-xl transition-colors">
          Go to Dashboard
        </button>
      </div>
    </div>
  );
};

export default Okprimium;
