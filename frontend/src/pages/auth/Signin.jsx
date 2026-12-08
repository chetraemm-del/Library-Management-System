import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSignin } from "../../hooks/auth/useSignin";
import toast from "react-hot-toast";
import { Eye, EyeOff, Mail, Lock, BookOpen } from "lucide-react";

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
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-950 via-blue-950 to-blue-800 px-4 py-10 relative overflow-hidden">

            <div className="absolute -top-32 -left-32 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl" />

            <div className="relative w-full max-w-md">

                <form
                    onSubmit={handleSubmit}
                    className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 sm:p-10 border border-white/20"
                >

                    <div className="flex flex-col items-center mb-8">

                        <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 mb-4">
                            <img src="img/logo.png" alt="" />
                        </div>

                        <h1 className="text-3xl font-bold text-slate-800">
                            Welcome Back
                        </h1>

                        <p className="text-sm text-slate-500 mt-2">
                            Sign in to your Library account
                        </p>

                    </div>

                    <div className="mb-5">

                        <label
                            htmlFor="email"
                            className="block text-sm font-semibold text-slate-700 mb-2"
                        >
                            Email
                        </label>

                        <div className="relative">

                            <Mail
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                placeholder="Enter your email"
                                required
                                className="w-full h-12 pl-11 pr-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:bg-white"
                            />

                        </div>

                    </div>

                    <div className="mb-7">

                        <label
                            htmlFor="password"
                            className="block text-sm font-semibold text-slate-700 mb-2"
                        >
                            Password
                        </label>

                        <div className="relative">

                            <Lock
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                placeholder="Enter your password"
                                required
                                minLength={6}
                                className="w-full h-12 pl-11 pr-12 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:bg-white"
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition-colors"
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
                        className="w-full h-12 rounded-xl bg-linear-to-r from-blue-600 to-blue-700 text-white font-semibold shadow-lg shadow-blue-600/20 hover:from-blue-700 hover:to-blue-800 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center"
                    >
                        {isLoading ? (
                            <span className="loading loading-spinner loading-md" />
                        ) : (
                            "Sign In"
                        )}
                    </button>

                    <div className="mt-7 text-center">

                        <div className="flex items-center justify-center gap-2 text-slate-400 text-xs">
                            <div className="h-px w-12 bg-slate-200" />
                            <span>LIBRARY MANAGEMENT SYSTEM</span>
                            <div className="h-px w-12 bg-slate-200" />
                        </div>

                    </div>

                </form>

                <p className="text-center text-white/50 text-xs mt-6">
                    © 2026 Library Management System
                </p>

            </div>
        </div>
    );
}

export default Signin;

