"use client";

import Link from "next/link";
import { AlertTriangle } from "lucide-react";

const error = ({ error, reset }) => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-10 text-center shadow-sm border border-gray-100">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50">
          <AlertTriangle size={28} className="text-red-500" />
        </div>

        <h1 className="mb-2 text-2xl font-bold text-gray-800">
          Something went wrong!
        </h1>

        <p className="mb-6 text-sm text-gray-500">
          {error?.message || "An unexpected error occurred. Please try again."}
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={reset}
            className="w-full rounded-xl bg-[#6ac045] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5aa838]"
          >
            Try Again
          </button>

          <Link
            href="/"
            className="w-full rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default error;
