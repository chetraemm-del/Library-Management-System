
import {
  Plus,
  UserRound,
  Users,
  Mail,
  ShieldCheck,
  LockKeyhole,
  UserPlus,
  Sparkles,
  Pencil,
  Trash2,
  Save,
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import Modal from "../components/Modal";
import { useCurrent } from "../hooks/auth/useCurrent";
import { useSignup } from "../hooks/auth/useSignup";
import { useCollection } from "../hooks/useCollection";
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
  const [editingUser, setEditingUser] = useState(null);
  const [refetch, setRefetch] = useState(false);

  const { data: users, isLoading } = useQuery("user", "", 1, 100, refetch);
  const { data: currentUser } = useCurrent();
  const { signup, isLoading: isCreating } = useSignup();
  const { update, remove, isLoading: isMutating } = useCollection("user");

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

  const closeModal = () => {
    setIsModalOpen(false);
    setForm(emptyForm);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setForm({
      username: user.username || "",
      email: user.email || "",
      password: "",
      role: user.role || "librarian",
    });
  };

  const closeEditModal = () => {
    setEditingUser(null);
    setForm(emptyForm);
  };

  const handleUpdate = async (event) => {
    event.preventDefault();
    const { password, ...userDetails } = form;
    const response = await update(
      password ? { ...userDetails, password } : userDetails,
      editingUser._id
    );

    if (response?.success) {
      closeEditModal();
      setRefetch((current) => !current);
      toast.success("User updated successfully!");
    }
  };

  const handleDelete = async (user) => {
    if (!window.confirm(`Are you sure you want to delete ${user.username}?`)) {
      return;
    }

    const response = await remove(user._id);
    if (response?.success) {
      setRefetch((current) => !current);
      toast.success("User deleted successfully!");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f7fc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-violet-600">
              <Users size={16} />
              Administration
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#211d45] sm:text-3xl">
              Users
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage system users and their access permissions.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-violet-600 to-[#8065d5] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:shadow-violet-300 sm:w-fit"
          >
            <Plus size={18} />
            Create User
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <div className="group rounded-2xl border border-violet-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-100/70">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Users
                </p>

                <h3 className="mt-3 text-3xl font-bold tracking-tight text-[#211d45]">
                  {users?.length || 0}
                </h3>

                <p className="mt-2 text-xs text-slate-400">
                  Registered system accounts
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 transition group-hover:scale-110">
                <Users size={23} />
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-violet-100 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                  <UserRound size={18} />
                </div>

                <h2 className="font-bold text-[#211d45]">
                  System Users
                </h2>
              </div>

              <p className="mt-2 text-sm text-slate-500">
                List of all users in the library system.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-lg bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700">
              <ShieldCheck size={15} />
              Access Management
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-175 text-left">
              <thead>
                <tr className="bg-[#faf9fe]">
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                    User
                  </th>

                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Email Address
                  </th>

                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Role
                  </th>

                  <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-500">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {isLoading ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-16 text-center">
                      <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-violet-100 border-t-violet-600" />
                      <p className="mt-3 text-sm font-medium text-slate-500">
                        Loading users...
                      </p>
                    </td>
                  </tr>
                ) : users?.length ? (
                  users.map((user) => (
                    <tr
                      key={user._id}
                      className="transition hover:bg-violet-50/40"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                            <UserRound size={19} />
                          </div>

                          <div className="min-w-0">
                            <p className="font-semibold text-[#211d45]">
                              {user.username}
                            </p>

                            <p className="mt-0.5 max-w-55 truncate text-xs text-slate-400">
                              ID: {user._id}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Mail size={16} className="shrink-0 text-violet-400" />
                          {user.email}
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <RoleBadge role={user.role} />
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          {(currentUser?.role === "super" || user.role !== "admin") && (
                            <button
                              type="button"
                              onClick={() => handleEdit(user)}
                              aria-label={`Edit ${user.username}`}
                              title="Edit user"
                              className="flex h-9 w-9 items-center justify-center rounded-lg border border-violet-100 text-violet-600 transition hover:bg-violet-50"
                            >
                              <Pencil size={16} />
                            </button>
                          )}
                          {(currentUser?.role === "super" || user.role !== "admin") && (
                            <button
                              type="button"
                              onClick={() => handleDelete(user)}
                              aria-label={`Delete ${user.username}`}
                              title="Delete user"
                              className="flex h-9 w-9 items-center justify-center rounded-lg border border-rose-100 text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
                              disabled={isMutating}
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-6 py-16 text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-400">
                        <Users size={27} />
                      </div>

                      <p className="mt-4 font-semibold text-[#211d45]">
                        No users found
                      </p>

                      <p className="mt-1 text-sm text-slate-400">
                        Create a new user to get started.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-violet-100 bg-[#faf9fe] px-6 py-4">
            <p className="text-xs text-slate-500">
              Showing{" "}
              <span className="font-semibold text-violet-600">
                {users?.length || 0}
              </span>{" "}
              system users
            </p>
          </div>
        </div>
      </div>

      <Modal
        open={isModalOpen}
        onClose={closeModal}
        title="Create User"
      >
        <form onSubmit={handleCreate} className="space-y-5">
          <div className="rounded-xl bg-violet-50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                <UserPlus size={20} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#211d45]">
                  New System Account
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Enter the details to create a new user.
                </p>
              </div>
            </div>
          </div>

          <FormField label="Username" icon={UserRound}>
            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter username"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-50"
              required
            />
          </FormField>

          <FormField label="Email Address" icon={Mail}>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email address"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-50"
              required
            />
          </FormField>

          <FormField label="Password" icon={LockKeyhole}>
            <input
              name="password"
              type="password"
              minLength="6"
              value={form.password}
              onChange={handleChange}
              placeholder="At least 6 characters"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-50"
              required
            />
          </FormField>

          <FormField label="User Role" icon={ShieldCheck}>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-50"
              required
            >
              <option value="librarian">Librarian</option>
              {currentUser?.role === "super" && (
                <option value="admin">Admin</option>
              )}
            </select>
          </FormField>

          <div className="flex items-center gap-2 rounded-xl border border-amber-100 bg-amber-50 px-4 py-3">
            <Sparkles size={16} className="shrink-0 text-amber-500" />
            <p className="text-xs leading-relaxed text-amber-700">
              User permissions are assigned according to the selected role.
            </p>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={closeModal}
              disabled={isCreating}
              className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isCreating}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-violet-600 to-[#8065d5] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-violet-200 transition hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isCreating ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Creating...
                </>
              ) : (
                <>
                  <Plus size={17} />
                  Create User
                </>
              )}
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(editingUser)}
        onClose={closeEditModal}
        title="Update User"
      >
        <form onSubmit={handleUpdate} className="space-y-5">
          <FormField label="Username" icon={UserRound}>
            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter username"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-50"
              required
            />
          </FormField>

          <FormField label="Email Address" icon={Mail}>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email address"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-50"
              required
            />
          </FormField>

          <FormField label="New Password (optional)" icon={LockKeyhole}>
            <input
              name="password"
              type="password"
              minLength="6"
              value={form.password}
              onChange={handleChange}
              placeholder="Leave blank to keep current password"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-50"
            />
          </FormField>

          <FormField label="User Role" icon={ShieldCheck}>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-50"
              required
            >
              <option value="librarian">Librarian</option>
              {currentUser?.role === "super" && (
                <option value="admin">Admin</option>
              )}
            </select>
          </FormField>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={closeEditModal}
              disabled={isMutating}
              className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isMutating}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-violet-600 to-[#8065d5] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-violet-200 transition hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isMutating ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Updating...
                </>
              ) : (
                <>
                  <Save size={17} />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

function FormField({ label, icon: Icon, children }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
        <Icon size={15} className="text-violet-500" />
        {label}
      </span>
      {children}
    </label>
  );
}

function RoleBadge({ role }) {
  const styles = {
    super: "border-fuchsia-100 bg-fuchsia-50 text-fuchsia-700",
    admin: "border-violet-100 bg-violet-50 text-violet-700",
    librarian: "border-indigo-100 bg-indigo-50 text-indigo-700",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${
        styles[role] || "border-slate-100 bg-slate-50 text-slate-600"
      }`}
    >
      <ShieldCheck size={13} />
      {role?.charAt(0).toUpperCase() + role?.slice(1)}
    </span>
  );
}

export default User;
