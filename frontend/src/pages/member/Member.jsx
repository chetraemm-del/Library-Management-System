
import { useEffect, useState } from "react";
import {
    Search,
    Plus,
    Pencil,
    Trash2,
    ChevronLeft,
    ChevronRight,
    Users,
    UserRound,
    Mail,
    Phone,
    MapPin,
    ShieldCheck,
    X,
    UserPlus,
} from "lucide-react";
import toast from "react-hot-toast";
import Modal from "../../components/Modal";
import { useQuery } from "../../hooks/useQuery";
import { useCollection } from "../../hooks/useCollection";
import { useFindById } from "../../hooks/useFindById";
import { Link } from "react-router-dom";

function Member() {
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(5);
    const [refetch, setRefetch] = useState(false);
    const [editingMemberId, setEditingMemberId] = useState(null);

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
        status: "active",
    });

    const {
        data: members = [],
        totalPage,
        isLoading,
    } = useQuery("member", search, page, limit, refetch);

    const {
        data: editingMember,
        isLoading: isFindingMember,
    } = useFindById("member", editingMemberId);

    const {
        remove,
        update,
        isLoading: isMutating,
    } = useCollection("member");

    useEffect(() => {
        if (editingMember) {
            setForm({
                name: editingMember.name || "",
                email: editingMember.email || "",
                phone: editingMember.phone || "",
                address: editingMember.address || "",
                status: editingMember.status || "active",
            });
        }
    }, [editingMember]);

    const handleSearch = (event) => {
        setSearch(event.target.value);
        setPage(1);
    };

    const handleLimitChange = (event) => {
        setLimit(Number(event.target.value));
        setPage(1);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this member?")) {
            return;
        }

        const response = await remove(id);

        if (response?.success) {
            setRefetch((current) => !current);
            toast.success("Member deleted successfully!");
        }
    };

    const handleEdit = (id) => {
        setEditingMemberId(id);
    };

    const handleFormChange = (event) => {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
    };

    const handleUpdate = async (event) => {
        event.preventDefault();

        const response = await update(form, editingMemberId);

        if (response?.success) {
            setEditingMemberId(null);
            setRefetch((current) => !current);
            toast.success("Member updated successfully!");
        }
    };

    const pageNumbers = Array.from(
        { length: totalPage || 0 },
        (_, index) => index + 1
    );

    return (
        <div className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">

            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div>
                    <div className="mb-2 flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-violet-600" />
                        <p className="text-xs font-bold uppercase tracking-[2px] text-violet-600">
                            Library Management
                        </p>
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-[#211d45] sm:text-3xl">
                        Members
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Manage and organize all your library members.
                    </p>
                </div>

                <Link
                    to="/member/create"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 px-5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all hover:-translate-y-0.5 hover:shadow-xl sm:w-auto"
                >
                    <Plus size={19} />
                    Add Member
                </Link>

            </div>

            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div className="relative overflow-hidden rounded-2xl border border-violet-100 bg-white p-5 shadow-sm">
                    <div className="absolute -right-6 -top-8 h-28 w-28 rounded-full bg-violet-50" />

                    <div className="relative flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">
                                Members on this page
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-[#211d45]">
                                {isLoading ? "..." : members.length}
                            </h2>

                            <p className="mt-1 text-xs text-slate-400">
                                Current page records
                            </p>
                        </div>

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 text-white shadow-lg shadow-purple-500/20">
                            <Users size={25} />
                        </div>
                    </div>
                </div>

                <div className="relative overflow-hidden rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
                    <div className="absolute -right-6 -top-8 h-28 w-28 rounded-full bg-indigo-50" />

                    <div className="relative flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">
                                Current Page
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-[#211d45]">
                                {page}
                                <span className="ml-2 text-lg font-medium text-slate-400">
                                    / {totalPage || 0}
                                </span>
                            </h2>

                            <p className="mt-1 text-xs text-slate-400">
                                Member list pagination
                            </p>
                        </div>

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-700 text-white shadow-lg shadow-indigo-500/20">
                            <UserRound size={25} />
                        </div>
                    </div>
                </div>

            </div>

            <div className="mb-5 rounded-2xl border border-violet-100 bg-white p-4 shadow-sm">

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

                        <div className="flex items-center gap-2">
                            <span className="whitespace-nowrap text-xs font-semibold text-slate-500">
                                Show
                            </span>

                            <select
                                onChange={handleLimitChange}
                                value={limit}
                                className="h-10 rounded-xl border border-violet-100 bg-[#faf9ff] px-3 text-sm font-medium text-[#38247c] outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10"
                            >
                                <option value="5">5</option>
                                <option value="10">10</option>
                                <option value="25">25</option>
                                <option value="50">50</option>
                                <option value="100">100</option>
                            </select>

                            <span className="whitespace-nowrap text-xs font-semibold text-slate-500">
                                entries
                            </span>
                        </div>

                        <div className="relative w-full sm:w-80">
                            <Search
                                size={18}
                                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                placeholder="Search member..."
                                value={search}
                                onChange={handleSearch}
                                className="h-11 w-full rounded-xl border border-violet-100 bg-[#faf9ff] pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                            />

                            {search && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearch("");
                                        setPage(1);
                                    }}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-violet-600"
                                >
                                    <X size={16} />
                                </button>
                            )}
                        </div>

                    </div>

                    <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-emerald-500" />

                        <p className="text-sm text-slate-500">
                            Showing
                            <span className="ml-1 font-bold text-[#38247c]">
                                {members.length}
                            </span>
                            <span className="ml-1">members</span>
                        </p>
                    </div>

                </div>

            </div>

            <div className="overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-sm">

                <div className="flex items-center justify-between border-b border-violet-100 px-5 py-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                            <Users size={20} />
                        </div>

                        <div>
                            <h2 className="text-base font-bold text-[#211d45]">
                                Member Directory
                            </h2>

                            <p className="mt-1 text-xs text-slate-400">
                                All registered library members
                            </p>
                        </div>
                    </div>

                    <span className="rounded-lg bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700">
                        {isLoading ? "..." : members.length} Records
                    </span>
                </div>

                <div className="overflow-x-auto">

                    <table className="w-full min-w-[950px] text-left">

                        <thead>
                            <tr className="bg-[#faf9ff]">
                                <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    No.
                                </th>

                                <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    Member
                                </th>

                                <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    Member Code
                                </th>

                                <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    Phone
                                </th>

                                <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    Address
                                </th>

                                <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    Status
                                </th>

                                <th className="px-5 py-4 text-center text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody>

                            {isLoading ? (
                                <tr>
                                    <td colSpan="7" className="py-16 text-center">
                                        <span className="loading loading-spinner loading-md text-violet-600" />
                                        <p className="mt-3 text-sm text-slate-400">
                                            Loading members...
                                        </p>
                                    </td>
                                </tr>
                            ) : members.length > 0 ? (
                                members.map((member, index) => (
                                    <tr
                                        key={member._id}
                                        className="border-t border-slate-100 transition-colors hover:bg-violet-50/40"
                                    >
                                        <td className="px-5 py-4 text-sm font-medium text-slate-400">
                                            {(page - 1) * limit + index + 1}
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-purple-100 text-sm font-bold uppercase text-violet-700">
                                                    {member.name?.charAt(0) || "?"}
                                                </div>

                                                <div>
                                                    <p className="text-sm font-semibold text-[#211d45]">
                                                        {member.name}
                                                    </p>

                                                    <p className="mt-0.5 text-xs text-slate-400">
                                                        {member.email || "-"}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className="inline-flex rounded-lg border border-violet-100 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700">
                                                {member.memberCode}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                                <Phone size={14} className="text-slate-400" />
                                                {member.phone || "-"}
                                            </div>
                                        </td>

                                        <td className="max-w-[200px] truncate px-5 py-4">
                                            <div className="flex items-center gap-2 text-sm text-slate-500">
                                                <MapPin size={14} className="shrink-0 text-slate-400" />
                                                <span className="truncate">
                                                    {member.address || "-"}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="px-5 py-4">
                                            <span
                                                className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                                                    member.status === "active"
                                                        ? "bg-emerald-50 text-emerald-700"
                                                        : "bg-slate-100 text-slate-500"
                                                }`}
                                            >
                                                <span className={`h-1.5 w-1.5 rounded-full ${
                                                    member.status === "active"
                                                        ? "bg-emerald-500"
                                                        : "bg-slate-400"
                                                }`} />
                                                {member.status || "unknown"}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex items-center justify-center gap-2">

                                                <button
                                                    type="button"
                                                    onClick={() => handleEdit(member._id)}
                                                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition hover:bg-violet-600 hover:text-white"
                                                    title="Edit member"
                                                >
                                                    <Pencil size={16} />
                                                </button>

                                                <button
                                                    type="button"
                                                    disabled={isMutating}
                                                    onClick={() => handleDelete(member._id)}
                                                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-500 transition hover:bg-red-500 hover:text-white disabled:opacity-50"
                                                    title="Delete member"
                                                >
                                                    <Trash2 size={16} />
                                                </button>

                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="py-16 text-center">
                                        <div className="flex flex-col items-center">
                                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-400">
                                                <UserRound size={26} />
                                            </div>

                                            <p className="mt-4 text-sm font-semibold text-slate-600">
                                                No members found
                                            </p>

                                            <p className="mt-1 text-xs text-slate-400">
                                                Try searching with a different keyword.
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

                {totalPage > 0 && (
                    <div className="flex flex-col gap-4 border-t border-violet-100 bg-[#faf9ff] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

                        <p className="text-xs text-slate-500">
                            Showing
                            <span className="mx-1 font-semibold text-[#38247c]">
                                {(page - 1) * limit + 1}
                            </span>
                            to
                            <span className="mx-1 font-semibold text-[#38247c]">
                                {(page - 1) * limit + members.length}
                            </span>
                            members on this page
                        </p>

                        <div className="flex items-center justify-center gap-1.5">

                            <button
                                type="button"
                                disabled={page === 1}
                                onClick={() => setPage((current) => current - 1)}
                                className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-100 bg-white text-slate-500 transition hover:bg-violet-50 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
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
                                className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-100 bg-white text-slate-500 transition hover:bg-violet-50 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronRight size={17} />
                            </button>

                        </div>

                    </div>
                )}

            </div>

            <Modal
                open={Boolean(editingMemberId)}
                onClose={() => setEditingMemberId(null)}
                title="Edit Member"
            >
                <form onSubmit={handleUpdate} className="space-y-4">

                    {isFindingMember ? (
                        <div className="flex flex-col items-center py-8">
                            <span className="loading loading-spinner loading-md text-violet-600" />
                            <p className="mt-3 text-sm text-slate-400">
                                Loading member...
                            </p>
                        </div>
                    ) : (
                        <>
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-600">
                                    Full Name
                                </label>

                                <div className="relative">
                                    <UserRound size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />

                                    <input
                                        name="name"
                                        value={form.name}
                                        onChange={handleFormChange}
                                        placeholder="Enter member name"
                                        className="h-11 w-full rounded-xl border border-violet-100 bg-[#faf9ff] pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-600">
                                    Email Address
                                </label>

                                <div className="relative">
                                    <Mail size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />

                                    <input
                                        name="email"
                                        type="email"
                                        value={form.email}
                                        onChange={handleFormChange}
                                        placeholder="Enter email address"
                                        className="h-11 w-full rounded-xl border border-violet-100 bg-[#faf9ff] pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-600">
                                    Phone Number
                                </label>

                                <div className="relative">
                                    <Phone size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />

                                    <input
                                        name="phone"
                                        type="tel"
                                        value={form.phone}
                                        onChange={handleFormChange}
                                        placeholder="Enter phone number"
                                        className="h-11 w-full rounded-xl border border-violet-100 bg-[#faf9ff] pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-600">
                                    Address
                                </label>

                                <div className="relative">
                                    <MapPin size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />

                                    <input
                                        name="address"
                                        value={form.address}
                                        onChange={handleFormChange}
                                        placeholder="Enter address"
                                        className="h-11 w-full rounded-xl border border-violet-100 bg-[#faf9ff] pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-600">
                                    Member Status
                                </label>

                                <div className="relative">
                                    <ShieldCheck size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />

                                    <select
                                        name="status"
                                        value={form.status}
                                        onChange={handleFormChange}
                                        className="h-11 w-full appearance-none rounded-xl border border-violet-100 bg-[#faf9ff] pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isMutating || !editingMember}
                                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {isMutating ? (
                                    <span className="loading loading-spinner loading-sm" />
                                ) : (
                                    <>
                                        <UserPlus size={18} />
                                        Save Changes
                                    </>
                                )}
                            </button>
                        </>
                    )}

                </form>
            </Modal>

        </div>
    );
}

export default Member;
