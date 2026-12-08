import React, { useState } from "react";
import { AiFillHome } from "react-icons/ai";
import { FaBook, FaBookReader, FaCashRegister, FaUndoAlt, FaUserFriends } from "react-icons/fa";
import { FaHandshakeSimple, FaUser } from "react-icons/fa6";
import { GoChevronDown, GoReport } from "react-icons/go";
import { IoBagHandle } from "react-icons/io5";
import { MdCategory } from "react-icons/md";
import { PiPackageFill } from "react-icons/pi";
import { TbActivityHeartbeat, TbReportAnalytics } from "react-icons/tb";
import { NavLink } from "react-router-dom";

function Sidebar(props) {
    const { isShowSidebar } = props;

  

    const menuClass = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 w-full rounded-lg text-sm transition-all duration-200 ${
            isActive
                ? "bg-blue-50 text-blue-600 font-semibold"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
        }`;

    const subMenuClass = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-2.5 w-full rounded-lg text-sm transition-all duration-200 ${
            isActive
                ? "bg-blue-50 text-blue-600 font-medium"
                : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
        }`;

    return (
        <div
            className={`${
                isShowSidebar
                    ? "w-60 translate-x-0"
                    : "w-60 -translate-x-full lg:w-0"
            } z-30 fixed top-0 left-0 min-h-screen overflow-hidden bg-white border-r border-slate-200 transition-all duration-300`}
        >
            <div className="h-20 flex items-center px-6 border-b border-slate-100">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
                        <img
                            src="img/logo.png"
                            alt="Book Hub"
                            className="w-8 h-8 object-contain"
                        />
                    </div>

                    <div>
                        <h1 className="text-lg font-bold text-slate-800">
                            CH-Lib
                        </h1>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wider">
                            Library System
                        </p>
                    </div>
                </div>
            </div>

            <div className="px-3 py-6 overflow-y-auto h-[calc(100vh-80px)]">

                <p className="px-4 mb-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Overview
                </p>

                <ul className="space-y-1">
                    <li>
                        <NavLink to="/" className={menuClass}>
                            <AiFillHome className="text-lg" />
                            <span>Home</span>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/member" className={menuClass}>
                            <FaUserFriends className="text-lg" />
                            <span>Member</span>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/category" className={menuClass}>
                            <MdCategory className="text-lg" />
                            <span>Category</span>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/book" className={menuClass}>
                            <FaBook className="text-lg" />
                            <span>Book</span>
                        </NavLink>
                    </li>
                </ul>

                <div className="my-6 border-t border-slate-100" />

                <p className="px-4 mb-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Library
                </p>

                <ul className="space-y-1">
                    <li>
                        <NavLink to="/borrowing" className={menuClass}>
                            <FaBookReader className="text-lg" />
                            <span>Borrowing</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/return" className={menuClass}>
                            <FaUndoAlt  className="text-lg" />
                            <span>Return</span>
                        </NavLink>
                    </li>
                </ul>

                <p className="px-4 mt-6 mb-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Reports
                </p>

                <ul className="space-y-1">
                    <li>
                        <NavLink to="/report" className={menuClass}>
                            <TbReportAnalytics className="text-lg" />
                            <span>Report</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/user" className={menuClass}>
                            <FaUser className="text-lg" />
                            <span>User</span>
                        </NavLink>
                    </li>
                </ul>
            </div>
        </div>
    );
}

export default Sidebar;

