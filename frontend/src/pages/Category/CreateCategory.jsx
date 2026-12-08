
import { useState } from "react";
import { FaArrowLeft, FaSave, FaFolderPlus } from "react-icons/fa";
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
    <div className="mx-auto w-full max-w-2xl p-3 sm:p-5">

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
            Add Category
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Create a new library category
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
            <FaFolderPlus />
          </div>

          <div>
            <h2 className="font-semibold text-slate-800">
              Category Information
            </h2>

            <p className="text-sm text-slate-400">
              Enter the category details below
            </p>
          </div>
        </div>

        {/* Inputs */}
        <div className="space-y-5">

          {/* Name */}
          <div>
            <label
              htmlFor="category-name"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Name
            </label>

            <input
              id="category-name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter category name"
              required
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white"
            />
          </div>

          {/* Note */}
          <div>
            <label
              htmlFor="category-note"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Note
            </label>

            <textarea
              id="category-note"
              name="note"
              value={form.note}
              onChange={handleChange}
              rows="4"
              placeholder="Enter category note"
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
            disabled={isLoading}
            className="flex items-center justify-center gap-2 rounded-lg bg-slate-800 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? (
              <span className="loading loading-spinner loading-md"></span>
            ) : (
              <>
                <FaSave />
                Create Category
              </>
            )}
          </button>

        </div>
      </form>
    </div>
  );
}

export default CreateCategory;
