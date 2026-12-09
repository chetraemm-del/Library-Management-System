
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useCurrent } from "../hooks/auth/useCurrent";
import { useSignout } from "../hooks/auth/userSignout";
import toast from "react-hot-toast";
import {
    Menu,
    ChevronDown,
    UserRound,
    ShieldCheck,
    Mail,
    LogOut,
    BookPlus,
    BookCheck,
    BookOpen
} from "lucide-react";

function TopMenu(props) {
    const { onShowSidebar } = props;
    const { data: user } = useCurrent();
    const { isloading, signout } = useSignout();
    const navigate = useNavigate();
    const borrowingPath = user?.role === "librarian" ? "/librarian/borrowing" : "/borrowing";
    const returnPath = user?.role === "librarian" ? "/librarian/return" : "/return";

    const handleSignout = async () => {
        const res = await signout();

        if (res?.success) {
            toast.success("Sign out successfully!");
            navigate("/signin");
        }
    };

    return (
        <header className="sticky top-0 z-20 flex h-16 w-full items-center justify-between border-b border-violet-100/80 bg-white/95 px-3 backdrop-blur-xl sm:h-20 sm:px-6 lg:px-8">

            <div className="flex items-center gap-4">

                {onShowSidebar && <button
                    onClick={onShowSidebar}
                    type="button"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-100 bg-white text-[#38247c] shadow-sm transition-all hover:bg-violet-50 hover:border-violet-200 active:scale-95"
                >
                    <Menu size={21} />
                </button>}

                <div className="hidden sm:block">
                    <div className="flex items-center gap-2">
                        <BookOpen size={17} className="text-violet-600" />
                        <p className="text-sm font-bold text-[#211d45]">
                            CH-Lib
                        </p>
                    </div>

                    <p className="text-xs text-slate-400 mt-0.5">
                        Library Management System
                    </p>
                </div>

            </div>

            <div className="flex items-center gap-2 sm:gap-3">

                <div className="flex items-center gap-2">
                    <NavLink
                        to={borrowingPath}
                        className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 px-3 sm:px-4 h-10 text-white text-sm font-semibold shadow-md shadow-purple-500/20 transition-all hover:shadow-lg hover:-translate-y-0.5"
                    >
                        <BookPlus size={18} />
                        <span className="hidden sm:block">
                            Borrow Book
                        </span>
                    </NavLink>

                    <NavLink
                        to={returnPath}
                        className="flex items-center gap-2 rounded-xl border border-violet-200 bg-violet-50 px-3 sm:px-4 h-10 text-violet-700 text-sm font-semibold transition-all hover:bg-violet-100 hover:-translate-y-0.5"
                    >
                        <BookCheck size={18} />
                        <span className="hidden sm:block">
                            Return Book
                        </span>
                    </NavLink>

                </div>

                <div className="h-9 w-px bg-slate-200 mx-1" />

                <div className="dropdown dropdown-end">

                    <div
                        tabIndex={0}
                        role="button"
                        className="flex cursor-pointer items-center gap-2 sm:gap-3 rounded-xl border border-transparent px-2 py-2 transition-all hover:border-violet-100 hover:bg-violet-50/70"
                    >
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-700 text-sm font-bold uppercase text-white shadow-md shadow-purple-500/20">
                            {user?.username?.charAt(0) || "U"}
                        </div>

                        <div className="hidden text-left sm:block">
                            <p className="max-w-32 truncate text-sm font-semibold capitalize text-[#211d45]">
                                {user?.username || "User"}
                            </p>

                            <p className="text-xs capitalize text-slate-400">
                                {user?.role || "Member"}
                            </p>
                        </div>

                        <ChevronDown
                            size={17}
                            className="hidden sm:block text-slate-400"
                        />
                    </div>

                    <ul
                        tabIndex={0}
                        className="dropdown-content menu z-50 mt-3 w-[min(18rem,calc(100vw-1.5rem))] rounded-2xl border border-violet-100 bg-white p-3 shadow-xl shadow-indigo-900/10"
                    >

                        <li className="mb-2 border-b border-slate-100 pb-3">
                            <div className="flex items-center gap-3 p-2 hover:bg-transparent">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 text-white">
                                    <UserRound size={21} />
                                </div>

                                <div className="min-w-0">
                                    <p className="truncate text-sm font-bold capitalize text-[#211d45]">
                                        {user?.username}
                                    </p>

                                    <p className="text-xs text-slate-400">
                                        Account Information
                                    </p>
                                </div>
                            </div>
                        </li>

                        <li className="mb-1">
                            <div className="flex items-center gap-3 rounded-xl p-2 hover:bg-transparent">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                                    <ShieldCheck size={18} />
                                </div>

                                <div>
                                    <p className="text-[11px] text-slate-400">
                                        Account Role
                                    </p>

                                    <p className="text-sm font-semibold capitalize text-slate-700">
                                        {user?.role}
                                    </p>
                                </div>
                            </div>
                        </li>

                        <li className="mb-2 border-b border-slate-100 pb-3">
                            <div className="flex items-center gap-3 rounded-xl p-2 hover:bg-transparent">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                                    <Mail size={18} />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-[11px] text-slate-400">
                                        Email Address
                                    </p>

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
                                disabled={isloading}
                                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50 disabled:opacity-60"
                            >
                                {isloading ? (
                                    <span className="loading loading-spinner loading-sm" />
                                ) : (
                                    <>
                                        <LogOut size={18} />
                                        <span>Sign Out</span>
                                    </>
                                )}
                            </button>
                        </li>

                    </ul>
                </div>

            </div>
        </header>
    );
}

export default TopMenu;
