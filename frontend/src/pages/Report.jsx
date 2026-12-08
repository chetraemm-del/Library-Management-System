import React, { useEffect, useMemo, useState } from "react";
import {
  FaBook,
  FaCalendarAlt,
  FaCheckCircle,
  FaClock,
  FaDownload,
  FaExclamationCircle,
  FaSearch,
} from "react-icons/fa";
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
        id: borrowing._id,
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
        item.id.toLowerCase().includes(searchText) ||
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

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Borrowing Report
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            View and analyze library borrowing transactions
          </p>
        </div>

        <button
          onClick={() => console.log("Export report")}
          className="flex w-fit items-center gap-2 rounded-lg bg-slate-800 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
        >
          <FaDownload size={14} />
          Export Report
        </button>
      </div>

      {/* Summary Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Borrowings"
          value={totalBorrowings}
          icon={<FaBook />}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
        />

        <SummaryCard
          title="Currently Borrowed"
          value={activeBorrowings}
          icon={<FaClock />}
          iconBg="bg-amber-50"
          iconColor="text-amber-600"
        />

        <SummaryCard
          title="Returned"
          value={returnedBorrowings}
          icon={<FaCheckCircle />}
          iconBg="bg-green-50"
          iconColor="text-green-600"
        />

        <SummaryCard
          title="Overdue"
          value={overdueBorrowings}
          icon={<FaExclamationCircle />}
          iconBg="bg-red-50"
          iconColor="text-red-600"
        />
      </div>

      {/* Filters */}
      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4">
          <h2 className="font-semibold text-slate-800">
            Report Filters
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Filter borrowing transactions by date and status
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* Search */}
          <div className="lg:col-span-2">
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Search
            </label>

            <div className="relative">
              <FaSearch
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={14}
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search member, book or borrowing ID..."
                className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Status
            </label>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="All">All Status</option>
              <option value="Borrowed">Borrowed</option>
              <option value="Returned">Returned</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>

          {/* From Date */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              From Date
            </label>

            <div className="relative">
              <FaCalendarAlt
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={14}
              />

              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          {/* To Date */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              To Date
            </label>

            <div className="relative">
              <FaCalendarAlt
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={14}
              />

              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
        </div>

        {/* Clear Filters */}
        {(search || statusFilter !== "All" || fromDate || toDate) && (
          <div className="mt-4 flex justify-end">
            <button
              onClick={() => {
                setSearch("");
                setStatusFilter("All");
                setFromDate("");
                setToDate("");
              }}
              className="text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Report Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {/* Table Header */}
        <div className="border-b border-slate-200 px-5 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-slate-800">
                Borrowing Transactions
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {filteredBorrowings.length} transaction
                {filteredBorrowings.length !== 1 ? "s" : ""} found
              </p>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50">
              <tr className="border-b border-slate-200">
                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Borrowing ID
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Member
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Book
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Borrow Date
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Due Date
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Return Date
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredBorrowings.length > 0 ? (
                filteredBorrowings.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <span className="font-medium text-blue-600">
                        {item.id}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-slate-800">
                        {item.member}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {item.book}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {formatDate(item.borrowDate)}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {formatDate(item.dueDate)}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {formatDate(item.returnDate)}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={item.status} />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="px-5 py-12 text-center"
                  >
                    <FaBook className="mx-auto mb-3 text-3xl text-slate-300" />

                    <p className="font-medium text-slate-600">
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
      </div>
    </div>
  );
}

/* =========================
   Summary Card
========================= */

function SummaryCard({
  title,
  value,
  icon,
  iconBg,
  iconColor,
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-2 text-2xl font-bold text-slate-800">
            {value}
          </h3>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-lg ${iconBg} ${iconColor}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

/* =========================
   Status Badge
========================= */

function StatusBadge({ status }) {
  const styles = {
    Borrowed:
      "bg-blue-50 text-blue-600 border-blue-100",

    Returned:
      "bg-green-50 text-green-600 border-green-100",

    Overdue:
      "bg-red-50 text-red-600 border-red-100",
  };

  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${
        styles[status] || "bg-slate-50 text-slate-600 border-slate-100"
      }`}
    >
      {status}
    </span>
  );
}

export default Report;
