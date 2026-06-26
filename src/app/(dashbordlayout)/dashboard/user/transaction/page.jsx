import { auth } from "@/lib/auth";
import Getapi from "@/lib/Getapi";
import { headers } from "next/headers";
import { Calendar, Hash, Receipt } from "lucide-react";

const TransactionPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  let user = session?.user;
  let transactions = await Getapi(`/api/payments/${user.email}`);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4 md:p-8 text-gray-800 dark:text-gray-100 transition-colors duration-300">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl bg-[#6ac045]/10 dark:bg-[#6ac045]/20 flex items-center justify-center">
            <Receipt size={18} className="text-[#6ac045] dark:text-[#7ae053]" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            My Transactions
          </h1>
        </div>
        <p className="text-sm text-gray-400 dark:text-gray-500 ml-12">
          Your complete payment history
        </p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
        {/* Total Transactions Card */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800/80 shadow-sm p-4">
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-1 font-medium">
            Total Transactions
          </p>
          <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            {transactions?.length ?? 0}
          </p>
        </div>

        {/* Total Spent Card */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800/80 shadow-sm p-4">
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-1 font-medium">
            Total Spent
          </p>
          <p className="text-2xl font-bold text-[#6ac045] dark:text-[#7ae053] flex items-center gap-0.5">
            <span className="text-xl font-medium">৳</span>
            {transactions
              ?.reduce((sum, tx) => sum + Number(tx.amount), 0)
              .toLocaleString()}
          </p>
        </div>

        {/* Status Verification Bar */}
        <div className="col-span-2 md:col-span-1 bg-[#6ac045]/5 dark:bg-[#6ac045]/10 border border-[#6ac045]/20 dark:border-[#6ac045]/30 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#6ac045]/10 dark:bg-[#6ac045]/20 flex items-center justify-center shrink-0">
            <Receipt size={18} className="text-[#6ac045] dark:text-[#7ae053]" />
          </div>
          <div>
            <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
              Status
            </p>
            <p className="text-sm font-bold text-[#3f7a23] dark:text-[#7ae053]">
              All Payments Verified
            </p>
          </div>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800/80 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800">
          <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Transaction History
          </h2>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800/50">
            <tr>
              <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                Transaction ID
              </th>
              <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                Ticket Title
              </th>
              <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                Amount
              </th>
              <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                Payment Date
              </th>
              <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-gray-800/60">
            {transactions?.map((tx) => (
              <tr
                key={tx._id}
                className="hover:bg-gray-50/80 dark:hover:bg-gray-800/40 transition-colors group"
              >
                <td className="px-6 py-4">
                  <span className="font-mono text-xs bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 px-2 py-1 rounded-lg group-hover:bg-gray-200 dark:group-hover:bg-gray-700 transition-colors">
                    {(tx.transjisoionid || tx.transactionId || tx._id)?.slice(
                      0,
                      20,
                    ) ?? "—"}
                    ...
                  </span>
                </td>
                <td className="px-6 py-4 font-semibold text-gray-800 dark:text-gray-200 max-w-[200px]">
                  <span className="line-clamp-1">{tx.title}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="font-bold text-gray-800 dark:text-gray-100 flex items-center gap-0.5">
                    <span>৳</span>
                    {Number(tx.amount).toLocaleString()}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-500 dark:text-gray-400 text-xs">
                  {new Date(tx.paymentdate).toLocaleString("en-US", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 bg-[#6ac045]/10 dark:bg-[#6ac045]/20 text-[#3f7a23] dark:text-[#7ae053] border border-[#6ac045]/20 dark:border-[#6ac045]/40 text-xs font-semibold px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6ac045] dark:bg-[#7ae053]" />
                    Paid
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Desktop Empty State */}
        {(!transactions || transactions.length === 0) && (
          <div className="text-center py-16">
            <div className="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-3">
              <Receipt size={20} className="text-gray-300 dark:text-gray-600" />
            </div>
            <p className="text-gray-400 dark:text-gray-500 text-sm font-medium">
              No transactions yet
            </p>
            <p className="text-gray-300 dark:text-gray-600 text-xs mt-1">
              Your payment history will appear here
            </p>
          </div>
        )}
      </div>

      {/* Mobile Cards View */}
      <div className="md:hidden flex flex-col gap-3">
        {/* Mobile Empty State */}
        {(!transactions || transactions.length === 0) && (
          <div className="text-center py-16 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
            <div className="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-3">
              <Receipt size={20} className="text-gray-300 dark:text-gray-600" />
            </div>
            <p className="text-gray-400 dark:text-gray-500 text-sm font-medium">
              No transactions yet
            </p>
          </div>
        )}

        {transactions?.map((tx) => (
          <div
            key={tx._id}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800/80 p-4 flex flex-col gap-3"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="font-bold text-gray-800 dark:text-gray-100 text-sm line-clamp-2 flex-1">
                {tx.title}
              </p>
              <span className="inline-flex items-center gap-1 bg-[#6ac045]/10 dark:bg-[#6ac045]/20 text-[#3f7a23] dark:text-[#7ae053] border border-[#6ac045]/20 dark:border-[#6ac045]/40 text-xs font-semibold px-2 py-0.5 rounded-full shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6ac045] dark:bg-[#7ae053]" />
                Paid
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500 font-mono bg-gray-50 dark:bg-gray-800 px-2.5 py-1.5 rounded-lg max-w-[180px]">
                <Hash size={11} />
                <span className="truncate">
                  {(tx.transjisoionid || tx.transactionId || tx._id)?.slice(
                    0,
                    18,
                  ) ?? "—"}
                  ...
                </span>
              </div>
              <span className="font-bold text-gray-800 dark:text-gray-100 text-base">
                ৳{Number(tx.amount).toLocaleString()}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500 border-t border-gray-50 dark:border-gray-800/60 pt-2">
              <Calendar size={12} />
              {new Date(tx.paymentdate).toLocaleString("en-US", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionPage;
