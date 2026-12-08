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
import { useCollection } from "../../hooks/useCollection";
import { useFindById } from "../../hooks/useFindById";
import { useQuery } from "../../hooks/useQuery";

function Category() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [refetch, setRefetch] = useState(false);
  const [editingCategoryId, setEditingCategoryId] = useState(null);
  const [form, setForm] = useState({ name: "", note: "" });

  const { data: categories, totalPage, isLoading } = useQuery(
    "category",
    search,
    page,
    limit,
    refetch,
  );
  const { data: editingCategory, isLoading: isFindingCategory } = useFindById(
    "category",
    editingCategoryId,
  );
  const { remove, update, isLoading: isMutating } = useCollection("category");

  useEffect(() => {
    if (editingCategory) {
      setForm({
        name: editingCategory.name || "",
        note: editingCategory.note || "",
      });
    }
  }, [editingCategory]);

  const handleSearch = (event) => {
    setSearch(event.target.value);
    setPage(1);
  };

  const handleLimitChange = (event) => {
    setLimit(Number(event.target.value));
    setPage(1);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;

    const response = await remove(id);
    if (response?.success) {
      setRefetch((current) => !current);
      toast.success("Category deleted successfully!");
    }
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleUpdate = async (event) => {
    event.preventDefault();
    const response = await update(form, editingCategoryId);
    if (response?.success) {
      setEditingCategoryId(null);
      setRefetch((current) => !current);
      toast.success("Category updated successfully!");
    }
  };

  const pageNumbers = Array.from({ length: totalPage }, (_, index) => index + 1);

  return (
    <div className="mx-auto w-full max-w-7xl p-3 sm:p-5">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">Categories</h1>
          <p className="mt-1 text-sm text-slate-500">Manage library categories</p>
        </div>
        <Link to="/category/create" className="flex items-center justify-center gap-2 rounded-lg bg-slate-800 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700">
          <FaPlus />
          Add Category
        </Link>
      </div>

      <div className="mb-5 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <select value={limit} onChange={handleLimitChange} className="select select-sm select-bordered w-fit">
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
          <div className="relative w-full sm:w-72">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400" />
            <input value={search} onChange={handleSearch} placeholder="Search category..." className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-4 text-sm text-slate-700 outline-none focus:border-slate-400 focus:bg-white" />
          </div>
        </div>
        <div className="text-sm text-slate-500">Categories: <span className="font-semibold text-slate-800">{categories.length}</span></div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-160 text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">No</th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">Name</th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">Note</th>
                <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wide text-slate-500">Action</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr><td colSpan="4" className="px-5 py-12 text-center text-sm text-slate-400">Loading categories...</td></tr>
              ) : categories.length ? (
                categories.map((category, index) => (
                  <tr key={category._id} className="border-b border-slate-100 last:border-none hover:bg-slate-50">
                    <td className="px-5 py-4 text-sm text-slate-500">{(page - 1) * limit + index + 1}</td>
                    <td className="px-5 py-4 text-sm font-medium text-slate-700">{category.name}</td>
                    <td className="max-w-120 truncate px-5 py-4 text-sm text-slate-500">{category.note || "-"}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button type="button" onClick={() => setEditingCategoryId(category._id)} className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800" title="Edit category"><FaEdit /></button>
                        <button type="button" disabled={isMutating} onClick={() => handleDelete(category._id)} className="flex h-8 w-8 items-center justify-center rounded-lg text-red-400 hover:bg-red-50 hover:text-red-600" title="Delete category"><FaTrash /></button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="4" className="px-5 py-12 text-center text-sm text-slate-400">No categories found.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPage > 0 && (
          <div className="flex flex-col gap-3 border-t border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500">Page {page} of {totalPage}</p>
            <div className="flex items-center gap-1">
              <button type="button" disabled={page === 1} onClick={() => setPage((current) => current - 1)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 disabled:opacity-40"><FaChevronLeft className="text-xs" /></button>
              {pageNumbers.map((pageNumber) => <button key={pageNumber} type="button" onClick={() => setPage(pageNumber)} className={`h-8 min-w-8 rounded-lg px-2 text-sm ${page === pageNumber ? "bg-slate-800 text-white" : "border border-slate-200 text-slate-600"}`}>{pageNumber}</button>)}
              <button type="button" disabled={page === totalPage} onClick={() => setPage((current) => current + 1)} className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 disabled:opacity-40"><FaChevronRight className="text-xs" /></button>
            </div>
          </div>
        )}
      </div>

      <Modal open={Boolean(editingCategoryId)} onClose={() => setEditingCategoryId(null)} title="Edit Category">
        <form onSubmit={handleUpdate} className="space-y-3">
          {isFindingCategory ? <p className="py-4 text-center text-sm text-slate-500">Loading category...</p> : (
            <>
              <input name="name" value={form.name} onChange={handleFormChange} placeholder="Category name" className="input input-bordered w-full" required />
              <textarea name="note" value={form.note} onChange={handleFormChange} placeholder="Note" rows="4" className="textarea textarea-bordered w-full" />
              <button type="submit" disabled={isMutating || !editingCategory} className="btn w-full bg-slate-800 text-white hover:bg-slate-700">{isMutating ? "Saving..." : "Save changes"}</button>
            </>
          )}
        </form>
      </Modal>
    </div>
  );
}

export default Category;
