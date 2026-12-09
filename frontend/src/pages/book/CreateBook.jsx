
import { useState } from "react";
import {
  ArrowLeft,
  Save,
  BookOpen,
  Sparkles,
  ImagePlus,
  X,
  FileText,
  Layers3,
  UserRound,
  Hash,
  Boxes,
} from "lucide-react";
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
    100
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
    <div className="min-h-full bg-[#f8f7fc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-7 inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-[#77718f] transition hover:bg-white hover:text-violet-700"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-1.5 w-8 rounded-full bg-violet-500" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600">
              Library Management
            </span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-[#211d45] sm:text-3xl">
            Add New Book
          </h1>

          <p className="mt-2 text-sm text-[#89849f] sm:text-base">
            Add a new book to your library collection.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-3xl border border-violet-100 bg-white shadow-[0_12px_45px_rgba(53,35,100,0.06)] lg:grid-cols-[0.8fr_1.5fr]">
          <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#5140a5] via-[#7055c9] to-[#9b83e8] p-7 text-white sm:p-9 lg:flex">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[35px] border-white/10" />
            <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full border-[40px] border-white/10" />

            <div className="relative z-10">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-lg backdrop-blur-sm">
                <BookOpen size={30} />
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-violet-100">
                <Sparkles size={13} />
                New Addition
              </span>

              <h2 className="mt-5 text-2xl font-bold leading-tight sm:text-3xl">
                Grow Your
                <br />
                Book Collection
              </h2>

              <p className="mt-4 max-w-xs text-sm leading-6 text-violet-100">
                Add books with complete information and keep your library
                collection organized.
              </p>
            </div>

            <div className="relative z-10 mt-12 space-y-3">
              <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                  <Layers3 size={19} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Book Categories</p>
                  <p className="mt-0.5 text-xs text-violet-100">
                    Keep books properly classified
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                  <Boxes size={19} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Stock Management</p>
                  <p className="mt-0.5 text-xs text-violet-100">
                    Track your book quantities
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-9 lg:p-10">
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                <FileText size={23} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#211d45]">
                  Book Information
                </h2>
                <p className="mt-1 text-xs text-[#9892aa]">
                  Enter the details of your new book
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field
                  label="Book Title"
                  name="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter book title"
                  icon={<BookOpen size={16} />}
                  required
                />

                <Field
                  label="Author"
                  name="author"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Enter author name"
                  icon={<UserRound size={16} />}
                  required
                />

                <Field
                  label="ISBN"
                  name="isbn"
                  value={isbn}
                  onChange={(e) => setIsbn(e.target.value)}
                  placeholder="Enter ISBN"
                  icon={<Hash size={16} />}
                  required
                />

                <Field
                  label="Stock Quantity"
                  name="stock"
                  type="number"
                  min="0"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  placeholder="Enter quantity"
                  icon={<Boxes size={16} />}
                  required
                />

                <div>
                  <label
                    htmlFor="category"
                    className="mb-2.5 block text-sm font-semibold text-[#393452]"
                  >
                    Category
                    <span className="ml-1 text-rose-500">*</span>
                  </label>

                  <div className="relative">
                    <Layers3
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-violet-400"
                    />
                    <select
                      id="category"
                      name="category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      required
                      disabled={isLoadingCategories}
                      className="w-full appearance-none rounded-xl border border-[#e9e5f2] bg-[#faf9fd] py-3.5 pl-10 pr-4 text-sm text-[#393452] outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100 disabled:opacity-60"
                    >
                      <option value="">
                        {isLoadingCategories
                          ? "Loading categories..."
                          : "Select category"}
                      </option>

                      {categories.map((item) => (
                        <option key={item._id} value={item._id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="image"
                    className="mb-2.5 block text-sm font-semibold text-[#393452]"
                  >
                    Book Cover
                  </label>

                  <label
                    htmlFor="image"
                    className="flex min-h-[50px] cursor-pointer items-center gap-3 rounded-xl border border-dashed border-violet-200 bg-[#faf9fd] px-4 py-3 text-sm text-violet-700 transition hover:border-violet-400 hover:bg-violet-50"
                  >
                    <ImagePlus size={19} />
                    <span className="truncate font-medium">
                      {image ? image.name : "Choose book image"}
                    </span>
                    <input
                      id="image"
                      name="image"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                </div>

                {preview && (
                  <div className="sm:col-span-2">
                    <span className="mb-2.5 block text-sm font-semibold text-[#393452]">
                      Image Preview
                    </span>

                    <div className="flex items-center gap-4 rounded-xl border border-[#eeeaf5] bg-[#faf9fd] p-3">
                      <div className="h-28 w-20 shrink-0 overflow-hidden rounded-lg border border-violet-100 bg-white">
                        <img
                          src={preview}
                          alt="Book preview"
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#514b6c]">
                          {image?.name}
                        </p>
                        <p className="mt-1 text-xs text-[#9892aa]">
                          Selected book cover image
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-500 transition hover:bg-rose-500 hover:text-white"
                        title="Remove image"
                      >
                        <X size={17} />
                      </button>
                    </div>
                  </div>
                )}

                <div className="sm:col-span-2">
                  <label
                    htmlFor="description"
                    className="mb-2.5 block text-sm font-semibold text-[#393452]"
                  >
                    Description
                    <span className="ml-1 text-rose-500">*</span>
                  </label>

                  <textarea
                    id="description"
                    name="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={5}
                    placeholder="Write a short description about this book..."
                    required
                    className="w-full resize-none rounded-xl border border-[#e9e5f2] bg-[#faf9fd] px-4 py-3.5 text-sm leading-6 text-[#393452] outline-none transition placeholder:text-[#b5b0c3] focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
                  />
                </div>
              </div>

              <div className="mt-9 flex flex-col-reverse gap-3 border-t border-[#f0edf6] pt-6 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="rounded-xl border border-[#e8e4f0] px-6 py-3 text-sm font-semibold text-[#77718f] transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isLoading || isLoadingCategories}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-[#8065d5] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-200 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {isLoading ? (
                    <span className="loading loading-spinner loading-sm" />
                  ) : (
                    <>
                      <Save size={17} />
                      Create Book
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  value,
  onChange,
  icon,
  ...props
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2.5 block text-sm font-semibold text-[#393452]"
      >
        {label}
        {props.required && <span className="ml-1 text-rose-500">*</span>}
      </label>

      <div className="relative">
        {icon && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-violet-400">
            {icon}
          </span>
        )}

        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          className={`w-full rounded-xl border border-[#e9e5f2] bg-[#faf9fd] py-3.5 pr-4 text-sm text-[#393452] outline-none transition placeholder:text-[#b5b0c3] focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100 ${
            icon ? "pl-10" : "pl-4"
          }`}
          {...props}
        />
      </div>
    </div>
  );
}

export default CreateBook;
