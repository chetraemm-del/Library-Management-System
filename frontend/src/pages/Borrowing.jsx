import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  FaArrowLeft,
  FaBook,
  FaCalendarAlt,
  FaCheckCircle,
  FaChevronRight,
  FaExchangeAlt,
  FaPhone,
  FaSearch,
  FaUser,
  FaUsers,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useCurrent } from "../hooks/auth/useCurrent";
import { useBorrowing } from "../hooks/useBorrowing";
import { useQuery } from "../hooks/useQuery";

const getToday = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const formatDate = (date) => {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
};

function Borrowing() {
  const navigate = useNavigate();
  const { data: currentUser } = useCurrent();
  const { addBorrowing, isLoading: isSubmitting } = useBorrowing();

  const [selectedMember, setSelectedMember] = useState(null);
  const [selectedBook, setSelectedBook] = useState(null);

  const [borrowDate] = useState(getToday());
  const [dueDate, setDueDate] = useState("");

  const [searchMember, setSearchMember] = useState("");
  const [searchBook, setSearchBook] = useState("");

  const limit = 3

  const { data: members = [], isLoading: findingMember } = useQuery(
    "member",
    searchMember, "", limit
  );
  const { data: books = [], isLoading: findingBook } = useQuery(
    "book",
    searchBook, "", limit
  );

  const filteredMembers = useMemo(
    () => members.filter((member) => member?.name && member?.memberCode),
    [members]
  );

  const filteredBooks = useMemo(
    () => books.filter((book) => book?.title && book?.isbn),
    [books]
  );

  /* Select member */
  const handleSelectMember = (member) => {
    setSelectedMember(member);
    setSearchMember("");
  };

  /* Select book */
  const handleSelectBook = (book) => {
    setSelectedBook(book);
    setSearchBook("");
  };

  const handleBorrow = async () => {
    if (!selectedMember || !selectedBook) {
      toast.error("Please select both a member and a book.");
      return;
    }

    if (!dueDate) {
      toast.error("Please choose a due date.");
      return;
    }

    if (isSubmitting) return;

    const payload = {
      member: selectedMember._id || selectedMember.id,
      book: selectedBook._id || selectedBook.id,
      dueDate,
      issueBy: currentUser?._id || currentUser?.id,
    };

    const response = await addBorrowing(payload);

    if (response?.success) {
      toast.success(response.message || "Book borrowed successfully.");
      setSelectedMember(null);
      setSelectedBook(null);
      setDueDate("");
      navigate(-1);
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
            Borrow Book
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Create a new borrowing transaction
          </p>
        </div>

      </div>

      {/* =========================
          MAIN LAYOUT
      ========================= */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3">

        {/* =========================
            LEFT FORM
        ========================= */}
        <div className="space-y-5 lg:col-span-2">

          {/* MEMBER */}
          <MemberSearch
            searchMember={searchMember}
            setSearchMember={setSearchMember}
            filteredMembers={filteredMembers}
            findingMember={findingMember}
            selectedMember={selectedMember}
            onSelect={handleSelectMember}
            onRemove={() => setSelectedMember(null)}
          />

          {/* BOOK */}
          <BookSearch
            searchBook={searchBook}
            setSearchBook={setSearchBook}
            filteredBooks={filteredBooks}
            findingBook={findingBook}
            selectedBook={selectedBook}
            onSelect={handleSelectBook}
            onRemove={() => setSelectedBook(null)}
          />

          {/* BORROW INFORMATION */}
          <BorrowInformation
            borrowDate={borrowDate}
            dueDate={dueDate}
            setDueDate={setDueDate}
          />

        </div>

        {/* =========================
            RIGHT SUMMARY
        ========================= */}
        <BorrowSummary
          selectedMember={selectedMember}
          selectedBook={selectedBook}
          borrowDate={borrowDate}
          dueDate={dueDate}
          onBorrow={handleBorrow}
          onCancel={() => navigate(-1)}
        />

      </div>
    </div>
  );
}

/* =========================================================
   MEMBER SEARCH
========================================================= */

function MemberSearch({
  searchMember,
  setSearchMember,
  filteredMembers,
  findingMember,
  selectedMember,
  onSelect,
  onRemove,
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

      {/* Header */}
      <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-5">

        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <FaUsers />
        </div>

        <div>
          <h2 className="font-semibold text-slate-800">
            Select Member
          </h2>

          <p className="text-sm text-slate-400">
            Choose the member who will borrow the book
          </p>
        </div>

      </div>

      {!selectedMember ? (
        <>
          {/* Search */}
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400" />

            <input
              type="text"
              value={searchMember}
              onChange={(e) => setSearchMember(e.target.value)}
              placeholder="Search member by name or member code..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white"
            />
          </div>

          {/* Results */}
          <div className="mt-3 space-y-2">

            {findingMember ? (
              <p className="py-6 text-center text-sm text-slate-400">
                Loading members...
              </p>
            ) : filteredMembers.length > 0 ? (
              filteredMembers.map((member) => (
                <button
                  key={member._id || member.id}
                  type="button"
                  onClick={() => onSelect(member)}
                  className="flex w-full items-center justify-between rounded-lg border border-slate-100 p-3 text-left transition hover:border-blue-200 hover:bg-blue-50/50"
                >
                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600">
                      {member.name.charAt(0)}
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-700">
                        {member.name}
                      </p>

                      <p className="mt-0.5 text-xs text-slate-400">
                        {member.memberCode}
                      </p>
                    </div>

                  </div>

                  <div className="flex items-center gap-3">

                    <span className="hidden rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-600 sm:block">
                      {member.status}
                    </span>

                    <FaChevronRight className="text-xs text-slate-300" />

                  </div>
                </button>
              ))
            ) : (
              <p className="py-6 text-center text-sm text-slate-400">
                No members found
              </p>
            )}

          </div>
        </>
      ) : (
        /* Selected Member */
        <SelectedMember
          member={selectedMember}
          onRemove={onRemove}
        />
      )}
    </div>
  );
}

/* =========================================================
   SELECTED MEMBER
========================================================= */

function SelectedMember({ member, onRemove }) {
  return (
    <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4">

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-blue-600">
            <FaUser />
          </div>

          <div>
            <h3 className="font-semibold text-slate-800">
              {member.name}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {member.memberCode}
            </p>
          </div>

        </div>

        <button
          type="button"
          onClick={onRemove}
          className="text-xs font-medium text-slate-400 transition hover:text-slate-700"
        >
          Change
        </button>

      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-blue-100 pt-4 sm:grid-cols-3">

        <div>
          <p className="text-xs text-slate-400">
            Status
          </p>

          <p className="mt-1 text-sm font-medium text-green-600">
            {member.status}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-400">
            Phone
          </p>

          <p className="mt-1 flex items-center gap-1 text-sm font-medium text-slate-700">
            <FaPhone className="text-xs text-slate-400" />
            {member.phone}
          </p>
        </div>

      </div>
    </div>
  );
}

/* =========================================================
   BOOK SEARCH
========================================================= */

function BookSearch({
  searchBook,
  setSearchBook,
  filteredBooks,
  findingBook,
  selectedBook,
  onSelect,
  onRemove,
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

      {/* Header */}
      <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-5">

        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <FaBook />
        </div>

        <div>
          <h2 className="font-semibold text-slate-800">
            Select Book
          </h2>

          <p className="text-sm text-slate-400">
            Choose the book the member wants to borrow
          </p>
        </div>

      </div>

      {!selectedBook ? (
        <>
          {/* Search */}
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-400" />

            <input
              type="text"
              value={searchBook}
              onChange={(e) => setSearchBook(e.target.value)}
              placeholder="Search book by title, author or ISBN..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white"
            />
          </div>

          {/* Results */}
          <div className="mt-3 space-y-2">

            {findingBook ? (
              <p className="py-6 text-center text-sm text-slate-400">
                Loading books...
              </p>
            ) : filteredBooks.length > 0 ? (
              filteredBooks.map((book) => (
                <button
                  key={book._id || book.id}
                  type="button"
                  onClick={() => onSelect(book)}
                  disabled={book.stock <= 0}
                  className="flex w-full items-center justify-between rounded-lg border border-slate-100 p-3 text-left transition hover:border-blue-200 hover:bg-blue-50/50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                      <FaBook />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-700">
                        {book.title}
                      </p>

                      <p className="mt-0.5 text-xs text-slate-400">
                        {book.author}
                      </p>

                      <p className="mt-0.5 text-xs text-slate-400">
                        ISBN: {book.isbn}
                      </p>
                    </div>

                  </div>

                  <div className="ml-3 shrink-0 text-right">
                    <p className="text-xs text-slate-400">
                      Available
                    </p>

                    <p
                      className={`mt-0.5 text-sm font-semibold ${
                        book.stock > 0
                          ? "text-blue-600"
                          : "text-red-500"
                      }`}
                    >
                      {book.stock} copies
                    </p>
                  </div>

                </button>
              ))
            ) : (
              <p className="py-6 text-center text-sm text-slate-400">
                No books found
              </p>
            )}

          </div>
        </>
      ) : (
        <SelectedBook
          book={selectedBook}
          onRemove={onRemove}
        />
      )}
    </div>
  );
}

/* =========================================================
   SELECTED BOOK
========================================================= */

function SelectedBook({ book, onRemove }) {
  return (
    <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4">

      <div className="flex items-start justify-between gap-4">

        <div className="flex gap-4">

          {/* Cover */}
          <div className="flex h-24 w-16 shrink-0 items-center justify-center rounded-lg bg-slate-200 text-slate-500 shadow-sm">
            <FaBook className="text-xl" />
          </div>

          <div>
            <h3 className="font-semibold text-slate-800">
              {book.title}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {book.author}
            </p>

            <p className="mt-2 text-xs text-slate-400">
              ISBN: {book.isbn}
            </p>

            <p className="mt-2 text-xs font-medium text-blue-600">
              {book.stock} copies available
            </p>
          </div>

        </div>

        <button
          type="button"
          onClick={onRemove}
          className="shrink-0 text-xs font-medium text-slate-400 transition hover:text-slate-700"
        >
          Change
        </button>

      </div>
    </div>
  );
}

/* =========================================================
   BORROW INFORMATION
========================================================= */

function BorrowInformation({
  borrowDate,
  dueDate,
  setDueDate,
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

      {/* Header */}
      <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-5">

        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <FaCalendarAlt />
        </div>

        <div>
          <h2 className="font-semibold text-slate-800">
            Borrow Information
          </h2>

          <p className="text-sm text-slate-400">
            Set the borrowing and return dates
          </p>
        </div>

      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

        {/* Borrow Date */}
        <div>
          <label
            htmlFor="borrowDate"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Borrow Date
          </label>

          <input
            id="borrowDate"
            type="date"
            value={borrowDate}
            readOnly
            className="w-full rounded-lg border border-slate-200 bg-slate-100 px-4 py-2.5 text-sm text-slate-600 outline-none"
          />
        </div>

        {/* Due Date */}
        <div>
          <label
            htmlFor="dueDate"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Due Date
          </label>

          <input
            id="dueDate"
            type="date"
            value={dueDate}
            min={borrowDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white"
          />
        </div>

      </div>
    </div>
  );
}

/* =========================================================
   BORROW SUMMARY
========================================================= */

function BorrowSummary({
  selectedMember,
  selectedBook,
  borrowDate,
  dueDate,
  onBorrow,
  onCancel,
}) {
  return (
    <div className="lg:sticky lg:top-5">

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

        {/* Header */}
        <div className="mb-5 border-b border-slate-100 pb-5">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <FaExchangeAlt />
            </div>

            <div>
              <h2 className="font-semibold text-slate-800">
                Borrow Summary
              </h2>

              <p className="text-sm text-slate-400">
                Review before borrowing
              </p>
            </div>

          </div>

        </div>

        {/* Summary */}
        <div className="space-y-4">

          <SummaryRow
            label="Member"
            value={selectedMember?.name || "Not selected"}
          />

          <SummaryRow
            label="Book"
            value={selectedBook?.title || "Not selected"}
          />

          <SummaryRow
            label="Borrow Date"
            value={formatDate(borrowDate)}
          />

          <SummaryRow
            label="Due Date"
            value={formatDate(dueDate)}
          />

          <SummaryRow
            label="Available Stock"
            value={
              selectedBook
                ? `${selectedBook.stock} copies`
                : "-"
            }
          />

        </div>

        {/* Selected status */}
        <div className="mt-6 rounded-lg bg-slate-50 p-4">

          <div className="flex items-center gap-2">

            <FaCheckCircle className="text-sm text-blue-600" />

            <p className="text-xs text-slate-500">
              {selectedMember && selectedBook
                ? "Ready to create borrowing transaction"
                : "Select a member and book to continue"}
            </p>

          </div>

        </div>

        {/* Buttons */}
        <div className="mt-5 space-y-3">

          <button
            type="button"
            onClick={onBorrow}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <FaExchangeAlt />
            Borrow Book
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="w-full rounded-lg border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
          >
            Cancel
          </button>

        </div>

      </div>
    </div>
  );
}

/* =========================================================
   SUMMARY ROW
========================================================= */

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3 last:border-none last:pb-0">

      <span className="text-sm text-slate-400">
        {label}
      </span>

      <span className="max-w-[60%] text-right text-sm font-medium text-slate-700">
        {value}
      </span>

    </div>
  );
}

export default Borrowing;
