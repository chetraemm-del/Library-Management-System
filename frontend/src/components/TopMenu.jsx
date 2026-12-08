import React from "react";
import { FaListUl, FaUserCheck, FaUserCog } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { useCurrent } from "../hooks/auth/useCurrent";
import { useSignout } from "../hooks/auth/userSignout";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { TbLogout2 } from "react-icons/tb";
import { FiChevronDown } from "react-icons/fi";

function TopMenu(props) {
  const { onShowSidebar } = props;
  const { data: user } = useCurrent();
  const { isloading, signout } = useSignout();
  const navigate = useNavigate();

  const handleSignout = async () => {
    const res = await signout();

    if (res?.success) {
      toast.success("Sign out successfully !");
      navigate("/signin");
    }
  };

  return (
    <div className="sticky top-0 z-20 flex h-16  w-full items-center justify-between border-b border-slate-200 bg-white px-3 shadow-sm sm:px-5">
      <div className="flex items-center gap-4">
        <button
          onClick={onShowSidebar}
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <FaListUl />
        </button>

        <div className="hidden sm:block">
          <p className="text-sm font-semibold text-slate-800">
            Library Management
          </p>
          <p className="text-xs text-slate-400">
            Manage your library easily
          </p>
        </div>
      </div>

      <div className="dropdown dropdown-end">
        <div
          tabIndex={0}
          role="button"
          className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-2 py-1.5 transition hover:bg-slate-50 sm:px-3"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold uppercase text-slate-600">
            {user?.username?.charAt(0)}
          </div>

          <div className="hidden text-left sm:block">
            <p className="max-w-32 truncate text-sm font-medium capitalize text-slate-800">
              {user?.username}
            </p>
            <p className="text-xs capitalize text-slate-400">
              {user?.role}
            </p>
          </div>

          <FiChevronDown className="text-slate-400" />
        </div>

        <ul
          tabIndex={0}
          className="dropdown-content menu z-50 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-lg"
        >
          <li className="mb-1 border-b border-slate-100 pb-2">
            <div className="flex items-center gap-3 p-2 hover:bg-transparent">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <FaUserCheck />
              </div>

              <div>
                <p className="text-xs text-slate-400">Role</p>
                <p className="text-sm font-medium capitalize text-slate-700">
                  {user?.role}
                </p>
              </div>
            </div>
          </li>

          <li className="mb-1 border-b border-slate-100 pb-2">
            <div className="flex items-center gap-3 p-2 hover:bg-transparent">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <MdEmail />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-slate-400">Email</p>
                <p className="truncate text-sm text-slate-700">
                  {user?.email}
                </p>
              </div>
            </div>
          </li>

          <li>
            <button
              onClick={handleSignout}
              type="button"
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-red-500 transition hover:bg-red-50"
            >
              {isloading ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : (
                <>
                  <TbLogout2 className="text-lg" />
                  <span>Sign out</span>
                </>
              )}
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default TopMenu;

