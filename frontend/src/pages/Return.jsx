
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  ArrowRight,
  ArrowRightLeft,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Search,
  RotateCcw,
  UserRound,
  X,
  AlertCircle,
  Receipt,
  Sparkles,
} from "lucide-react";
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
      const memberCode =
        borrowing?.member?.memberCode || borrowing?.member?.code || "";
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
    <div className="min-h-screen bg-[#f8f7fc] px-3 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-100 bg-white text-[#51427d] shadow-sm transition hover:border-violet-300 hover:bg-violet-50"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-[#211d45]">
                Return Books
              </h1>
              <span className="rounded-full bg-violet-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-violet-700">
                Returns
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              Manage active borrowing transactions and return books
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-violet-100/80 bg-white shadow-[0_4px_20px_rgba(76,54,130,0.05)]">
          <ReturnToolbar
            search={search}
            statusFilter={statusFilter}
            onSearch={handleSearch}
            onStatusChange={handleStatusFilter}
          />

          <BorrowingTable
            borrowings={paginatedBorrowings}
            isLoading={isBorrowingLoading || isReturning}
            onReturn={handleOpenReturn}
          />

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>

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
    </div>
  );
}

function ReturnToolbar({
  search,
  statusFilter,
  onSearch,
  onStatusChange,
}) {
  return (
    <div className="border-b border-violet-50 p-5 sm:p-6">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
              <RotateCcw size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-[#211d45]">
                Active Borrowings
              </h2>
              <p className="mt-0.5 text-sm text-slate-400">
                Select a transaction to return a book
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative">
            <Search
              size={17}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search member or book..."
              className="w-full rounded-xl border border-violet-100 bg-[#faf9fd] py-2.5 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100/60 sm:w-64"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
            className="rounded-xl border border-violet-100 bg-[#faf9fd] px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100/60"
          >
            <option value="all">All Status</option>
            <option value="borrowed">Borrowed</option>
            <option value="overdue">Overdue</option>
          </select>
        </div>
      </div>
    </div>
  );
}

function BorrowingTable({ borrowings, isLoading, onReturn }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[850px] text-left">
        <thead>
          <tr className="border-b border-violet-50 bg-[#faf9fd]">
            <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Member
            </th>
            <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Book
            </th>
            <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Borrowed
            </th>
            <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Due Date
            </th>
            <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Status
            </th>
            <th className="px-5 py-4 text-right text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Action
            </th>
          </tr>
        </thead>

        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan="6" className="py-16 text-center">
                <div className="flex items-center justify-center gap-2 text-sm text-slate-400">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-violet-200 border-t-violet-600" />
                  Loading borrowings...
                </div>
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
                  className="border-b border-slate-50 transition hover:bg-violet-50/30 last:border-none"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-sm font-bold text-violet-700">
                        {(member.name || "U").charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#30294f]">
                          {member.name || "Unknown member"}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {member.memberCode || member.code || "-"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-violet-600">
                        <BookOpen size={18} />
                      </div>
                      <div>
                        <p className="max-w-[210px] truncate text-sm font-semibold text-[#30294f]">
                          {book.title || "Unknown book"}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {book.author || "-"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <CalendarDays size={15} className="text-violet-400" />
                      {formatDate(borrowing?.borrowDate)}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div
                      className={`flex items-center gap-2 text-sm ${
                        status === "overdue"
                          ? "font-semibold text-red-500"
                          : "text-slate-500"
                      }`}
                    >
                      <CalendarDays
                        size={15}
                        className={
                          status === "overdue"
                            ? "text-red-400"
                            : "text-violet-400"
                        }
                      />
                      {formatDate(borrowing?.dueDate)}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={status} />
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => onReturn(borrowing)}
                      className="inline-flex items-center gap-2 rounded-xl border border-violet-100 bg-violet-50 px-3.5 py-2 text-xs font-semibold text-violet-700 transition hover:border-violet-600 hover:bg-violet-600 hover:text-white"
                    >
                      <RotateCcw size={14} />
                      Return
                    </button>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="6" className="py-16 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-300">
                  <ArrowRightLeft size={25} />
                </div>
                <p className="mt-4 text-sm font-semibold text-[#30294f]">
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

function StatusBadge({ status }) {
  const isOverdue = status === "overdue";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
        isOverdue
          ? "bg-red-50 text-red-600"
          : "bg-violet-50 text-violet-700"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isOverdue ? "bg-red-500" : "bg-violet-500"
        }`}
      />
      {status}
    </span>
  );
}

function ReturnModal({
  borrowing,
  isReturning,
  returnSummary,
  onClose,
  onConfirm,
}) {
  if (!borrowing) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#211d45]/50 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-violet-100 bg-white shadow-2xl shadow-violet-950/20">
        <div className="flex items-start justify-between border-b border-violet-50 p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
              <RotateCcw size={20} />
            </div>
            <div>
              <h2 className="font-bold text-[#211d45]">Return Book</h2>
              <p className="mt-1 text-xs text-slate-400">
                Confirm this return transaction
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition hover:bg-violet-50 hover:text-violet-700"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          <div className="rounded-xl border border-violet-100 bg-[#faf9fd] p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                <UserRound size={19} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-slate-400">
                  Member
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-[#30294f]">
                  {borrowing.member?.name || "Unknown member"}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {borrowing.member?.memberCode ||
                    borrowing.member?.code ||
                    "-"}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 border-t border-violet-100 pt-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-violet-700">
                <BookOpen size={19} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-slate-400">Book</p>
                <p className="mt-0.5 truncate text-sm font-semibold text-[#30294f]">
                  {borrowing.book?.title || "Unknown book"}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {borrowing.book?.author || "-"}
                </p>
              </div>
            </div>
          </div>

          {returnSummary ? (
            <div className="mt-5 overflow-hidden rounded-xl border border-emerald-100 bg-emerald-50/70">
              <div className="flex items-center gap-2 border-b border-emerald-100 px-4 py-3">
                <CheckCircle2 size={18} className="text-emerald-600" />
                <p className="text-sm font-bold text-emerald-700">
                  Return completed
                </p>
              </div>

              <div className="space-y-3 p-4">
                <SummaryItem
                  label="Returned On"
                  value={formatDate(returnSummary.returnedAt)}
                />
                <SummaryItem
                  label="Overdue Days"
                  value={`${returnSummary.overdueDays} days`}
                />
                <div className="flex items-center justify-between border-t border-emerald-100 pt-3">
                  <span className="text-sm font-medium text-emerald-700">
                    Total Fine
                  </span>
                  <span className="text-lg font-bold text-emerald-700">
                    ${Number(returnSummary.fine || 0).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-5 flex gap-3 rounded-xl border border-violet-100 bg-violet-50/70 p-4">
              <AlertCircle
                size={18}
                className="mt-0.5 shrink-0 text-violet-600"
              />
              <p className="text-xs leading-relaxed text-violet-700">
                The return date, overdue days, fine, status, and book stock will
                be calculated by the backend.
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-violet-50 p-5 sm:flex-row sm:justify-end sm:p-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-violet-100 px-5 py-3 text-sm font-semibold text-slate-500 transition hover:bg-violet-50 hover:text-violet-700"
          >
            {returnSummary ? "Close" : "Cancel"}
          </button>

          {!returnSummary && (
            <button
              type="button"
              onClick={onConfirm}
              disabled={isReturning}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-[#8065d5] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-violet-200 transition hover:shadow-lg hover:shadow-violet-200 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Check size={17} />
              {isReturning ? "Processing..." : "Confirm Return"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function SummaryItem({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs text-emerald-600/80">{label}</span>
      <span className="text-sm font-semibold text-emerald-800">{value}</span>
    </div>
  );
}

function Pagination({ currentPage, totalPages, onPageChange }) {
  return (
    <div className="flex flex-col gap-3 border-t border-violet-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs text-slate-400">
        Page <span className="font-semibold text-[#30294f]">{currentPage}</span>{" "}
        of <span className="font-semibold text-[#30294f]">{totalPages}</span>
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="flex items-center gap-1.5 rounded-xl border border-violet-100 px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-violet-50 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={15} />
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
          (page) => (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              className={`hidden h-9 w-9 items-center justify-center rounded-xl text-xs font-semibold transition sm:flex ${
                currentPage === page
                  ? "bg-violet-600 text-white shadow-md shadow-violet-200"
                  : "text-slate-500 hover:bg-violet-50 hover:text-violet-700"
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
          className="flex items-center gap-1.5 rounded-xl border border-violet-100 px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-violet-50 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
}

export default ReturnBorrowing;
