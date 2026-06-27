import Link from "next/link";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-16 bg-white dark:bg-gray-950">
      {/* <div className="w-24 h-24 rounded-full bg-blue-50 dark:bg-blue-950 flex items-center justify-center mb-8">
        <span className="text-5xl">🗺️</span>
      </div> */}

      <h1 className="text-8xl font-bold text-blue-500 leading-none mb-2">
        404
      </h1>

      <div className="text-4xl mb-4">🚌</div>

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-3">
        Oops! This page missed its stop
      </h2>

      <p className="text-gray-500 dark:text-gray-400 max-w-sm mb-8 leading-relaxed">
        The page you are looking for doesn not exist or may have been moved.
        Lets get you back on track.
      </p>

      <Link
        href="/"
        className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-colors"
      >
        🏠 Back to Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
