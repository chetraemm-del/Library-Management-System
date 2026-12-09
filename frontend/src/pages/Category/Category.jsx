
import { useEffect, useState } from "react";
import {
    ChevronLeft,
    ChevronRight,
    Pencil,
    Plus,
    Search,
    Trash2,
    FolderOpen,
    Tags,
    X,
    Save,
    FileText,
} from "lucide-react";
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

    const {
        data: categories = [],
        totalPage,
        isLoading,
    } = useQuery("category", search, page, limit, refetch);

    const {
        data: editingCategory,
        isLoading: isFindingCategory,
    } = useFindById("category", editingCategoryId);

    const {
        remove,
        update,
        isLoading: isMutating,
    } = useCollection("category");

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

    const pageNumbers = Array.from(
        { length: totalPage || 0 },
        (_, index) => index + 1
    );

    return (
        <div className="min-h-screen w-full bg-[#f8f7fc] p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-7xl">

                <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <div className="mb-1 flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />
                            <p className="text-[11px] font-bold uppercase tracking-[2px] text-violet-600">
                                Library Management
                            </p>
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight text-[#211d45] sm:text-3xl">
                            Categories
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            Organize and manage your library book categories.
                        </p>
                    </div>

                    <Link
                        to="/category/create"
                        className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 px-5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5 hover:shadow-xl sm:w-auto"
                    >
                        <Plus size={18} />
                        Add Category
                    </Link>

                </div>

                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">

                    <div className="flex items-center gap-4 rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                            <FolderOpen size={23} />
                        </div>

                        <div>
                            <p className="text-xs font-medium text-slate-400">
                                Categories on this page
                            </p>

                            <h2 className="mt-1 text-2xl font-bold text-[#211d45]">
                                {categories.length}
                            </h2>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                            <Tags size={23} />
                        </div>

                        <div>
                            <p className="text-xs font-medium text-slate-400">
                                Total Pages
                            </p>

                            <h2 className="mt-1 text-2xl font-bold text-[#211d45]">
                                {totalPage || 0}
                            </h2>
                        </div>
                    </div>

                </div>

                <div className="overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-sm">

                    <div className="flex flex-col gap-4 border-b border-violet-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">

                        <div>
                            <h2 className="font-bold text-[#211d45]">
                                All Categories
                            </h2>

                            <p className="mt-1 text-xs text-slate-400">
                                View, search and manage your categories
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

                            <select
                                value={limit}
                                onChange={handleLimitChange}
                                className="h-10 rounded-xl border border-violet-100 bg-[#faf9ff] px-3 text-sm text-slate-600 outline-none focus:border-violet-400"
                            >
                                <option value="10">10 rows</option>
                                <option value="25">25 rows</option>
                                <option value="50">50 rows</option>
                                <option value="100">100 rows</option>
                            </select>

                            <div className="relative w-full sm:w-64">
                                <Search
                                    size={17}
                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    value={search}
                                    onChange={handleSearch}
                                    placeholder="Search category..."
                                    className="h-10 w-full rounded-xl border border-violet-100 bg-[#faf9ff] pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                                />
                            </div>

                        </div>

                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full min-w-160 text-left">

                            <thead>
                                <tr className="border-b border-violet-100 bg-[#faf9ff]">
                                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                                        No.
                                    </th>

                                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                                        Category Name
                                    </th>

                                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                                        Description
                                    </th>

                                    <th className="px-5 py-4 text-center text-xs font-bold uppercase tracking-wider text-slate-400">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody>

                                {isLoading ? (
                                    <tr>
                                        <td colSpan="4" className="py-16 text-center">
                                            <span className="loading loading-spinner loading-md text-violet-600" />
                                            <p className="mt-3 text-sm text-slate-400">
                                                Loading categories...
                                            </p>
                                        </td>
                                    </tr>
                                ) : categories.length ? (
                                    categories.map((category, index) => (
                                        <tr
                                            key={category._id}
                                            className="border-b border-violet-50 transition-colors last:border-none hover:bg-[#faf9ff]"
                                        >
                                            <td className="px-5 py-4 text-sm font-medium text-slate-400">
                                                {String((page - 1) * limit + index + 1).padStart(2, "0")}
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                                                        <FolderOpen size={18} />
                                                    </div>

                                                    <span className="text-sm font-semibold text-[#30265e]">
                                                        {category.name}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="max-w-120 truncate px-5 py-4 text-sm text-slate-500">
                                                {category.note || "-"}
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center justify-center gap-2">

                                                    <button
                                                        type="button"
                                                        onClick={() => setEditingCategoryId(category._id)}
                                                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition hover:bg-violet-600 hover:text-white"
                                                        title="Edit category"
                                                    >
                                                        <Pencil size={16} />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        disabled={isMutating}
                                                        onClick={() => handleDelete(category._id)}
                                                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-500 transition hover:bg-red-500 hover:text-white disabled:opacity-40"
                                                        title="Delete category"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>

                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="py-16 text-center">
                                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-400">
                                                <FolderOpen size={26} />
                                            </div>

                                            <p className="mt-3 text-sm font-semibold text-slate-600">
                                                No categories found
                                            </p>

                                            <p className="mt-1 text-xs text-slate-400">
                                                Try another search or add a new category.
                                            </p>
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>

                    {totalPage > 0 && (
                        <div className="flex flex-col gap-4 border-t border-violet-100 bg-[#faf9ff] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

                            <p className="text-xs text-slate-500">
                                Page <span className="font-bold text-violet-700">{page}</span> of{" "}
                                <span className="font-bold text-[#211d45]">{totalPage}</span>
                            </p>

                            <div className="flex flex-wrap items-center gap-1.5">

                                <button
                                    type="button"
                                    disabled={page === 1}
                                    onClick={() => setPage((current) => current - 1)}
                                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-100 bg-white text-slate-500 transition hover:bg-violet-50 hover:text-violet-700 disabled:opacity-30"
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
                                                ? "bg-gradient-to-r from-violet-600 to-purple-700 text-white shadow-md shadow-violet-500/20"
                                                : "border border-violet-100 bg-white text-slate-600 hover:bg-violet-50 hover:text-violet-700"
                                        }`}
                                    >
                                        {pageNumber}
                                    </button>
                                ))}

                                <button
                                    type="button"
                                    disabled={page === totalPage}
                                    onClick={() => setPage((current) => current + 1)}
                                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-100 bg-white text-slate-500 transition hover:bg-violet-50 hover:text-violet-700 disabled:opacity-30"
                                >
                                    <ChevronRight size={17} />
                                </button>

                            </div>
                        </div>
                    )}

                </div>

            </div>

            <Modal
                open={Boolean(editingCategoryId)}
                onClose={() => setEditingCategoryId(null)}
                title="Edit Category"
            >
                <form onSubmit={handleUpdate} className="space-y-5">

                    {isFindingCategory ? (
                        <div className="py-8 text-center">
                            <span className="loading loading-spinner loading-md text-violet-600" />
                            <p className="mt-3 text-sm text-slate-400">
                                Loading category...
                            </p>
                        </div>
                    ) : (
                        <>
                            <div className="flex items-center gap-3 rounded-xl bg-violet-50 p-4">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                                    <Tags size={21} />
                                </div>

                                <div>
                                    <p className="text-sm font-bold text-[#211d45]">
                                        Update Category
                                    </p>

                                    <p className="mt-1 text-xs text-slate-500">
                                        Edit your category information.
                                    </p>
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="categoryName"
                                    className="mb-2 block text-sm font-semibold text-slate-600"
                                >
                                    Category Name
                                </label>

                                <input
                                    id="categoryName"
                                    name="name"
                                    value={form.name}
                                    onChange={handleFormChange}
                                    placeholder="Enter category name"
                                    required
                                    className="h-12 w-full rounded-xl border border-violet-100 bg-[#faf9ff] px-4 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="categoryNote"
                                    className="mb-2 block text-sm font-semibold text-slate-600"
                                >
                                    Description / Note
                                </label>

                                <div className="relative">
                                    <FileText
                                        size={17}
                                        className="absolute left-3.5 top-3.5 text-slate-400"
                                    />

                                    <textarea
                                        id="categoryNote"
                                        name="note"
                                        value={form.note}
                                        onChange={handleFormChange}
                                        placeholder="Enter category description"
                                        rows={4}
                                        className="w-full resize-none rounded-xl border border-violet-100 bg-[#faf9ff] py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col-reverse gap-3 border-t border-violet-100 pt-5 sm:flex-row sm:justify-end">

                                <button
                                    type="button"
                                    onClick={() => setEditingCategoryId(null)}
                                    className="flex h-11 items-center justify-center gap-2 rounded-xl border border-violet-100 px-5 text-sm font-semibold text-slate-600 transition hover:bg-violet-50"
                                >
                                    <X size={17} />
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={isMutating || !editingCategory}
                                    className="flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 px-5 text-sm font-semibold text-white shadow-md shadow-violet-500/20 transition hover:shadow-lg disabled:opacity-50"
                                >
                                    {isMutating ? (
                                        <span className="loading loading-spinner loading-sm" />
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
    );
}

export default Category;
