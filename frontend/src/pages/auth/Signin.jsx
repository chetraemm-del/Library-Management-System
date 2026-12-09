
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSignin } from "../../hooks/auth/useSignin";
import toast from "react-hot-toast";
import {
    Eye,
    EyeOff,
    Mail,
    Lock,
    BookOpen,
    ArrowRight,
    Library,
    Sparkles
} from "lucide-react";

function Signin() {
    const navigate = useNavigate();
    const { isLoading, signin } = useSignin();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const res = await signin(email, password);

        if (res?.success) {
            if (
                res?.result?.role === "admin" ||
                res?.result?.role === "super"
            ) {
                navigate("/");
            } else if (res?.result?.role === "librarian") {
                navigate("/librarian/borrowing");
            } else {
                navigate("/aunthorization");
            }

            toast.success("Sign in successfully!");
        }
    };

    return (
        <div className="min-h-screen bg-[#f5f3ff] flex items-center justify-center p-4 lg:p-8">

            <div className="w-full max-w-6xl min-h-[650px] bg-white rounded-[32px] shadow-2xl shadow-indigo-900/10 overflow-hidden grid grid-cols-1 lg:grid-cols-2">

                <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#211d45] via-[#38247c] to-[#6840e8] p-12">

                    <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full bg-purple-400/20 blur-3xl" />
                    <div className="absolute bottom-0 -left-20 w-96 h-96 rounded-full bg-indigo-400/20 blur-3xl" />

                    <div className="absolute top-24 right-10 w-64 h-64 rounded-full border border-white/10" />
                    <div className="absolute top-36 right-22 w-44 h-44 rounded-full border border-white/10" />

                    <div className="relative z-10 flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-lg flex items-center justify-center border border-white/20">
                            <BookOpen size={27} className="text-white" />
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-white">
                                CH-Lib
                            </h2>
                            <p className="text-xs text-purple-200">
                                Library Management System
                            </p>
                        </div>
                    </div>

                    <div className="relative z-10 my-12">

                        <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-7 backdrop-blur-md">
                            <Sparkles size={30} className="text-purple-200" />
                        </div>

                        <h1 className="text-5xl font-bold text-white leading-tight">
                            Your Library,
                            <br />
                            <span className="text-purple-300">
                                One Place.
                            </span>
                        </h1>

                        <p className="text-purple-100/80 mt-6 text-base leading-7 max-w-md">
                            Manage books, members, borrowing and returns
                            with a smarter and more organized library
                            management experience.
                        </p>

                        <div className="mt-10 flex items-center gap-4">
                            <div className="flex -space-x-3">
                                <div className="w-10 h-10 rounded-full bg-purple-300 border-2 border-[#38247c] flex items-center justify-center text-purple-900">
                                    <BookOpen size={18} />
                                </div>
                                <div className="w-10 h-10 rounded-full bg-indigo-300 border-2 border-[#38247c] flex items-center justify-center text-indigo-900">
                                    <Library size={18} />
                                </div>
                                <div className="w-10 h-10 rounded-full bg-pink-300 border-2 border-[#38247c] flex items-center justify-center text-pink-900">
                                    <Sparkles size={18} />
                                </div>
                            </div>

                            <p className="text-xs text-purple-100/80">
                                Smart Library Management
                            </p>
                        </div>
                    </div>

                    <div className="relative z-10 flex justify-between items-center border-t border-white/15 pt-6">
                        <p className="text-xs text-purple-200/70">
                            © 2026 CH-Lib
                        </p>
                        <p className="text-xs text-purple-200/70">
                            Read • Borrow • Learn
                        </p>
                    </div>
                </div>

                <div className="flex flex-col justify-center px-7 py-12 sm:px-14 lg:px-16">

                    <div className="max-w-md w-full mx-auto">

                        <div className="lg:hidden flex justify-center mb-10">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-800 flex items-center justify-center shadow-lg shadow-purple-500/30">
                                <BookOpen size={32} className="text-white" />
                            </div>
                        </div>

                        <div className="mb-10">
                            <p className="text-sm font-semibold text-violet-600 mb-3 tracking-wide">
                                WELCOME BACK
                            </p>

                            <h1 className="text-3xl sm:text-4xl font-bold text-[#211d45]">
                                Sign in to your account
                            </h1>

                            <p className="text-sm text-slate-500 mt-3">
                                Enter your credentials to access your library dashboard.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="mb-6">
                                <label
                                    htmlFor="email"
                                    className="block text-sm font-semibold text-[#211d45] mb-2"
                                >
                                    Email Address
                                </label>

                                <div className="relative">
                                    <Mail
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-400"
                                    />

                                    <input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="name@example.com"
                                        required
                                        className="w-full h-14 pl-12 pr-4 rounded-2xl border border-slate-200 bg-slate-50/70 text-slate-800 outline-none transition-all focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 focus:bg-white"
                                    />
                                </div>
                            </div>

                            <div className="mb-8">
                                <label
                                    htmlFor="password"
                                    className="block text-sm font-semibold text-[#211d45] mb-2"
                                >
                                    Password
                                </label>

                                <div className="relative">
                                    <Lock
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-400"
                                    />

                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter your password"
                                        required
                                        minLength={6}
                                        className="w-full h-14 pl-12 pr-12 rounded-2xl border border-slate-200 bg-slate-50/70 text-slate-800 outline-none transition-all focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 focus:bg-white"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-violet-600"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={19} />
                                        ) : (
                                            <Eye size={19} />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full h-14 rounded-2xl bg-gradient-to-r from-violet-600 to-purple-700 text-white font-semibold flex items-center justify-center gap-3 shadow-lg shadow-purple-600/20 hover:shadow-xl hover:shadow-purple-600/30 hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {isLoading ? (
                                    <span className="loading loading-spinner loading-md" />
                                ) : (
                                    <>
                                        Sign In
                                        <ArrowRight size={19} />
                                    </>
                                )}
                            </button>

                        </form>

                        <div className="mt-10 flex items-center gap-3">
                            <div className="flex-1 h-px bg-slate-200" />
                            <span className="text-[10px] font-semibold tracking-[2px] text-slate-400">
                                CH-LIBRARY
                            </span>
                            <div className="flex-1 h-px bg-slate-200" />
                        </div>

                        <p className="text-center text-xs text-slate-400 mt-8">
                            Secure access to your Library Management System.
                        </p>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Signin;
