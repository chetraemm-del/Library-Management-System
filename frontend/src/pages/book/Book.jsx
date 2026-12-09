
import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Plus,
  Pencil,
  Trash2,
  BookOpen,
  LibraryBig,
  Layers3,
  UserRound,
  Hash,
  Copy,
  X,
  ImagePlus,
  Save,
  SlidersHorizontal,
  BookMarked,
} from "lucide-react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import Modal from "../../components/Modal";
import { apiUrl } from "../../configs/env";
import { useCollection } from "../../hooks/useCollection";
import { useFindById } from "../../hooks/useFindById";
import { useQuery } from "../../hooks/useQuery";
import { useStorage } from "../../hooks/useStorage";

const emptyForm = {
  title: "",
  author: "",
  category: "",
  isbn: "",
  description: "",
  imageUrl: "",
  stock: "",
};

const getBookImageUrl = (imageUrl) => {
  if (!imageUrl) return "/logo.png";

  if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")) {
    return imageUrl;
  }

  const filename = imageUrl.replace(/^\/?(upload\/|api\/upload\/)/, "");
  return `${apiUrl}/upload/${filename}`;
};

function Book() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [refetch, setRefetch] = useState(false);
  const [editingBookId, setEditingBookId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const {
    data: books,
    totalPage,
    isLoading,
  } = useQuery(
    "book",
    search,
    page,
    limit,
    refetch,
    category ? `category=${category}` : ""
  );

  const { data: categories } = useQuery("category", "", 1, 100);

  const { data: editingBook, isLoading: isFindingBook } = useFindById(
    "book",
    editingBookId
  );

  const { remove, update, isLoading: isMutating } = useCollection("book");
  const { uploadFile, isLoading: isUploading } = useStorage();

  useEffect(() => {
    if (editingBook) {
      setForm({
        title: editingBook.title || "",
        author: editingBook.author || "",
        category: editingBook.category?._id || editingBook.category || "",
        isbn: editingBook.isbn || "",
        description: editingBook.description || "",
        imageUrl: editingBook.imageUrl || "",
        stock: editingBook.stock ?? "",
      });

      setImage(null);
      setPreview(getBookImageUrl(editingBook.imageUrl));
    }
  }, [editingBook]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;

    const response = await remove(id);

    if (response?.success) {
      setRefetch((current) => !current);
      toast.success("Book deleted successfully!");
    }
  };

  const handleUpdate = async (event) => {
    event.preventDefault();

    let imageUrl = form.imageUrl;
    let imagePublicId = form.imagePublicId || null;

    if (image) {
      const uploadResponse = await uploadFile(image);

      if (!uploadResponse?.success || !uploadResponse?.imageUrl) {
        toast.error("Failed to upload book image!");
        return;
      }

      imageUrl = uploadResponse.imageUrl;
      imagePublicId = uploadResponse.publicId;
    }

    const response = await update(
      {
        ...form,
        imageUrl,
        imagePublicId,
        stock: Number(form.stock),
      },
      editingBookId
    );

    if (response?.success) {
      setEditingBookId(null);
      setRefetch((current) => !current);
      setImage(null);
      setPreview(null);
      toast.success("Book updated successfully!");
    }
  };

  const closeEditModal = () => {
    setEditingBookId(null);
    setImage(null);
    setPreview(null);
    setForm(emptyForm);
  };

  const pageNumbers = Array.from(
    { length: totalPage },
    (_, index) => index + 1
  );

  return (
    <div className="min-h-full bg-[#f8f7fc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-1.5 w-8 rounded-full bg-violet-500" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
                Library Management
              </span>
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-[#211d45] sm:text-3xl">
              Book Collection
            </h1>

            <p className="mt-2 text-sm text-[#89849f]">
              Manage, organize and keep track of your library books.
            </p>
          </div>

          <Link
            to="/book/create"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-[#8065d5] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:shadow-xl sm:w-auto"
          >
            <Plus size={18} />
            Add New Book
          </Link>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#5542a9] to-[#8067d5] p-5 text-white shadow-lg shadow-violet-200">
            <div className="absolute -right-6 -top-8 h-32 w-32 rounded-full border-[20px] border-white/10" />
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-violet-100">
                  Books Found
                </p>
                <h2 className="mt-2 text-3xl font-extrabold">{books.length}</h2>
                <p className="mt-1 text-xs text-violet-100">
                  Current page results
                </p>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                <LibraryBig size={27} />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
            <div>
              <p className="text-sm font-medium text-[#89849f]">
                Available Categories
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-[#211d45]">
                {categories.length}
              </h2>
              <p className="mt-1 text-xs text-[#aaa4b8]">
                Book classification
              </p>
            </div>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
              <Layers3 size={26} />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-violet-100 bg-white p-5 shadow-sm sm:col-span-2 lg:col-span-1">
            <div>
              <p className="text-sm font-medium text-[#89849f]">
                Current Page
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-[#211d45]">
                {page}
                <span className="ml-1 text-lg font-semibold text-[#aaa4b8]">
                  / {totalPage || 1}
                </span>
              </h2>
              <p className="mt-1 text-xs text-[#aaa4b8]">
                Collection navigation
              </p>
            </div>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-fuchsia-50 text-fuchsia-600">
              <BookMarked size={26} />
            </div>
          </div>
        </div>

        <div className="mb-5 rounded-2xl border border-violet-100 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <SlidersHorizontal size={17} className="text-violet-600" />
            <h2 className="text-sm font-bold text-[#393452]">
              Search & Filter
            </h2>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative w-full lg:max-w-2xl lg:flex-1">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#aaa4b8]"
              />
              <input
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search by book title, author or ISBN..."
                className="w-full rounded-xl border border-[#e9e5f2] bg-[#faf9fd] py-3 pl-10 pr-4 text-sm text-[#393452] outline-none transition placeholder:text-[#b5b0c3] focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
              />
            </div>

            <select
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
                setPage(1);
              }}
              className="w-full rounded-xl border border-[#e9e5f2] bg-[#faf9fd] px-4 py-3 text-sm text-[#514b6c] outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-100 lg:w-56"
            >
              <option value="">All Categories</option>
              {categories.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name}
                </option>
              ))}
            </select>

            <select
              value={limit}
              onChange={(event) => {
                setLimit(Number(event.target.value));
                setPage(1);
              }}
              className="w-full rounded-xl border border-[#e9e5f2] bg-[#faf9fd] px-4 py-3 text-sm text-[#514b6c] outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-100 lg:w-32"
            >
              <option value="5">5 per page</option>
              <option value="10">10 per page</option>
              <option value="25">25 per page</option>
              <option value="50">50 per page</option>
              <option value="100">100 per page</option>
            </select>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-sm">
          <div className="flex flex-col gap-1 border-b border-[#f0edf6] px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-bold text-[#211d45]">All Books</h2>
              <p className="mt-1 text-xs text-[#aaa4b8]">
                Browse and manage your book collection
              </p>
            </div>
            <span className="mt-2 w-fit rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700 sm:mt-0">
              {books.length} books displayed
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">
              <thead>
                <tr className="bg-[#faf9fd]">
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#918ba5]">
                    No.
                  </th>
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#918ba5]">
                    Book Details
                  </th>
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#918ba5]">
                    Category
                  </th>
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#918ba5]">
                    Author
                  </th>
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#918ba5]">
                    ISBN
                  </th>
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#918ba5]">
                    Stock
                  </th>
                  <th className="px-5 py-4 text-center text-xs font-bold uppercase tracking-wider text-[#918ba5]">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan="7" className="px-5 py-16 text-center">
                      <span className="loading loading-spinner loading-lg text-violet-600" />
                      <p className="mt-3 text-sm text-[#9892aa]">
                        Loading books...
                      </p>
                    </td>
                  </tr>
                ) : books.length ? (
                  books.map((book, index) => (
                    <tr
                      key={book._id}
                      className="border-t border-[#f2eff7] transition hover:bg-[#fcfbff]"
                    >
                      <td className="px-5 py-4 text-sm font-medium text-[#aaa4b8]">
                        {String((page - 1) * limit + index + 1).padStart(
                          2,
                          "0"
                        )}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex min-w-[220px] items-center gap-3">
                          <div className="h-[68px] w-[50px] shrink-0 overflow-hidden rounded-lg border border-violet-100 bg-violet-50 shadow-sm">
                            <img
                              src={getBookImageUrl(book.imageUrl)}
                              alt={book.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="line-clamp-2 text-sm font-bold text-[#393452]">
                              {book.title}
                            </p>
                            <p className="mt-1 text-xs text-[#aaa4b8]">
                              Book Collection
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex rounded-lg bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
                          {book.category?.name ||
                            book.categoryName ||
                            book.category ||
                            "Uncategorized"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-sm text-[#77718f]">
                          <UserRound size={15} className="text-violet-400" />
                          {book.author}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-sm text-[#77718f]">
                          <Hash size={14} className="text-violet-400" />
                          {book.isbn}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex min-w-10 justify-center rounded-lg px-3 py-1.5 text-xs font-bold ${
                            Number(book.stock) > 0
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-rose-50 text-rose-600"
                          }`}
                        >
                          {book.stock}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingBookId(book._id)}
                            className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition hover:bg-violet-600 hover:text-white"
                            title="Edit book"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            type="button"
                            disabled={isMutating}
                            onClick={() => handleDelete(book._id)}
                            className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-500 transition hover:bg-rose-500 hover:text-white disabled:opacity-50"
                            title="Delete book"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="px-5 py-16 text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-400">
                        <BookOpen size={27} />
                      </div>
                      <p className="mt-4 font-semibold text-[#514b6c]">
                        No books found
                      </p>
                      <p className="mt-1 text-sm text-[#aaa4b8]">
                        Try changing your search or category filter.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {totalPage > 0 && (
            <div className="flex flex-col gap-4 border-t border-[#f0edf6] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#9892aa]">
                Page <span className="font-bold text-violet-700">{page}</span>{" "}
                of <span className="font-bold text-[#514b6c]">{totalPage}</span>
              </p>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  disabled={page === 1}
                  onClick={() => setPage((current) => current - 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e9e5f2] text-[#77718f] transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={17} />
                </button>

                {pageNumbers.map((pageNumber) => (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setPage(pageNumber)}
                    className={`h-9 min-w-9 rounded-xl px-3 text-sm font-semibold transition ${
                      page === pageNumber
                        ? "bg-violet-600 text-white shadow-md shadow-violet-200"
                        : "border border-[#e9e5f2] text-[#77718f] hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700"
                    }`}
                  >
                    {pageNumber}
                  </button>
                ))}

                <button
                  type="button"
                  disabled={page === totalPage}
                  onClick={() => setPage((current) => current + 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e9e5f2] text-[#77718f] transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight size={17} />
                </button>
              </div>
            </div>
          )}
        </div>

        <Modal
          open={Boolean(editingBookId)}
          onClose={closeEditModal}
          title="Edit Book"
        >
          <form
            onSubmit={handleUpdate}
            className="max-h-[75vh] space-y-5 overflow-y-auto pr-1"
          >
            {isFindingBook ? (
              <div className="py-12 text-center">
                <span className="loading loading-spinner loading-lg text-violet-600" />
                <p className="mt-3 text-sm text-[#9892aa]">
                  Loading book details...
                </p>
              </div>
            ) : (
              <>
                <div className="rounded-xl bg-violet-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-violet-600">
                      <BookOpen size={20} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#393452]">
                        Book Information
                      </h3>
                      <p className="mt-0.5 text-xs text-[#89849f]">
                        Update the details of this book
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-[#514b6c]">
                      Book Title
                    </span>
                    <input
                      name="title"
                      value={form.title}
                      onChange={handleChange}
                      placeholder="Enter book title"
                      className="w-full rounded-xl border border-[#e9e5f2] bg-[#faf9fd] px-4 py-3 text-sm outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
                      required
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-[#514b6c]">
                      Author
                    </span>
                    <input
                      name="author"
                      value={form.author}
                      onChange={handleChange}
                      placeholder="Enter author name"
                      className="w-full rounded-xl border border-[#e9e5f2] bg-[#faf9fd] px-4 py-3 text-sm outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
                      required
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-[#514b6c]">
                      Category
                    </span>
                    <select
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#e9e5f2] bg-[#faf9fd] px-4 py-3 text-sm outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
                      required
                    >
                      <option value="">Select category</option>
                      {categories.map((item) => (
                        <option key={item._id} value={item._id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-[#514b6c]">
                      ISBN
                    </span>
                    <input
                      name="isbn"
                      value={form.isbn}
                      onChange={handleChange}
                      placeholder="Enter ISBN"
                      className="w-full rounded-xl border border-[#e9e5f2] bg-[#faf9fd] px-4 py-3 text-sm outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
                      required
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-[#514b6c]">
                      Stock
                    </span>
                    <input
                      name="stock"
                      type="number"
                      min="0"
                      value={form.stock}
                      onChange={handleChange}
                      placeholder="Enter quantity"
                      className="w-full rounded-xl border border-[#e9e5f2] bg-[#faf9fd] px-4 py-3 text-sm outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
                      required
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-semibold text-[#514b6c]">
                      Replace Image
                    </span>
                    <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-violet-200 bg-violet-50/60 px-4 py-3 text-sm font-medium text-violet-700 transition hover:border-violet-400 hover:bg-violet-50">
                      <ImagePlus size={18} />
                      <span className="truncate">
                        {image ? image.name : "Choose an image"}
                      </span>
                      <input
                        name="image"
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </label>
                  </label>
                </div>

                <div>
                  <span className="mb-2 block text-sm font-semibold text-[#514b6c]">
                    Image Preview
                  </span>
                  <div className="flex items-center gap-4 rounded-xl border border-[#eeeaf5] bg-[#faf9fd] p-3">
                    <div className="h-28 w-20 shrink-0 overflow-hidden rounded-lg border border-violet-100 bg-white">
                      <img
                        src={preview || "/logo.png"}
                        alt={`${form.title} preview`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#514b6c]">
                        {image ? "New image selected" : "Current book cover"}
                      </p>
                      <p className="mt-1 text-xs text-[#9892aa]">
                        Select a new image if you want to replace the current
                        cover.
                      </p>
                    </div>
                  </div>
                </div>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-[#514b6c]">
                    Description
                  </span>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Write a description about this book..."
                    rows={4}
                    className="w-full resize-none rounded-xl border border-[#e9e5f2] bg-[#faf9fd] px-4 py-3 text-sm leading-6 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
                    required
                  />
                </label>

                <div className="flex flex-col-reverse gap-3 border-t border-[#f0edf6] pt-5 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={closeEditModal}
                    className="rounded-xl border border-[#e9e5f2] px-5 py-3 text-sm font-semibold text-[#77718f] transition hover:bg-violet-50 hover:text-violet-700"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={isMutating || isUploading || !editingBook}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-[#8065d5] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-violet-200 transition hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isUploading ? (
                      "Uploading image..."
                    ) : isMutating ? (
                      "Saving..."
                    ) : (
                      <>
                        <Save size={17} />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              </>
            )}
          </form>
        </Modal>
      </div>
    </div>
  );
}

export default Book;
