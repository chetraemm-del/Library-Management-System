
import { useState } from "react";
import toast from "react-hot-toast";
import {
    ArrowLeft,
    UserPlus,
    UserRound,
    Mail,
    Phone,
    MapPin,
    ShieldCheck,
    Save,
    X,
    BookOpen,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCollection } from "../../hooks/useCollection";

function CreateMember() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");
    const [status, setStatus] = useState("active");

    const { create, isLoading } = useCollection("member");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = {
            name,
            phone,
            email,
            address,
            status,
        };

        const res = await create(data);

        if (res) {
            toast.success("Member created successfully!");
            navigate("/member");
        }
    };

    return (
        <div className="min-h-screen w-full bg-[#f8f7fc] p-4 sm:p-6 lg:p-8">

            <div className="mx-auto max-w-5xl">

                <div className="mb-7 flex items-center gap-4">

                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-100 bg-white text-slate-500 shadow-sm transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700"
                    >
                        <ArrowLeft size={19} />
                    </button>

                    <div>
                        <div className="mb-1 flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />
                            <p className="text-[11px] font-bold uppercase tracking-[2px] text-violet-600">
                                Library Management
                            </p>
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight text-[#211d45] sm:text-3xl">
                            Add New Member
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            Register a new member to your library.
                        </p>
                    </div>

                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

                    <div className="relative hidden overflow-hidden rounded-2xl bg-gradient-to-br from-[#30206f] via-violet-800 to-purple-600 p-6 text-white shadow-xl shadow-violet-900/10 lg:block lg:col-span-1">

                        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border-[25px] border-white/5" />

                        <div className="absolute -bottom-20 -left-16 h-52 w-52 rounded-full border-[30px] border-white/5" />

                        <div className="relative z-10">

                            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm">
                                <BookOpen size={28} />
                            </div>

                            <h2 className="text-2xl font-bold leading-snug">
                                Welcome to
                                <br />
                                CH-Lib
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-violet-100">
                                Add new members and make your library management more organized and efficient.
                            </p>

                            <div className="my-8 h-px bg-white/20" />

                            <div className="space-y-5">

                                <div className="flex items-start gap-3">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10">
                                        <UserRound size={17} />
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold">
                                            Member Information
                                        </p>

                                        <p className="mt-1 text-xs leading-5 text-violet-200">
                                            Keep member details accurate and up to date.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10">
                                        <ShieldCheck size={17} />
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold">
                                            Account Status
                                        </p>

                                        <p className="mt-1 text-xs leading-5 text-violet-200">
                                            Control whether a member is active or inactive.
                                        </p>
                                    </div>
                                </div>

                            </div>

                            <div className="mt-10 rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                                <p className="text-xs font-medium text-violet-200">
                                    LIBRARY SYSTEM
                                </p>

                                <p className="mt-1 text-sm font-semibold">
                                    Better organization, better service.
                                </p>
                            </div>

                        </div>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-sm lg:col-span-2">

                        <div className="flex items-center gap-3 border-b border-violet-100 px-5 py-5 sm:px-7">

                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                                <UserPlus size={21} />
                            </div>

                            <div>
                                <h2 className="font-bold text-[#211d45]">
                                    Member Details
                                </h2>

                                <p className="mt-1 text-xs text-slate-400">
                                    Please complete all required fields.
                                </p>
                            </div>

                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="space-y-6 p-5 sm:p-7">

                                <div>
                                    <div className="mb-4 flex items-center gap-2">
                                        <span className="h-5 w-1 rounded-full bg-violet-600" />

                                        <h3 className="text-sm font-bold text-[#211d45]">
                                            Personal Information
                                        </h3>
                                    </div>

                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                        <div>
                                            <label
                                                htmlFor="name"
                                                className="mb-2 block text-sm font-semibold text-slate-600"
                                            >
                                                Full Name <span className="text-red-500">*</span>
                                            </label>

                                            <div className="relative">
                                                <UserRound
                                                    size={17}
                                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                                />

                                                <input
                                                    id="name"
                                                    type="text"
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    placeholder="Enter full name"
                                                    required
                                                    className="h-12 w-full rounded-xl border border-violet-100 bg-[#faf9ff] pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="email"
                                                className="mb-2 block text-sm font-semibold text-slate-600"
                                            >
                                                Email Address <span className="text-red-500">*</span>
                                            </label>

                                            <div className="relative">
                                                <Mail
                                                    size={17}
                                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                                />

                                                <input
                                                    id="email"
                                                    type="email"
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    placeholder="example@email.com"
                                                    required
                                                    className="h-12 w-full rounded-xl border border-violet-100 bg-[#faf9ff] pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="phone"
                                                className="mb-2 block text-sm font-semibold text-slate-600"
                                            >
                                                Phone Number <span className="text-red-500">*</span>
                                            </label>

                                            <div className="relative">
                                                <Phone
                                                    size={17}
                                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                                />

                                                <input
                                                    id="phone"
                                                    type="tel"
                                                    value={phone}
                                                    onChange={(e) => setPhone(e.target.value)}
                                                    placeholder="Enter phone number"
                                                    required
                                                    className="h-12 w-full rounded-xl border border-violet-100 bg-[#faf9ff] pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="status"
                                                className="mb-2 block text-sm font-semibold text-slate-600"
                                            >
                                                Member Status
                                            </label>

                                            <div className="relative">
                                                <ShieldCheck
                                                    size={17}
                                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                                />

                                                <select
                                                    id="status"
                                                    value={status}
                                                    onChange={(e) => setStatus(e.target.value)}
                                                    className="h-12 w-full appearance-none rounded-xl border border-violet-100 bg-[#faf9ff] pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                                                >
                                                    <option value="active">Active</option>
                                                    <option value="inactive">Inactive</option>
                                                </select>
                                            </div>
                                        </div>

                                    </div>
                                </div>

                                <div className="border-t border-violet-100 pt-6">

                                    <div className="mb-4 flex items-center gap-2">
                                        <span className="h-5 w-1 rounded-full bg-violet-600" />

                                        <h3 className="text-sm font-bold text-[#211d45]">
                                            Contact Information
                                        </h3>
                                    </div>

                                    <label
                                        htmlFor="address"
                                        className="mb-2 block text-sm font-semibold text-slate-600"
                                    >
                                        Home Address <span className="text-red-500">*</span>
                                    </label>

                                    <div className="relative">
                                        <MapPin
                                            size={17}
                                            className="absolute left-3.5 top-4 text-slate-400"
                                        />

                                        <textarea
                                            id="address"
                                            value={address}
                                            onChange={(e) => setAddress(e.target.value)}
                                            placeholder="Enter member's full address"
                                            rows={4}
                                            required
                                            className="w-full resize-none rounded-xl border border-violet-100 bg-[#faf9ff] py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                                        />
                                    </div>

                                </div>

                            </div>

                            <div className="flex flex-col-reverse gap-3 border-t border-violet-100 bg-[#faf9ff] px-5 py-5 sm:flex-row sm:justify-end sm:px-7">

                                <button
                                    type="button"
                                    onClick={() => navigate(-1)}
                                    disabled={isLoading}
                                    className="flex h-11 items-center justify-center gap-2 rounded-xl border border-violet-100 bg-white px-5 text-sm font-semibold text-slate-600 transition hover:bg-violet-50 hover:text-violet-700 disabled:opacity-50"
                                >
                                    <X size={17} />
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 px-6 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                                >
                                    {isLoading ? (
                                        <span className="loading loading-spinner loading-sm" />
                                    ) : (
                                        <>
                                            <Save size={17} />
                                            Create Member
                                        </>
                                    )}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

                <p className="mt-6 text-center text-xs text-slate-400">
                    CH-Lib · Library Management System © 2026
                </p>

            </div>
        </div>
    );
}

export default CreateMember;
