import { useEffect, useState } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaEdit,
  FaPlus,
  FaSearch,
  FaTrash,
} from "react-icons/fa";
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
  if (!imageUrl) {
    return "/logo.png";
  }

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
    category ? `category=${category}` : "",
  );
  const { data: categories } = useQuery("category", "", 1, 100);
  const { data: editingBook, isLoading: isFindingBook } = useFindById(
    "book",
    editingBookId,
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
      editingBookId,
    );
    if (response?.success) {
      setEditingBookId(null);
      setRefetch((current) => !current);
      setImage(null);
      setPreview(null);
      toast.success("Book updated successfully!");
    }
  };

  const pageNumbers = Array.from(
    { length: totalPage },
    (_, index) => index + 1,
  );

  return (
    <div className="mx-auto w-full max-w-7xl p-3 sm:p-5">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">
            Books
          </h1>
          <p className="mt-1 text-sm text-slate-500">Manage library books</p>
        </div>
        <Link
          to="/book/create"
          className="flex items-center justify-center gap-2 rounded-lg bg-slate-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
        >
          <FaPlus /> Add Book
        </Link>
      </div>
      <div className="mb-5 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <select
            value={limit}
            onChange={(event) => {
              setLimit(Number(event.target.value));
              setPage(1);
            }}
            className="select select-sm select-bordered w-fit"
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
          <div className="relative w-full sm:w-72">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400" />
            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search book..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-4 text-sm outline-none focus:border-slate-400 focus:bg-white"
            />
          </div>
          <select
            value={category}
            onChange={(event) => {
              setCategory(event.target.value);
              setPage(1);
            }}
            className="select select-sm select-bordered w-full sm:w-52"
          >
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item._id} value={item._id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
        <div className="text-sm text-slate-500">
          Books:{" "}
          <span className="font-semibold text-slate-800">{books.length}</span>
        </div>
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-240 text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-5 py-4 text-xs font-semibold uppercase text-slate-500">
                  No
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase text-slate-500">
                  Title
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase text-slate-500">
                  Category
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase text-slate-500">
                  Author
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase text-slate-500">
                  ISBN
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase text-slate-500">
                  Copy
                </th>
                <th className="px-5 py-4 text-center text-xs font-semibold uppercase text-slate-500">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-12 text-center text-sm text-slate-400"
                  >
                    Loading books...
                  </td>
                </tr>
              ) : books.length ? (
                books.map((book, index) => (
                  <tr
                    key={book._id}
                    className="border-b border-slate-100 last:border-none hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 text-sm text-slate-500">
                      {(page - 1) * limit + index + 1}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={getBookImageUrl(book.imageUrl)}
                          alt={book.title}
                          width={50}
                          className="h-17 w-15 rounded object-cover"
                        />

                        <span className="text-sm font-medium text-slate-700">
                          {book.title}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {book.category?.name ||
                        book.categoryName ||
                        book.category ||
                        "Uncategorized"}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {book.author}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {book.isbn}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {book.stock}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingBookId(book._id)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                          title="Edit book"
                        >
                          <FaEdit />
                        </button>
                        <button
                          type="button"
                          disabled={isMutating}
                          onClick={() => handleDelete(book._id)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-red-400 hover:bg-red-50"
                          title="Delete book"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-12 text-center text-sm text-slate-400"
                  >
                    No books found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {totalPage > 0 && (
          <div className="flex items-center justify-between border-t border-slate-200 px-4 py-4">
            <p className="text-xs text-slate-500">
              Page {page} of {totalPage}
            </p>
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={page === 1}
                onClick={() => setPage((current) => current - 1)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border disabled:opacity-40"
              >
                <FaChevronLeft className="text-xs" />
              </button>
              {pageNumbers.map((pageNumber) => (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => setPage(pageNumber)}
                  className={`h-8 min-w-8 rounded-lg px-2 text-sm ${page === pageNumber ? "bg-slate-800 text-white" : "border text-slate-600"}`}
                >
                  {pageNumber}
                </button>
              ))}
              <button
                type="button"
                disabled={page === totalPage}
                onClick={() => setPage((current) => current + 1)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border disabled:opacity-40"
              >
                <FaChevronRight className="text-xs" />
              </button>
            </div>
          </div>
        )}
      </div>
      <Modal
        open={Boolean(editingBookId)}
        onClose={() => setEditingBookId(null)}
        title="Edit Book"
      >
        <form
          onSubmit={handleUpdate}
          className="max-h-[75vh] space-y-4 overflow-y-auto pr-1"
        >
          {isFindingBook ? (
            <p className="py-4 text-center text-sm text-slate-500">
              Loading book...
            </p>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="form-control">
                  <span className="mb-1 text-sm font-medium text-slate-700">
                    Title
                  </span>
                  <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Title"
                    className="input input-bordered w-full"
                    required
                  />
                </label>
                <label className="form-control">
                  <span className="mb-1 text-sm font-medium text-slate-700">
                    Author
                  </span>
                  <input
                    name="author"
                    value={form.author}
                    onChange={handleChange}
                    placeholder="Author"
                    className="input input-bordered w-full"
                    required
                  />
                </label>
                <label className="form-control">
                  <span className="mb-1 text-sm font-medium text-slate-700">
                    Category
                  </span>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="select select-bordered w-full"
                    required
                  >
                    <option value="">Select category</option>
                    {categories.map((category) => (
                      <option key={category._id} value={category._id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="form-control">
                  <span className="mb-1 text-sm font-medium text-slate-700">
                    ISBN
                  </span>
                  <input
                    name="isbn"
                    value={form.isbn}
                    onChange={handleChange}
                    placeholder="ISBN"
                    className="input input-bordered w-full"
                    required
                  />
                </label>
                <label className="form-control">
                  <span className="mb-1 text-sm font-medium text-slate-700">
                    Stock
                  </span>
                  <input
                    name="stock"
                    type="number"
                    min="0"
                    value={form.stock}
                    onChange={handleChange}
                    placeholder="Stock"
                    className="input input-bordered w-full"
                    required
                  />
                </label>
                <label className="form-control">
                  <span className="mb-1 text-sm font-medium text-slate-700">
                    Replace image
                  </span>
                  <input
                    name="image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="file-input file-input-bordered w-full"
                  />
                </label>
              </div>
              <div>
                <span className="mb-1 block text-sm font-medium text-slate-700">
                  Preview
                </span>
                <img
                  src={preview || "/logo.png"}
                  alt={`${form.title} preview`}
                  className="h-28 w-20 rounded-lg border border-slate-200 object-cover"
                />
              </div>
              <label className="form-control">
                <span className="mb-1 text-sm font-medium text-slate-700">
                  Description
                </span>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Description"
                  rows="4"
                  className="textarea textarea-bordered w-full"
                  required
                />
              </label>
              <button
                type="submit"
                disabled={isMutating || isUploading || !editingBook}
                className="btn w-full bg-slate-800 text-white mt-3"
              >
                {isUploading
                  ? "Uploading image..."
                  : isMutating
                    ? "Saving..."
                    : "Save changes"}
              </button>
            </>
          )}
        </form>
      </Modal>
    </div>
  );
}

export default Book;
