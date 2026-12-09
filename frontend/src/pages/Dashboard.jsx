
import {
    FaBook,
    FaExchangeAlt,
    FaMoneyBillWave,
    FaUsers
} from "react-icons/fa";

import { useCurrent } from "../hooks/auth/useCurrent";
import { useGeneralReport } from "../hooks/useGeneralReport";
import BorrowingChart from "../components/BorrowingChart";
import {
    BookOpen,
    Users,
    ArrowLeftRight,
    Wallet,
    Library,
    Clock,
    RotateCcw,
    AlertCircle,
    Activity,
    TrendingUp
} from "lucide-react";

const formatDate = (value) => {
    if (!value) return "-";

    return new Date(value).toLocaleString([], {
        dateStyle: "medium",
        timeStyle: "short",
    });
};

function Dashboard() {
    const { data: user } = useCurrent();
    const { data: report, isLoading } = useGeneralReport();

    const reportData = report || {};
    const recentBorrowed = reportData.lastFiveBorrowed || [];

    const stats = [
        {
            title: "Total Books",
            value: reportData.totalBooks ?? 0,
            description: "Books in library",
            icon: <BookOpen size={23} />,
            color: "from-violet-500 to-purple-700",
            light: "bg-violet-50",
            text: "text-violet-600",
        },
        {
            title: "Total Copies",
            value: reportData.totalCopies ?? 0,
            description: "Available book copies",
            icon: <Library size={23} />,
            color: "from-indigo-500 to-blue-600",
            light: "bg-indigo-50",
            text: "text-indigo-600",
        },
        {
            title: "Total Members",
            value: reportData.totalMembers ?? 0,
            description: "Registered members",
            icon: <Users size={23} />,
            color: "from-fuchsia-500 to-purple-600",
            light: "bg-fuchsia-50",
            text: "text-fuchsia-600",
        },
        {
            title: "Borrowed Books",
            value: reportData.borrowedBooks ?? 0,
            description: "Currently borrowed",
            icon: <ArrowLeftRight size={23} />,
            color: "from-blue-500 to-indigo-600",
            light: "bg-blue-50",
            text: "text-blue-600",
        },
        {
            title: "Monthly Fine",
            value: `$${reportData.totalMonthlyFine ?? 0}`,
            description: "Fines collected this month",
            icon: <Wallet size={23} />,
            color: "from-emerald-500 to-teal-600",
            light: "bg-emerald-50",
            text: "text-emerald-600",
        },
    ];

    return (
        <div className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">

            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div>
                    <div className="mb-2 flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-violet-600" />
                        <p className="text-xs font-bold uppercase tracking-[2px] text-violet-600">
                            Library Overview
                        </p>
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-[#211d45] sm:text-3xl">
                        Welcome back, {user?.username || "User"}
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Here's what's happening in your library today.
                    </p>
                </div>

                <div className="flex items-center gap-2 self-start rounded-xl border border-violet-100 bg-white px-4 py-3 shadow-sm sm:self-auto">
                    <Clock size={17} className="text-violet-600" />
                    <span className="text-xs font-semibold text-[#38247c]">
                        Library Dashboard
                    </span>
                </div>

            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">

                {stats.map((stat, index) => (
                    <div
                        key={stat.title}
                        className="group relative overflow-hidden rounded-2xl border border-violet-100/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-900/5"
                    >
                        <div className="absolute -right-7 -top-7 h-24 w-24 rounded-full bg-violet-50 transition-transform duration-300 group-hover:scale-150" />

                        <div className="relative flex items-start justify-between">
                            <div>
                                <p className="text-xs font-semibold text-slate-500">
                                    {stat.title}
                                </p>

                                <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#211d45]">
                                    {isLoading ? "..." : stat.value}
                                </h2>

                                <p className="mt-2 text-[11px] text-slate-400">
                                    {stat.description}
                                </p>
                            </div>

                            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-lg shadow-violet-500/15 transition-transform duration-300 group-hover:scale-110`}>
                                {stat.icon}
                            </div>
                        </div>

                        <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-slate-100">
                            <div className={`h-full rounded-full bg-gradient-to-r ${stat.color}`} style={{ width: `${85 - index * 10}%` }} />
                        </div>
                    </div>
                ))}

            </div>

            <div className="mt-7 grid grid-cols-1 gap-5 xl:grid-cols-3">

                <div className="rounded-2xl border border-violet-100/80 bg-white p-5 shadow-sm xl:col-span-2">

                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <div className="flex items-center gap-2">
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                                    <TrendingUp size={19} />
                                </div>

                                <h2 className="text-base font-bold text-[#211d45]">
                                    Borrowing Overview
                                </h2>
                            </div>

                            <p className="ml-11 mt-1 text-xs text-slate-400">
                                Library borrowing activity
                            </p>
                        </div>

                        <div className="hidden items-center gap-2 rounded-lg bg-violet-50 px-3 py-2 sm:flex">
                            <Activity size={15} className="text-violet-600" />
                            <span className="text-xs font-semibold text-violet-700">
                                Activity
                            </span>
                        </div>
                    </div>

                    <BorrowingChart />

                </div>

                <div className="rounded-2xl border border-violet-100/80 bg-white p-5 shadow-sm">

                    <div className="mb-5 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 text-white shadow-md shadow-purple-500/20">
                            <Activity size={20} />
                        </div>

                        <div>
                            <h2 className="text-base font-bold text-[#211d45]">
                                Library Summary
                            </h2>

                            <p className="text-xs text-slate-400">
                                Current borrowing status
                            </p>
                        </div>
                    </div>

                    <div className="space-y-1">

                        <Summary
                            label="Borrowed Today"
                            value={reportData.totalBorrowToday ?? 0}
                            icon={<BookOpen size={17} />}
                        />

                        <Summary
                            label="Returned Books"
                            value={reportData.returnedBooks ?? 0}
                            icon={<RotateCcw size={17} />}
                        />

                        <Summary
                            label="Overdue Books"
                            value={reportData.overdueBooks ?? 0}
                            icon={<AlertCircle size={17} />}
                            danger
                        />

                        <Summary
                            label="Total Users"
                            value={reportData.totalUser ?? 0}
                            icon={<Users size={17} />}
                        />

                    </div>

                    <div className="mt-6 overflow-hidden rounded-xl bg-gradient-to-br from-[#38247c] to-violet-700 p-4">
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 text-white">
                                <Library size={17} />
                            </div>

                            <p className="text-xs font-semibold text-white/80">
                                Library Status
                            </p>
                        </div>

                        <p className="mt-3 text-sm font-semibold text-white">
                            Everything is being monitored
                        </p>

                        <p className="mt-1 text-[11px] text-violet-200">
                            Keep your library organized and up to date.
                        </p>
                    </div>

                </div>

            </div>

            <div className="mt-7 overflow-hidden rounded-2xl border border-violet-100/80 bg-white shadow-sm">

                <div className="flex flex-col gap-3 border-b border-violet-100/70 p-5 sm:flex-row sm:items-center sm:justify-between">

                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                            <BookOpen size={20} />
                        </div>

                        <div>
                            <h2 className="text-base font-bold text-[#211d45]">
                                Recent Borrowings
                            </h2>

                            <p className="mt-1 text-xs text-slate-400">
                                Latest library transactions
                            </p>
                        </div>
                    </div>

                    <span className="w-fit rounded-lg bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700">
                        Last 5 Transactions
                    </span>

                </div>

                <div className="overflow-x-auto">

                    <table className="w-full min-w-[750px] text-left">

                        <thead>
                            <tr className="bg-[#faf9ff]">
                                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    Member
                                </th>

                                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    Book
                                </th>

                                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    Status
                                </th>

                                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    Borrowed Date
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {recentBorrowed.length ? (
                                recentBorrowed.map((item) => (
                                    <tr
                                        key={item._id}
                                        className="border-t border-slate-100 transition-colors hover:bg-violet-50/40"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-purple-100 text-sm font-bold uppercase text-violet-700">
                                                    {item.member?.name?.charAt(0)?.toUpperCase() || "?"}
                                                </div>

                                                <span className="text-sm font-semibold text-slate-700">
                                                    {item.member?.name || "-"}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4">
                                            <span className="text-sm font-medium text-slate-600">
                                                {item.book?.title || "-"}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4">
                                            <span
                                                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                                                    item.status === "overdue"
                                                        ? "bg-red-50 text-red-600"
                                                        : "bg-violet-50 text-violet-700"
                                                }`}
                                            >
                                                <span className={`h-1.5 w-1.5 rounded-full ${
                                                    item.status === "overdue"
                                                        ? "bg-red-500"
                                                        : "bg-violet-500"
                                                }`} />
                                                {item.status || "-"}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4 text-xs font-medium text-slate-500">
                                            {formatDate(item.borrowDate)}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan="4"
                                        className="py-14 text-center"
                                    >
                                        <div className="flex flex-col items-center">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-400">
                                                <BookOpen size={23} />
                                            </div>

                                            <p className="mt-3 text-sm font-semibold text-slate-600">
                                                {isLoading
                                                    ? "Loading borrowings..."
                                                    : "No recent borrowings"}
                                            </p>

                                            <p className="mt-1 text-xs text-slate-400">
                                                Recent transactions will appear here.
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>

                </div>

                <div className="border-t border-slate-100 bg-[#faf9ff] px-6 py-3">
                    <p className="text-[11px] text-slate-400">
                        Showing the latest 5 borrowing transactions
                    </p>
                </div>

            </div>

        </div>
    );
}

function Summary({ label, value, icon, danger = false }) {
    return (
        <div className="flex items-center justify-between border-b border-slate-100 py-4 last:border-none">

            <div className="flex items-center gap-3">
                <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                    danger
                        ? "bg-red-50 text-red-500"
                        : "bg-violet-50 text-violet-600"
                }`}>
                    {icon}
                </div>

                <span className="text-sm font-medium text-slate-500">
                    {label}
                </span>
            </div>

            <span className={`text-lg font-bold ${
                danger ? "text-red-500" : "text-[#211d45]"
            }`}>
                {value}
            </span>

        </div>
    );
}

export default Dashboard;
