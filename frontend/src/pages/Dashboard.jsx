import {
  FaBook,
  FaExchangeAlt,
  FaMoneyBillWave,
  FaUsers,
} from "react-icons/fa";

import { useCurrent } from "../hooks/auth/useCurrent";
import { useGeneralReport } from "../hooks/useGeneralReport";
import BorrowingChart from "../components/BorrowingChart";

const formatDate = (value) => {
  if (!value) return "-";

  return new Date(value).toLocaleString([], {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

function Dashboard() {
  const { data: user } = useCurrent();
  const { data: report, isLoading } = useGeneralReport();

  const reportData = report || {};
  const recentBorrowed = reportData.lastFiveBorrowed || [];

  const stats = [
    {
      title: "Total Books",
      value: reportData.totalBooks ?? 0,
      description: "Books in library",
      icon: <FaBook />,
    },
    {
      title: "Total Copies",
      value: reportData.totalCopies ?? 0,
      description: "Available book copies",
      icon: <FaBook />,
    },
    {
      title: "Total Members",
      value: reportData.totalMembers ?? 0,
      description: "Registered members",
      icon: <FaUsers />,
    },
    {
      title: "Borrowed Books",
      value: reportData.borrowedBooks ?? 0,
      description: "Currently borrowed",
      icon: <FaExchangeAlt />,
    },
    {
      title: "Monthly Fine",
      value: `$${reportData.totalMonthlyFine ?? 0}`,
      description: "Fines collected this month",
      icon: <FaMoneyBillWave />,
    },
  ];

  return (
    <div className="mx-auto w-full max-w-7xl p-4 sm:p-6">
      <div className="mb-7">
        <p className="mb-1 text-sm font-medium text-slate-400">
          Library Dashboard
        </p>

        <h1 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
          Welcome back, {user?.username || "User"}
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Here is what is happening in your library today.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="group rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center justify-between gap-2">
              {/* Text */}
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-slate-500">
                  {stat.title}
                </p>

                <h2 className="mt-0.5 text-xl font-bold tracking-tight text-slate-800">
                  {isLoading ? "..." : stat.value}
                </h2>

                <p className="truncate text-[10px] text-slate-400">
                  {stat.description}
                </p>
              </div>

              {/* Icon */}
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sm text-slate-600 transition-colors group-hover:bg-slate-800 group-hover:text-white">
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>
   
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
      
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-800">
                Borrowing Overview
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                Library borrowing activity
              </p>
            </div>
          </div>

          <BorrowingChart />
        </div>

     
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-slate-800">Today</h2>

            <p className="mt-1 text-sm text-slate-400">
              Current borrowing status
            </p>
          </div>

          <div className="space-y-1">
            <Summary
              label="Borrowed today"
              value={reportData.totalBorrowToday ?? 0}
            />

            <Summary
              label="Returned books"
              value={reportData.returnedBooks ?? 0}
            />

            <Summary
              label="Overdue books"
              value={reportData.overdueBooks ?? 0}
              danger
            />

            <Summary label="Total users" value={reportData.totalUser ?? 0} />
          </div>

    
          <div className="mt-6 rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Library status
            </p>

            <p className="mt-1 text-sm font-semibold text-slate-700">
              Everything is being monitored
            </p>
          </div>
        </div>
      </div>

      
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* HEADER */}
        <div className="flex flex-col gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">
              Recent Borrowings
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Latest library transactions
            </p>
          </div>

          <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
            Last 5
          </span>
        </div>


        <div className="overflow-x-auto">
          <table className="w-full min-w-175 text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70">
                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Member
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Book
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Status
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Borrowed
                </th>
              </tr>
            </thead>

            <tbody>
              {recentBorrowed.length ? (
                recentBorrowed.map((item) => (
                  <tr
                    key={item._id}
                    className="border-b border-slate-100 transition-colors last:border-none hover:bg-slate-50"
                  >
          
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600">
                          {item.member?.name?.charAt(0)?.toUpperCase() || "?"}
                        </div>

                        <span className="text-sm font-medium text-slate-700">
                          {item.member?.name || "-"}
                        </span>
                      </div>
                    </td>

       
                    <td className="px-5 py-4">
                      <span className="text-sm text-slate-600">
                        {item.book?.title || "-"}
                      </span>
                    </td>

      
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize ${
                          item.status === "overdue"
                            ? "bg-red-50 text-red-500"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {item.status || "-"}
                      </span>
                    </td>

         
                    <td className="px-5 py-4 text-xs text-slate-400">
                      {formatDate(item.borrowDate)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="py-12 text-center text-sm text-slate-400"
                  >
                    {isLoading
                      ? "Loading borrowings..."
                      : "No recent borrowings"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Summary({ label, value, danger = false }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-100 py-4 last:border-none">
      <span className="text-sm text-slate-500">{label}</span>

      <span
        className={`text-lg font-semibold ${
          danger ? "text-red-500" : "text-slate-700"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

export default Dashboard;
