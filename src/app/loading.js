import React from "react";

const loading = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="flex flex-col items-center gap-4">
        {/* Logo / Icon */}
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#6ac045]/10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#6ac045"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 6v6" />
            <path d="M15 6v6" />
            <path d="M2 12h19.6" />
            <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
            <circle cx="7" cy="18" r="2" />
            <circle cx="15" cy="18" r="2" />
          </svg>
        </div>

        {/* Spinner */}
        <div className="relative h-10 w-10">
          <div className="absolute inset-0 rounded-full border-4 border-gray-200" />
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-[#6ac045] border-t-transparent" />
        </div>

        {/* Text */}
        <div className="text-center">
          <p className="text-sm font-semibold text-gray-700">Please wait...</p>
          <p className="text-xs text-gray-400 mt-0.5">Loading your content</p>
        </div>

        {/* Skeleton bars */}
        <div className="mt-2 flex flex-col gap-2 w-48">
          <div className="h-2 w-full animate-pulse rounded-full bg-gray-200" />
          <div className="h-2 w-3/4 animate-pulse rounded-full bg-gray-200" />
          <div className="h-2 w-5/6 animate-pulse rounded-full bg-gray-200" />
        </div>
      </div>
    </div>
  );
};

export default loading;
