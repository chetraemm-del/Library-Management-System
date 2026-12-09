
import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  CircleUserRound,
  Clock3,
  LibraryBig,
  Phone,
  Search,
  Sparkles,
  Users,
  X,
  ArrowRightLeft,
} from "lucide-react";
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

  const limit = 3;

  const { data: members = [], isLoading: findingMember } = useQuery(
    "member",
    searchMember,
    "",
    limit
  );

  const { data: books = [], isLoading: findingBook } = useQuery(
    "book",
    searchBook,
    "",
    limit
  );

  const filteredMembers = useMemo(
    () => members.filter((member) => member?.name && member?.memberCode),
    [members]
  );

  const filteredBooks = useMemo(
    () => books.filter((book) => book?.title && book?.isbn),
    [books]
  );

  const handleSelectMember = (member) => {
    setSelectedMember(member);
    setSearchMember("");
  };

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
    <div className="min-h-screen bg-[#f8f7fc] px-3 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-100 bg-white text-[#51427d] shadow-sm transition hover:border-violet-300 hover:bg-violet-50"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-[#211d45]">
                Borrow Book
              </h1>
              <span className="rounded-full bg-violet-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-violet-700">
                New Transaction
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              Create and manage a new book borrowing transaction
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          <div className="space-y-5 lg:col-span-2">
            <MemberSearch
              searchMember={searchMember}
              setSearchMember={setSearchMember}
              filteredMembers={filteredMembers}
              findingMember={findingMember}
              selectedMember={selectedMember}
              onSelect={handleSelectMember}
              onRemove={() => setSelectedMember(null)}
            />

            <BookSearch
              searchBook={searchBook}
              setSearchBook={setSearchBook}
              filteredBooks={filteredBooks}
              findingBook={findingBook}
              selectedBook={selectedBook}
              onSelect={handleSelectBook}
              onRemove={() => setSelectedBook(null)}
            />

            <BorrowInformation
              borrowDate={borrowDate}
              dueDate={dueDate}
              setDueDate={setDueDate}
            />
          </div>

          <BorrowSummary
            selectedMember={selectedMember}
            selectedBook={selectedBook}
            borrowDate={borrowDate}
            dueDate={dueDate}
            onBorrow={handleBorrow}
            onCancel={() => navigate(-1)}
            isSubmitting={isSubmitting}
          />
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ icon: Icon, title, description }) {
  return (
    <div className="mb-5 flex items-center gap-3 border-b border-violet-50 pb-5">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
        <Icon size={20} />
      </div>

      <div>
        <h2 className="font-semibold text-[#211d45]">{title}</h2>
        <p className="mt-0.5 text-sm text-slate-400">{description}</p>
      </div>
    </div>
  );
}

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
    <div className="rounded-2xl border border-violet-100/80 bg-white p-5 shadow-[0_3px_15px_rgba(76,54,130,0.04)] sm:p-6">
      <SectionHeader
        icon={Users}
        title="Select Member"
        description="Choose the member who will borrow the book"
      />

      {!selectedMember ? (
        <>
          <div className="relative">
            <Search
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchMember}
              onChange={(e) => setSearchMember(e.target.value)}
              placeholder="Search by member name or code..."
              className="w-full rounded-xl border border-violet-100 bg-[#faf9fd] py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100/60"
            />
          </div>

          <div className="mt-3 space-y-2">
            {findingMember ? (
              <div className="flex items-center justify-center gap-2 py-8 text-sm text-slate-400">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-violet-200 border-t-violet-600" />
                Loading members...
              </div>
            ) : filteredMembers.length > 0 ? (
              filteredMembers.map((member) => (
                <button
                  key={member._id || member.id}
                  type="button"
                  onClick={() => onSelect(member)}
                  className="group flex w-full items-center justify-between rounded-xl border border-transparent bg-[#faf9fd] p-3.5 text-left transition hover:border-violet-200 hover:bg-violet-50/60"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-purple-100 text-sm font-bold text-violet-700">
                      {member.name.charAt(0).toUpperCase()}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#30294f]">
                        {member.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {member.memberCode}
                      </p>
                    </div>
                  </div>

                  <div className="ml-3 flex shrink-0 items-center gap-3">
                    <span className="hidden rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 sm:block">
                      {member.status}
                    </span>
                    <ChevronRight
                      size={17}
                      className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-violet-600"
                    />
                  </div>
                </button>
              ))
            ) : (
              <div className="rounded-xl border border-dashed border-violet-100 py-8 text-center">
                <Users size={25} className="mx-auto mb-2 text-violet-200" />
                <p className="text-sm text-slate-400">No members found</p>
              </div>
            )}
          </div>
        </>
      ) : (
        <SelectedMember member={selectedMember} onRemove={onRemove} />
      )}
    </div>
  );
}

function SelectedMember({ member, onRemove }) {
  return (
    <div className="rounded-xl border border-violet-200 bg-gradient-to-br from-violet-50/80 to-purple-50/50 p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-200 text-violet-700">
            <CircleUserRound size={23} />
          </div>

          <div className="min-w-0">
            <h3 className="truncate font-semibold text-[#211d45]">
              {member.name}
            </h3>
            <p className="mt-1 text-sm text-violet-600">
              {member.memberCode}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onRemove}
          className="flex shrink-0 items-center gap-1.5 rounded-lg border border-violet-200 bg-white px-3 py-2 text-xs font-semibold text-violet-600 transition hover:bg-violet-100"
        >
          <X size={14} />
          Change
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 border-t border-violet-100 pt-4 min-[480px]:grid-cols-2 sm:grid-cols-3">
        <div>
          <p className="text-xs text-slate-400">Status</p>
          <p className="mt-1.5 text-sm font-semibold text-emerald-600">
            {member.status}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-400">Phone Number</p>
          <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700">
            <Phone size={13} className="text-violet-500" />
            {member.phone}
          </p>
        </div>
      </div>
    </div>
  );
}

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
    <div className="rounded-2xl border border-violet-100/80 bg-white p-5 shadow-[0_3px_15px_rgba(76,54,130,0.04)] sm:p-6">
      <SectionHeader
        icon={BookOpen}
        title="Select Book"
        description="Choose the book the member wants to borrow"
      />

      {!selectedBook ? (
        <>
          <div className="relative">
            <Search
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchBook}
              onChange={(e) => setSearchBook(e.target.value)}
              placeholder="Search by title, author or ISBN..."
              className="w-full rounded-xl border border-violet-100 bg-[#faf9fd] py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100/60"
            />
          </div>

          <div className="mt-3 space-y-2">
            {findingBook ? (
              <div className="flex items-center justify-center gap-2 py-8 text-sm text-slate-400">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-violet-200 border-t-violet-600" />
                Loading books...
              </div>
            ) : filteredBooks.length > 0 ? (
              filteredBooks.map((book) => (
                <button
                  key={book._id || book.id}
                  type="button"
                  onClick={() => onSelect(book)}
                  disabled={book.stock <= 0}
                  className="group flex w-full items-center justify-between gap-3 rounded-xl border border-transparent bg-[#faf9fd] p-3.5 text-left transition hover:border-violet-200 hover:bg-violet-50/60 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                      <BookOpen size={21} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#30294f]">
                        {book.title}
                      </p>
                      <p className="mt-1 truncate text-xs text-slate-500">
                        {book.author}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-400">
                        ISBN: {book.isbn}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-[11px] text-slate-400">Available</p>
                    <p
                      className={`mt-1 text-sm font-bold ${
                        book.stock > 0 ? "text-violet-600" : "text-red-500"
                      }`}
                    >
                      {book.stock} copies
                    </p>
                  </div>
                </button>
              ))
            ) : (
              <div className="rounded-xl border border-dashed border-violet-100 py-8 text-center">
                <LibraryBig
                  size={25}
                  className="mx-auto mb-2 text-violet-200"
                />
                <p className="text-sm text-slate-400">No books found</p>
              </div>
            )}
          </div>
        </>
      ) : (
        <SelectedBook book={selectedBook} onRemove={onRemove} />
      )}
    </div>
  );
}

function SelectedBook({ book, onRemove }) {
  return (
    <div className="rounded-xl border border-violet-200 bg-gradient-to-br from-violet-50/80 to-purple-50/50 p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 gap-4">
          <div className="flex h-24 w-16 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-200 to-purple-100 text-violet-700 shadow-sm">
            <BookOpen size={27} />
          </div>

          <div className="min-w-0">
            <h3 className="font-semibold text-[#211d45]">{book.title}</h3>
            <p className="mt-1 text-sm text-slate-500">{book.author}</p>
            <p className="mt-2 text-xs text-slate-400">ISBN: {book.isbn}</p>
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-2.5 py-1 text-xs font-semibold text-violet-700">
              <CheckCircle2 size={13} />
              {book.stock} copies available
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onRemove}
          className="flex shrink-0 items-center gap-1.5 rounded-lg border border-violet-200 bg-white px-3 py-2 text-xs font-semibold text-violet-600 transition hover:bg-violet-100"
        >
          <X size={14} />
          Change
        </button>
      </div>
    </div>
  );
}

function BorrowInformation({ borrowDate, dueDate, setDueDate }) {
  return (
    <div className="rounded-2xl border border-violet-100/80 bg-white p-5 shadow-[0_3px_15px_rgba(76,54,130,0.04)] sm:p-6">
      <SectionHeader
        icon={CalendarDays}
        title="Borrow Information"
        description="Set the borrowing and return dates"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="borrowDate"
            className="mb-2 block text-sm font-semibold text-[#30294f]"
          >
            Borrow Date
          </label>
          <div className="relative">
            <CalendarDays
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-violet-400"
            />
            <input
              id="borrowDate"
              type="date"
              value={borrowDate}
              readOnly
              className="w-full rounded-xl border border-violet-100 bg-violet-50/50 py-3 pl-10 pr-3 text-sm text-slate-600 outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="dueDate"
            className="mb-2 block text-sm font-semibold text-[#30294f]"
          >
            Due Date
          </label>
          <div className="relative">
            <Clock3
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-violet-400"
            />
            <input
              id="dueDate"
              type="date"
              value={dueDate}
              min={borrowDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full rounded-xl border border-violet-100 bg-[#faf9fd] py-3 pl-10 pr-3 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100/60"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function BorrowSummary({
  selectedMember,
  selectedBook,
  borrowDate,
  dueDate,
  onBorrow,
  onCancel,
  isSubmitting,
}) {
  const isReady = Boolean(selectedMember && selectedBook);

  return (
    <div className="lg:sticky lg:top-5">
      <div className="overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-[0_5px_25px_rgba(76,54,130,0.07)]">
        <div className="bg-gradient-to-br from-violet-700 via-violet-600 to-[#8065d5] p-5 text-white sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
              <ArrowRightLeft size={21} />
            </div>
            <div>
              <h2 className="font-semibold">Borrow Summary</h2>
              <p className="mt-0.5 text-xs text-violet-100">
                Review your transaction
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs text-violet-100">
            <Sparkles size={14} />
            <span>Transaction overview</span>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="space-y-4">
            <SummaryRow
              label="Member"
              value={selectedMember?.name || "Not selected"}
              active={Boolean(selectedMember)}
            />

            <SummaryRow
              label="Book"
              value={selectedBook?.title || "Not selected"}
              active={Boolean(selectedBook)}
            />

            <SummaryRow
              label="Borrow Date"
              value={formatDate(borrowDate)}
              active
            />

            <SummaryRow
              label="Due Date"
              value={formatDate(dueDate)}
              active={Boolean(dueDate)}
            />

            <SummaryRow
              label="Available Stock"
              value={selectedBook ? `${selectedBook.stock} copies` : "-"}
              active={Boolean(selectedBook)}
            />
          </div>

          <div className="mt-6 rounded-xl border border-violet-100 bg-violet-50/70 p-4">
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                size={17}
                className={`mt-0.5 shrink-0 ${
                  isReady ? "text-violet-600" : "text-slate-400"
                }`}
              />
              <div>
                <p className="text-xs font-semibold text-[#30294f]">
                  {isReady ? "Almost ready!" : "Waiting for selection"}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {isReady
                    ? "Member and book selected. Choose a due date to complete the transaction."
                    : "Select a member and a book to continue with this transaction."}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <button
              type="button"
              onClick={onBorrow}
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-[#8065d5] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-200 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              <ArrowRightLeft size={17} />
              {isSubmitting ? "Processing..." : "Borrow Book"}
            </button>

            <button
              type="button"
              onClick={onCancel}
              className="w-full rounded-xl border border-violet-100 bg-white px-5 py-3 text-sm font-semibold text-slate-500 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ label, value, active }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3 last:border-none last:pb-0">
      <span className="shrink-0 text-sm text-slate-400">{label}</span>
      <span
        className={`max-w-[62%] break-words text-right text-sm font-semibold ${
          active ? "text-[#30294f]" : "text-slate-300"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

export default Borrowing;
