
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  FaArrowLeft,
  FaBook,
  FaCalendarAlt,
  FaCheck,
  FaExchangeAlt,
  FaSearch,
  FaUndo,
  FaUser,
  FaTimes,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useBorrowing } from "../hooks/useBorrowing";
import { useReturn } from "../hooks/useReturn";

const formatDate = (date) => {
  if (!date) return "-";

  const value = date instanceof Date ? date : new Date(date);

  if (Number.isNaN(value.getTime())) return "-";

  return value.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
};

const getBorrowingStatus = (borrowing) => {
  const status = (borrowing?.status || "borrowed").toLowerCase();

  if (status === "returned") return "returned";

  if (status === "overdue") return "overdue";

  const dueDate = borrowing?.dueDate ? new Date(borrowing.dueDate) : null;
  if (dueDate && !Number.isNaN(dueDate.getTime()) && dueDate < new Date()) {
    return "overdue";
  }

  return "borrowed";
};

/* =========================
   MAIN PAGE
========================= */

function ReturnBorrowing() {
  const navigate = useNavigate();
  const { getBorrowing, isLoading: isBorrowingLoading } = useBorrowing();
  const { returnBook, isLoading: isReturning } = useReturn();

  const [borrowings, setBorrowings] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedBorrowing, setSelectedBorrowing] = useState(null);
  const [returnSummary, setReturnSummary] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const itemsPerPage = 5;

  useEffect(() => {
    const loadBorrowings = async () => {
      const response = await getBorrowing();
      const list = response?.borrowings || [];
      const activeBorrowings = list.filter(
        (item) => (item?.status || "").toLowerCase() !== "returned"
      );
      setBorrowings(activeBorrowings);
    };

    loadBorrowings();
  }, [getBorrowing]);

  const filteredBorrowings = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return (borrowings || []).filter((borrowing) => {
      const memberName = borrowing?.member?.name || "";
      const memberCode = borrowing?.member?.memberCode || borrowing?.member?.code || "";
      const bookTitle = borrowing?.book?.title || "";
      const bookAuthor = borrowing?.book?.author || "";
      const borrowingId = borrowing?._id || borrowing?.id || "";

      const matchesSearch =
        !searchValue ||
        memberName.toLowerCase().includes(searchValue) ||
        memberCode.toLowerCase().includes(searchValue) ||
        bookTitle.toLowerCase().includes(searchValue) ||
        bookAuthor.toLowerCase().includes(searchValue) ||
        borrowingId.toLowerCase().includes(searchValue);

      const recordStatus = getBorrowingStatus(borrowing);
      const matchesStatus =
        statusFilter === "all" || recordStatus === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [borrowings, search, statusFilter]);

  const totalPages = Math.ceil(filteredBorrowings.length / itemsPerPage) || 1;

  const paginatedBorrowings = filteredBorrowings.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleStatusFilter = (value) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const handleOpenReturn = (borrowing) => {
    setSelectedBorrowing(borrowing);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedBorrowing(null);
    setReturnSummary(null);
  };

  const handleConfirmReturn = async () => {
    if (!selectedBorrowing) return;

    const id = selectedBorrowing._id || selectedBorrowing.id;
    if (!id) return;

    const response = await returnBook(id);

    if (response?.success) {
      setReturnSummary({
        overdueDays: response.overdueDays || 0,
        fine: response.fine || 0,
        returnedAt: response.borrowing?.returnDate || new Date().toISOString(),
      });

      toast.success(response.message || "Book returned successfully!");

      const refreshed = await getBorrowing();
      const list = refreshed?.borrowings || [];
      setBorrowings(
        list.filter((item) => (item?.status || "").toLowerCase() !== "returned")
      );
    }
  };

  return (
    <div className="mx-auto w-full max-w-7xl p-3 sm:p-5">

      {/* =========================
          PAGE HEADER
      ========================= */}

      <div className="mb-6 flex items-center gap-3">

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
        >
          <FaArrowLeft className="text-sm" />
        </button>

        <div>
          <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">
            Return Books
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage active borrowing transactions and return books
          </p>
        </div>

      </div>

      {/* =========================
          MAIN CARD
      ========================= */}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        {/* Toolbar */}
        <ReturnToolbar
          search={search}
          statusFilter={statusFilter}
          onSearch={handleSearch}
          onStatusChange={handleStatusFilter}
        />

        {/* Table */}
        <BorrowingTable
          borrowings={paginatedBorrowings}
          isLoading={isBorrowingLoading || isReturning}
          onReturn={handleOpenReturn}
        />

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}

      </div>

      {/* =========================
          RETURN MODAL
      ========================= */}

      {isModalOpen && (
        <ReturnModal
          borrowing={selectedBorrowing}
          isReturning={isReturning}
          returnSummary={returnSummary}
          onClose={handleCloseModal}
          onConfirm={handleConfirmReturn}
        />
      )}

    </div>
  );
}

/* =========================================================
   RETURN TOOLBAR
========================================================= */

function ReturnToolbar({
  search,
  statusFilter,
  onSearch,
  onStatusChange,
}) {
  return (
    <div className="border-b border-slate-100 p-5">

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

        {/* Title */}
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <FaUndo className="text-sm" />
            </div>

            <h2 className="font-semibold text-slate-800">
              Active Borrowings
            </h2>
          </div>

          <p className="mt-2 text-sm text-slate-400">
            Select a borrowing transaction to return a book
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col gap-3 sm:flex-row">

          {/* Search */}
          <div className="relative">

            <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search member or book..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white sm:w-64"
            />

          </div>

          {/* Status */}
          <select
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white"
          >
            <option value="all">
              All Status
            </option>

            <option value="borrowed">
              Borrowed
            </option>

            <option value="overdue">
              Overdue
            </option>
          </select>

        </div>

      </div>
    </div>
  );
}

/* =========================================================
   BORROWING TABLE
========================================================= */

function BorrowingTable({
  borrowings,
  isLoading,
  onReturn,
}) {
  return (
    <div className="overflow-x-auto">

      <table className="w-full min-w-[850px] text-left">

        <thead>
          <tr className="border-b border-slate-100 bg-slate-50/70">

            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Member
            </th>

            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Book
            </th>

            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Borrowed
            </th>

            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Due Date
            </th>

            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Status
            </th>

            <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-400">
              Action
            </th>

          </tr>
        </thead>

        <tbody>

          {isLoading ? (
            <tr>
              <td colSpan="6" className="py-14 text-center text-sm text-slate-500">
                Loading borrowings...
              </td>
            </tr>
          ) : borrowings.length > 0 ? (
            borrowings.map((borrowing) => {
              const member = borrowing?.member || {};
              const book = borrowing?.book || {};
              const status = getBorrowingStatus(borrowing);

              return (
                <tr
                  key={borrowing?._id || borrowing?.id}
                  className="border-b border-slate-100 transition hover:bg-slate-50 last:border-none"
                >

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-500">
                        {(member.name || "U").charAt(0)}
                      </div>

                      <div>
                        <p className="text-sm font-medium text-slate-700">
                          {member.name || "Unknown member"}
                        </p>

                        <p className="mt-0.5 text-xs text-slate-400">
                          {member.memberCode || member.code || "-"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                        <FaBook className="text-xs" />
                      </div>

                      <div>
                        <p className="text-sm font-medium text-slate-700">
                          {book.title || "Unknown book"}
                        </p>

                        <p className="mt-0.5 text-xs text-slate-400">
                          {book.author || "-"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <FaCalendarAlt className="text-xs text-slate-300" />
                      {formatDate(borrowing?.borrowDate)}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={
                        status === "overdue"
                          ? "text-sm font-medium text-red-500"
                          : "text-sm text-slate-600"
                      }
                    >
                      {formatDate(borrowing?.dueDate)}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={status} />
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => onReturn(borrowing)}
                      className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                    >
                      <FaUndo />
                      Return
                    </button>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td
                colSpan="6"
                className="py-14 text-center"
              >

                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                  <FaExchangeAlt />
                </div>

                <p className="mt-3 text-sm font-medium text-slate-600">
                  No borrowing transactions found
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Try changing your search or status filter.
                </p>

              </td>
            </tr>
          )}

        </tbody>

      </table>
    </div>
  );
}

/* =========================================================
   STATUS BADGE
========================================================= */

function StatusBadge({ status }) {
  const isOverdue = status === "overdue";

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium capitalize ${
        isOverdue
          ? "bg-red-50 text-red-500"
          : "bg-blue-50 text-blue-600"
      }`}
    >
      {status}
    </span>
  );
}

/* =========================================================
   RETURN MODAL
========================================================= */

function ReturnModal({
  borrowing,
  isReturning,
  returnSummary,
  onClose,
  onConfirm,
}) {
  if (!borrowing) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">
        <div className="flex items-start justify-between border-b border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <FaUndo />
            </div>

            <div>
              <h2 className="font-semibold text-slate-800">
                Return Book
              </h2>

              <p className="text-sm text-slate-400">
                Confirm this return transaction
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <FaTimes />
          </button>
        </div>

        <div className="p-5">
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm">
                <FaUser />
              </div>

              <div>
                <p className="text-xs text-slate-400">Member</p>
                <p className="text-sm font-semibold text-slate-700">
                  {borrowing.member?.name || "Unknown member"}
                </p>
                <p className="text-xs text-slate-400">
                  {borrowing.member?.memberCode || borrowing.member?.code || "-"}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 border-t border-slate-200 pt-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-slate-500 shadow-sm">
                <FaBook />
              </div>

              <div>
                <p className="text-xs text-slate-400">Book</p>
                <p className="text-sm font-semibold text-slate-700">
                  {borrowing.book?.title || "Unknown book"}
                </p>
                <p className="text-xs text-slate-400">
                  {borrowing.book?.author || "-"}
                </p>
              </div>
            </div>
          </div>

          {returnSummary ? (
            <div className="mt-4 rounded-lg border border-green-100 bg-green-50 p-3">
              <p className="text-sm font-semibold text-green-700">Return completed</p>
              <div className="mt-2 space-y-1 text-xs text-green-800">
                <p>Returned on: {formatDate(returnSummary.returnedAt)}</p>
                <p>Overdue days: {returnSummary.overdueDays}</p>
                <p>Fine: ${Number(returnSummary.fine || 0).toFixed(2)}</p>
              </div>
            </div>
          ) : (
            <div className="mt-4 rounded-lg border border-blue-100 bg-blue-50 p-3">
              <p className="text-xs leading-5 text-blue-700">
                The return date, overdue days, fine, status, and book stock will be calculated by the backend.
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 p-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
          >
            {returnSummary ? "Close" : "Cancel"}
          </button>

          {!returnSummary && (
            <button
              type="button"
              onClick={onConfirm}
              disabled={isReturning}
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FaCheck />
              {isReturning ? "Processing..." : "Confirm Return"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   PAGINATION
========================================================= */

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  return (
    <div className="flex items-center justify-between border-t border-slate-100 px-5 py-4">

      <p className="text-xs text-slate-400">
        Page {currentPage} of {totalPages}
      </p>

      <div className="flex items-center gap-2">

        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
          (page) => (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              className={`hidden h-8 w-8 items-center justify-center rounded-lg text-xs font-medium sm:flex ${
                currentPage === page
                  ? "bg-blue-600 text-white"
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              {page}
            </button>
          )
        )}

        <button
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>

      </div>
    </div>
  );
}

export default ReturnBorrowing;
