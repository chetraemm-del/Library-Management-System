
import { useState } from "react";
import {
  ArrowLeft,
  FolderPlus,
  Save,
  Layers3,
  Sparkles,
  FileText,
} from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useCollection } from "../../hooks/useCollection";

function CreateCategory() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    note: "",
  });

  const { create, isLoading } = useCollection("category");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const response = await create(form);

    if (response?.success) {
      toast.success("Category created successfully!");
      navigate("/category");
    }
  };

  return (
    <div className="min-h-full bg-[#f8f7fc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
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
            Create Category
          </h1>

          <p className="mt-2 text-sm text-[#89849f] sm:text-base">
            Organize your library collection by creating a new category.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-3xl border border-violet-100 bg-white shadow-[0_12px_45px_rgba(53,35,100,0.06)] lg:grid-cols-[0.85fr_1.4fr]">
          <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#5140a5] via-[#7055c9] to-[#9b83e8] p-7 text-white sm:p-9 lg:flex">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[35px] border-white/10" />
            <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full border-[40px] border-white/10" />

            <div className="relative z-10">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-lg backdrop-blur-sm">
                <FolderPlus size={30} />
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-violet-100">
                <Sparkles size={13} />
                New Collection
              </span>

              <h2 className="mt-5 text-2xl font-bold leading-tight sm:text-3xl">
                Build Your
                <br />
                Library Collection
              </h2>

              <p className="mt-4 max-w-xs text-sm leading-6 text-violet-100">
                Create meaningful categories to keep your books organized and
                make library management easier.
              </p>
            </div>

            <div className="relative z-10 mt-12 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                  <Layers3 size={19} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Stay Organized</p>
                  <p className="mt-0.5 text-xs text-violet-100">
                    Manage books with clear categories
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
                  Category Information
                </h2>
                <p className="mt-1 text-xs text-[#9892aa]">
                  Fill in the details to create your category
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="category-name"
                    className="mb-2.5 block text-sm font-semibold text-[#393452]"
                  >
                    Category Name
                    <span className="ml-1 text-rose-500">*</span>
                  </label>

                  <input
                    id="category-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Computer Science"
                    required
                    className="w-full rounded-xl border border-[#e9e5f2] bg-[#faf9fd] px-4 py-3.5 text-sm text-[#393452] outline-none transition placeholder:text-[#b5b0c3] focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
                  />
                  <p className="mt-2 text-xs text-[#a19bb2]">
                    Choose a clear and recognizable category name.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="category-note"
                    className="mb-2.5 block text-sm font-semibold text-[#393452]"
                  >
                    Description / Note
                    <span className="ml-1 font-normal text-[#aaa4b8]">
                      (Optional)
                    </span>
                  </label>

                  <textarea
                    id="category-note"
                    name="note"
                    value={form.note}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Write a short description about this category..."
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
                  disabled={isLoading}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-[#8065d5] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-200 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {isLoading ? (
                    <span className="loading loading-spinner loading-sm" />
                  ) : (
                    <>
                      <Save size={17} />
                      Create Category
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

export default CreateCategory;
