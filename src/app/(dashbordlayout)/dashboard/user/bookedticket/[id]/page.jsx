"use client";

import { Download, Clock } from "lucide-react";
import Link from "next/link";

const DownloadPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-10 text-center shadow-sm border border-gray-100">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#6ac045]/10">
          <Download size={28} className="text-[#6ac045]" />
        </div>

        <h1 className="mb-2 text-2xl font-bold text-gray-800">
          Download Ticket
        </h1>

        <div className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-600 border border-amber-200 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
          <Clock size={12} />
          Coming Soon
        </div>

        <p className="text-sm text-gray-500">
          আমরা শীঘ্রই টিকেট ডাউনলোড ফিচার চালু করব। একটু অপেক্ষা করুন!
        </p>

        <Link
          href={`/dashboard/user/bookedticket`}
          className="text-[13px] text-green-500 p-1"
        >
          Back Now
        </Link>
      </div>
    </div>
  );
};

export default DownloadPage;
