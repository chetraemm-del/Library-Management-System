import { useEffect, useState } from "react";
import {
  FaEdit,
  FaPlus,
  FaSearch,
  FaTrash,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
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
    data: members,
    totalPage,
    isLoading,
  } = useQuery("member", search, page, limit, refetch);
  const { data: editingMember, isLoading: isFindingMember } = useFindById(
    "member",
    editingMemberId,
  );
  const { remove, update, isLoading: isMutating } = useCollection("member");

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
    setLimit(event.target.value);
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
    { length: totalPage },
    (_, index) => index + 1,
  );

  return (
    <div className="mx-auto w-full max-w-7xl p-3 sm:p-5">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">
            Members
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage all library members
          </p>
        </div>

        <Link to="/member/create">
          <button
            type="button"
            className="flex items-center justify-center cursor-pointer gap-2 rounded-lg bg-slate-800 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            <FaPlus />
            Add Member
          </button>
        </Link>
      </div>

      <div className="mb-5 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <select
            onChange={handleLimitChange}
            value={limit}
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
              type="text"
              placeholder="Search member..."
              value={search}
              onChange={handleSearch}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white"
            />
          </div>
        </div>

        <div className="text-sm text-slate-500">
          Total Members:
          <span className="ml-1 font-semibold text-slate-800">
            {members.length}
          </span>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-190 text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  No
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Name
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Member Code
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Phone
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Address
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Status
                </th>

                <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {isLoading ? (
                <tr>
                  <td
                    colSpan="7"
                    className="px-5 py-12 text-center text-sm text-slate-400"
                  >
                    Loading members...
                  </td>
                </tr>
              ) : members.length > 0 ? (
                members.map((member, index) => (
                  <tr
                    key={member._id}
                    className="border-b border-slate-100 transition last:border-none hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 text-sm text-slate-500">
                      {(page - 1) * limit + index + 1}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold uppercase text-slate-600">
                          {member.name?.charAt(0) || "?"}
                        </div>

                        <span className="text-sm font-medium text-slate-700">
                          {member.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                        {member.memberCode}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {member.phone}
                    </td>

                    <td className="max-w-50 truncate px-5 py-4 text-sm text-slate-500">
                      {member.address}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${
                          member.status === "active"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {member.status || "unknown"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(member._id)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                          title="Edit member"
                        >
                          <FaEdit />
                        </button>
                        <button
                          type="button"
                          disabled={isMutating}
                          onClick={() => handleDelete(member._id)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-red-400 transition hover:bg-red-50 hover:text-red-600"
                          title="Delete member"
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
                    colSpan="7"
                    className="px-5 py-12 text-center text-sm text-slate-400"
                  >
                    No members found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPage > 0 && (
          <div className="flex flex-col gap-3 border-t border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500">
              Showing{" "}
              <span className="font-medium text-slate-700">
                {(page - 1) * limit + 1}
              </span>{" "}
              to{" "}
              <span className="font-medium text-slate-700">
                {Math.min(page * limit, page * limit)}
              </span>{" "}
              of{" "}
              <span className="font-medium text-slate-700">
                {members.length}
              </span>{" "}
              members
            </p>

            <div className="flex items-center justify-center gap-1">
              <button
                type="button"
                disabled={page === 1}
                onClick={() => setPage((current) => current - 1)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FaChevronLeft className="text-xs" />
              </button>

              {pageNumbers.map((pageNumber) => (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => setPage(pageNumber)}
                  className={`h-8 min-w-8 rounded-lg px-2 text-sm font-medium transition ${
                    page === pageNumber
                      ? "bg-slate-800 text-white"
                      : "border border-slate-200 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {pageNumber}
                </button>
              ))}

              <button
                type="button"
                disabled={page === totalPage}
                onClick={() => setPage((current) => current + 1)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FaChevronRight className="text-xs" />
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
        <form onSubmit={handleUpdate} className="space-y-3">
          {isFindingMember ? (
            <p className="py-4 text-center text-sm text-slate-500">
              Loading member...
            </p>
          ) : (
            <>
          <input
            name="name"
            value={form.name}
            onChange={handleFormChange}
            placeholder="Name"
            className="input input-bordered w-full"
            required
          />
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleFormChange}
            placeholder="Email"
            className="input input-bordered w-full"
            required
          />
          <input
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleFormChange}
            placeholder="Phone"
            className="input input-bordered w-full"
            required
          />
          <input
            name="address"
            value={form.address}
            onChange={handleFormChange}
            placeholder="Address"
            className="input input-bordered w-full"
            required
          />
          <select
            name="status"
            value={form.status}
            onChange={handleFormChange}
            className="select select-bordered w-full"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          <button
            type="submit"
            disabled={isMutating || !editingMember}
            className="btn w-full bg-slate-800 text-white hover:bg-slate-700"
          >
            {isMutating ? "Saving..." : "Save changes"}
          </button>
            </>
          )}
        </form>
      </Modal>
    </div>
  );
}

export default Member;
