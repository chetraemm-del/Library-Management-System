
import React, { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Download,
  AlertCircle,
  Search,
  RotateCcw,
  TrendingUp,
  Users,
  Filter,
} from "lucide-react";
import { useBorrowing } from "../hooks/useBorrowing";

function Report() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [borrowings, setBorrowings] = useState([]);

  const { getBorrowing, isLoading } = useBorrowing();

  useEffect(() => {
    const loadBorrowings = async () => {
      const response = await getBorrowing();
      setBorrowings(response?.borrowings || []);
    };

    loadBorrowings();
  }, [getBorrowing]);

  const reportBorrowings = useMemo(() => {
    const now = new Date();

    return borrowings.map((borrowing) => {
      const isOverdue =
        borrowing.status === "borrowed" &&
        !borrowing.returnDate &&
        borrowing.dueDate &&
        new Date(borrowing.dueDate) < now;

      return {
        member: borrowing.member?.name || "Unknown member",
        book: borrowing.book?.title || "Unknown book",
        borrowDate: borrowing.borrowDate,
        dueDate: borrowing.dueDate,
        returnDate: borrowing.returnDate,
        status: borrowing.returnDate
          ? "Returned"
          : isOverdue
            ? "Overdue"
            : "Borrowed",
      };
    });
  }, [borrowings]);

  const filteredBorrowings = useMemo(() => {
    return reportBorrowings.filter((item) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        item.member.toLowerCase().includes(searchText) ||
        item.book.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesFromDate =
        !fromDate || item.borrowDate >= fromDate;

      const matchesToDate =
        !toDate || item.borrowDate <= toDate;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesFromDate &&
        matchesToDate
      );
    });
  }, [reportBorrowings, search, statusFilter, fromDate, toDate]);

  const totalBorrowings = reportBorrowings.length;

  const activeBorrowings = reportBorrowings.filter(
    (item) => item.status === "Borrowed"
  ).length;

  const returnedBorrowings = reportBorrowings.filter(
    (item) => item.status === "Returned"
  ).length;

  const overdueBorrowings = reportBorrowings.filter(
    (item) => item.status === "Overdue"
  ).length;

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setFromDate("");
    setToDate("");
  };

  const hasFilters = search || statusFilter !== "All" || fromDate || toDate;

  return (
    <div className="min-h-screen bg-[#f8f7fc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-violet-600">
              <TrendingUp size={16} />
              Library Analytics
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-[#211d45] sm:text-3xl">
              Borrowing Report
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Monitor and analyze library borrowing activities.
            </p>
          </div>

          <button
            onClick={() => console.log("Export report")}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-[#8065d5] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:shadow-violet-300 sm:w-fit"
          >
            <Download size={17} />
            Export Report
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            title="Total Borrowings"
            value={totalBorrowings}
            icon={BookOpen}
            description="All transactions"
            iconBg="bg-violet-100"
            iconColor="text-violet-600"
          />

          <SummaryCard
            title="Currently Borrowed"
            value={activeBorrowings}
            icon={Clock3}
            description="Books not yet returned"
            iconBg="bg-amber-100"
            iconColor="text-amber-600"
          />

          <SummaryCard
            title="Returned"
            value={returnedBorrowings}
            icon={CheckCircle2}
            description="Successfully returned"
            iconBg="bg-emerald-100"
            iconColor="text-emerald-600"
          />

          <SummaryCard
            title="Overdue"
            value={overdueBorrowings}
            icon={AlertCircle}
            description="Past due date"
            iconBg="bg-rose-100"
            iconColor="text-rose-600"
          />
        </div>

        <div className="rounded-2xl border border-violet-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                  <Filter size={18} />
                </div>
                <h2 className="font-bold text-[#211d45]">
                  Report Filters
                </h2>
              </div>
              <p className="mt-2 text-sm text-slate-500">
                Find transactions by member, book, status or date.
              </p>
            </div>

            {hasFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-2 text-sm font-semibold text-violet-600 transition hover:text-violet-800"
              >
                <RotateCcw size={15} />
                Clear Filters
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Search
              </label>
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search member or book..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-50"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-50"
              >
                <option value="All">All Status</option>
                <option value="Borrowed">Borrowed</option>
                <option value="Returned">Returned</option>
                <option value="Overdue">Overdue</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                From Date
              </label>
              <div className="relative">
                <CalendarDays
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-50"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                To Date
              </label>
              <div className="relative">
                <CalendarDays
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-50"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-violet-100 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                  <BookOpen size={18} />
                </div>
                <h2 className="font-bold text-[#211d45]">
                  Borrowing Transactions
                </h2>
              </div>
              <p className="mt-2 text-sm text-slate-500">
                Showing{" "}
                <span className="font-semibold text-violet-600">
                  {filteredBorrowings.length}
                </span>{" "}
                transaction{filteredBorrowings.length !== 1 ? "s" : ""}
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-lg bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700">
              <Users size={15} />
              Library Records
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="bg-[#faf9fe]">
                  {[
                    "Member",
                    "Book",
                    "Borrow Date",
                    "Due Date",
                    "Return Date",
                    "Status",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="whitespace-nowrap px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-500"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {isLoading ? (
                  <tr>
                    <td colSpan="6" className="px-5 py-16 text-center">
                      <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-violet-100 border-t-violet-600" />
                      <p className="mt-3 text-sm font-medium text-slate-500">
                        Loading borrowing records...
                      </p>
                    </td>
                  </tr>
                ) : filteredBorrowings.length > 0 ? (
                  filteredBorrowings.map((item, index) => (
                    <tr
                      key={`${item.member}-${item.book}-${index}`}
                      className="transition hover:bg-violet-50/40"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-sm font-bold text-violet-700">
                            {item.member.charAt(0).toUpperCase()}
                          </div>
                          <p className="font-semibold text-[#211d45]">
                            {item.member}
                          </p>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                          <BookOpen size={16} className="shrink-0 text-violet-500" />
                          {item.book}
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                        {formatDate(item.borrowDate)}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                        {formatDate(item.dueDate)}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                        {formatDate(item.returnDate)}
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={item.status} />
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-5 py-16 text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-400">
                        <BookOpen size={27} />
                      </div>
                      <p className="mt-4 font-semibold text-[#211d45]">
                        No borrowing records found
                      </p>
                      <p className="mt-1 text-sm text-slate-400">
                        Try changing your filters or search keyword.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col justify-between gap-2 border-t border-violet-100 bg-[#faf9fe] px-5 py-4 text-xs text-slate-500 sm:flex-row sm:items-center">
            <span>Library Management System</span>
            <span>
              {filteredBorrowings.length} of {totalBorrowings} records
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({
  title,
  value,
  icon: Icon,
  description,
  iconBg,
  iconColor,
}) {
  return (
    <div className="group rounded-2xl border border-violet-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-100/70">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-3 text-3xl font-bold tracking-tight text-[#211d45]">
            {value}
          </h3>
          <p className="mt-2 text-xs text-slate-400">{description}</p>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${iconBg} ${iconColor} transition group-hover:scale-110`}
        >
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Borrowed: "border-blue-100 bg-blue-50 text-blue-700",
    Returned: "border-emerald-100 bg-emerald-50 text-emerald-700",
    Overdue: "border-rose-100 bg-rose-50 text-rose-700",
  };

  const dots = {
    Borrowed: "bg-blue-500",
    Returned: "bg-emerald-500",
    Overdue: "bg-rose-500",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold ${
        styles[status] || "border-slate-100 bg-slate-50 text-slate-600"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dots[status] || "bg-slate-400"}`} />
      {status}
    </span>
  );
}

export default Report;
