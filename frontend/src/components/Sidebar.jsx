
import React from "react";
import { NavLink } from "react-router-dom";
import { AiFillHome } from "react-icons/ai";
import {
    FaBook,
    FaBookReader,
    FaUndoAlt,
    FaUserFriends,
    FaUser
} from "react-icons/fa";
import { MdCategory } from "react-icons/md";
import { TbReportAnalytics } from "react-icons/tb";
import { IoLibrary } from "react-icons/io5";

function Sidebar(props) {
    const { isShowSidebar, onNavigate } = props;

    const menuClass = ({ isActive }) =>
        `group flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm transition-all duration-200 ${
            isActive
                ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold shadow-lg shadow-purple-900/30"
                : "text-indigo-100/70 hover:bg-white/10 hover:text-white"
        }`;

    const subMenuClass = ({ isActive }) =>
        `group flex items-center gap-3 px-4 py-2.5 w-full rounded-xl text-sm transition-all duration-200 ${
            isActive
                ? "bg-white/10 text-white font-medium"
                : "text-indigo-100/60 hover:bg-white/10 hover:text-white"
        }`;

    return (
        <aside
            className={`fixed top-0 left-0 z-40 h-screen w-64 bg-gradient-to-b from-[#17152f] via-[#211d45] to-[#17152f] border-r border-white/5 transition-all duration-300 overflow-hidden ${
                isShowSidebar
                    ? "translate-x-0"
                    : "-translate-x-full lg:w-0 lg:-translate-x-full"
            }`}
        >
            <div className="h-20 flex items-center px-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow-lg shadow-purple-500/20">
                        <IoLibrary className="text-2xl text-white" />
                    </div>

                    <div>
                        <h1 className="text-lg font-bold text-white tracking-wide">
                            CH-Lib
                        </h1>
                        <p className="text-[10px] text-indigo-200/60 uppercase tracking-widest">
                            Library Management
                        </p>
                    </div>
                </div>
            </div>

            <div className="px-4 py-7 overflow-y-auto h-[calc(100vh-80px)] flex flex-col">

                <p className="px-3 mb-3 text-[10px] font-bold text-indigo-200/40 uppercase tracking-[2px]">
                    Overview
                </p>

                <ul className="space-y-2">
                    <li>
                        <NavLink to="/" end className={menuClass} onClick={onNavigate}>
                            <AiFillHome className="text-xl" />
                            <span>Dashboard</span>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/member" className={menuClass} onClick={onNavigate}>
                            <FaUserFriends className="text-lg" />
                            <span>Members</span>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/category" className={menuClass} onClick={onNavigate}>
                            <MdCategory className="text-xl" />
                            <span>Categories</span>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/book" className={menuClass} onClick={onNavigate}>
                            <FaBook className="text-lg" />
                            <span>Books</span>
                        </NavLink>
                    </li>
                </ul>

                <div className="my-7 border-t border-white/10" />

                <p className="px-3 mb-3 text-[10px] font-bold text-indigo-200/40 uppercase tracking-[2px]">
                    Library
                </p>

                <ul className="space-y-2">
                    <li>
                        <NavLink to="/borrowing" className={menuClass} onClick={onNavigate}>
                            <FaBookReader className="text-lg" />
                            <span>Borrowing</span>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/return" className={menuClass} onClick={onNavigate}>
                            <FaUndoAlt className="text-lg" />
                            <span>Return Books</span>
                        </NavLink>
                    </li>
                </ul>

                <div className="my-7 border-t border-white/10" />

                <p className="px-3 mb-3 text-[10px] font-bold text-indigo-200/40 uppercase tracking-[2px]">
                    Management
                </p>

                <ul className="space-y-2">
                    <li>
                        <NavLink to="/report" className={menuClass} onClick={onNavigate}>
                            <TbReportAnalytics className="text-xl" />
                            <span>Reports</span>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/user" className={menuClass} onClick={onNavigate}>
                            <FaUser className="text-lg" />
                            <span>Users</span>
                        </NavLink>
                    </li>
                </ul>

                <div className="mt-auto pt-8">
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600/30 to-purple-900/40 border border-white/10 p-4">
                        <div className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-purple-500/20 blur-2xl" />

                        <div className="relative">
                            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-3">
                                <IoLibrary className="text-2xl text-violet-300" />
                            </div>

                            <h3 className="text-sm font-semibold text-white">
                                Digital Library
                            </h3>

                            <p className="text-xs text-indigo-200/60 mt-1">
                                Read • Borrow • Learn
                            </p>

                            <div className="mt-4 h-1 w-full rounded-full bg-white/10">
                                <div className="h-1 w-2/3 rounded-full bg-gradient-to-r from-violet-400 to-purple-400" />
                            </div>
                        </div>
                    </div>

                    <p className="text-center text-[10px] text-indigo-200/30 mt-5">
                        CH-Lib © 2026
                    </p>
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;
