import { useState } from "react";
import { FaArrowLeft, FaSave, FaBook } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useStorage } from "../../hooks/useStorage";
import { useCollection } from "../../hooks/useCollection";
import { useQuery } from "../../hooks/useQuery";
import toast from "react-hot-toast";

function CreateBook() {
  const navigate = useNavigate();

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [author, setAuthor] = useState("");
  const [isbn, setIsbn] = useState("");
  const [stock, setStock] = useState(0);
  const [description, setDescription] = useState("");

  const { data: categories = [], isLoading: isLoadingCategories } = useQuery(
    "category",
    "",
    1,
    100,
  );

  const { uploadFile } = useStorage();
  const { create, isLoading } = useCollection("book");

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
    setPreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let imageUrl = "";
      let imagePublicId = null;

      if (image) {
        const res = await uploadFile(image);

        if (!res?.success || !res?.imageUrl) {
          toast.error("Failed to upload book image!");
          return;
        }

        imageUrl = res.imageUrl;
        imagePublicId = res.publicId;
      }

      const newDoc = await create({
        title,
        category,
        author,
        isbn,
        stock: Number(stock),
        description,
        imageUrl,
        imagePublicId,
      });

      if (newDoc) {
        toast.success("Book created successfully!");

        setTitle("");
        setCategory("");
        setAuthor("");
        setIsbn("");
        setStock(0);
        setDescription("");
        setImage(null);
        setPreview(null);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to create book!");
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl p-3 sm:p-5">
      {/* Header */}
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
            Add Book
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Create a new library book
          </p>
        </div>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
      >
        {/* Form Header */}
        <div className="mb-7 flex items-center gap-3 border-b border-slate-100 pb-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
            <FaBook />
          </div>

          <div>
            <h2 className="font-semibold text-slate-800">Book Information</h2>

            <p className="text-sm text-slate-400">
              Enter the book details below
            </p>
          </div>
        </div>

        {/* Fields */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Title */}
          <Field
            label="Title"
            name="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter book title"
            required
          />

          {/* Author */}
          <Field
            label="Author"
            name="author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Enter author name"
            required
          />

          {/* ISBN */}
          <Field
            label="ISBN"
            name="isbn"
            value={isbn}
            onChange={(e) => setIsbn(e.target.value)}
            placeholder="Enter ISBN"
            required
          />

          {/* Stock */}
          <Field
            label="Stock"
            name="stock"
            type="number"
            min="0"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
          />

          {/* Category */}
          <div>
            <label
              htmlFor="category"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Category
            </label>

            <select
              id="category"
              name="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:bg-white"
            >
              <option value="">
                {isLoadingCategories
                  ? "Loading categories..."
                  : "Select category"}
              </option>

              {categories.map((category) => (
                <option key={category._id} value={category._id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Image */}
          <div>
            <label
              htmlFor="image"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Book Image
            </label>

            <input
              id="image"
              name="image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-slate-800 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-white hover:file:bg-slate-700"
            />

            {/* Preview */}
            {preview && (
              <div className="relative mt-3 w-fit">
                <img
                  src={preview}
                  alt="Book preview"
                  className="h-32 w-24 rounded-lg border border-slate-200 object-cover"
                />

                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs text-white transition hover:bg-red-600"
                >
                  ×
                </button>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Description
            </label>

            <textarea
              id="description"
              name="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="4"
              placeholder="Enter book description"
              required
              className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-7 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
          {/* Cancel */}
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
          >
            Cancel
          </button>

          {/* Create */}
          <button
            type="submit"
            disabled={isLoading || isLoadingCategories}
            className="flex items-center justify-center gap-2 rounded-lg bg-slate-800 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? (
              <span className="loading loading-spinner loading-md"></span>
            ) : (
              <>
                <FaSave />
                Create Book
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, name, type = "text", value, onChange, ...props }) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-slate-700"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white"
        {...props}
      />
    </div>
  );
}

export default CreateBook;
