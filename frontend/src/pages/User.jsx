import {
  FaPlus,
  FaUser,
  FaUsers,
  FaEnvelope,
} from "react-icons/fa";
import { useState } from "react";
import Modal from "../components/Modal";
import { useCurrent } from "../hooks/auth/useCurrent";
import { useSignup } from "../hooks/auth/useSignup";
import { useQuery } from "../hooks/useQuery";

const emptyForm = {
  username: "",
  email: "",
  password: "",
  role: "librarian",
};

function User() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [refetch, setRefetch] = useState(false);
  const { data: users, isLoading } = useQuery("user", "", 1, 100, refetch);
  const { data: currentUser } = useCurrent();
  const { signup, isLoading: isCreating } = useSignup();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleCreate = async (event) => {
    event.preventDefault();
    const response = await signup(form);

    if (response?.success) {
      setForm(emptyForm);
      setIsModalOpen(false);
      setRefetch((current) => !current);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Users</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage system users and their access
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 rounded-lg bg-slate-800 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
        >
          <FaPlus />
          Create User
        </button>
      </div>

      {/* Summary Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SummaryCard
          title="Total Users"
          value={users.length}
          icon={<FaUsers />}
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
        />

      </div>

      {/* User Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {/* Table Header */}
        <div className="border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="font-semibold text-slate-800">
              System Users
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              List of all users in the library system
            </p>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-200 text-left">
            <thead className="bg-slate-50">
              <tr className="border-b border-slate-200">
                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  User
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Email
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Role
                </th>

               
              </tr>
            </thead>

            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="3" className="px-5 py-12 text-center text-sm text-slate-400">
                    Loading users...
                  </td>
                </tr>
              ) : users.length ? users.map((user) => (
                <tr
                  key={user._id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                >
                  {/* User */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                        <FaUser size={14} />
                      </div>

                      <div>
                        <p className="font-medium text-slate-800">
                          {user.username}
                        </p>

                        <p className="text-xs text-slate-400">
                          ID: {user._id}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <FaEnvelope
                        size={13}
                        className="text-slate-400"
                      />
                      {user.email}
                    </div>
                  </td>

                  {/* Role */}
                  <td className="px-5 py-4">
                    <span className="rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-600">
                      {user.role?.charAt(0).toUpperCase() + user.role?.slice(1)}
                    </span>
                  </td>

                  {/* Status */}
                  
                </tr>
              )) : (
                <tr>
                  <td colSpan="3" className="px-5 py-12 text-center text-sm text-slate-400">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setForm(emptyForm);
        }}
        title="Create User"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <label className="form-control">
            <span className="mb-1 text-sm font-medium text-slate-700">
              Username
            </span>
            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter username"
              className="input input-bordered w-full"
              required
            />
          </label>

          <label className="form-control">
            <span className="mb-1 text-sm font-medium text-slate-700">
              Email
            </span>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email"
              className="input input-bordered w-full"
              required
            />
          </label>

          <label className="form-control">
            <span className="mb-1 text-sm font-medium text-slate-700">
              Password
            </span>
            <input
              name="password"
              type="password"
              minLength="6"
              value={form.password}
              onChange={handleChange}
              placeholder="At least 6 characters"
              className="input input-bordered w-full"
              required
            />
          </label>

          <label className="form-control">
            <span className="mb-1 text-sm font-medium text-slate-700">
              Role
            </span>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="select select-bordered w-full"
              required
            >
              <option value="librarian">Librarian</option>
              {currentUser?.role === "super" && (
                <option value="admin">Admin</option>
              )}
            </select>
          </label>

          <button
            type="submit"
            disabled={isCreating}
            className="btn w-full mt-5 bg-slate-800 text-white hover:bg-slate-700"
          >
            {isCreating ? "Creating..." : "Create User"}
          </button>
        </form>
      </Modal>
    </div>
  );
}

/* =========================
   Summary Card
========================= */

function SummaryCard({
  title,
  value,
  icon,
  iconBg,
  iconColor,
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-2 text-2xl font-bold text-slate-800">
            {value}
          </h3>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-lg ${iconBg} ${iconColor}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

export default User;
