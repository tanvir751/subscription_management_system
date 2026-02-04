import AppLayout from "@/Layouts/AppLayout";
import { useForm, Link } from "@inertiajs/react";

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
        type: "customer",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("register.post"));
    };

    return (
        <AppLayout>
            {/* Main Content */}
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-purple-900 px-4 pt-24">
                <div className="w-full max-w-md bg-black/70 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-8">
                    {/* Title */}
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-extrabold text-white">
                            Create Account
                        </h1>
                        <p className="text-gray-400 text-sm mt-2">
                            Start managing your subscriptions today
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={submit} className="space-y-5">
                        {/* Name */}
                        <div>
                            <label className="text-sm text-gray-300">
                                Full Name
                            </label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) =>
                                    setData("name", e.target.value)
                                }
                                placeholder="John Doe"
                                className="mt-1 w-full px-4 py-3 rounded-lg bg-black/60 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600"
                            />
                            {errors.name && (
                                <p className="text-red-500 text-xs mt-1">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="text-sm text-gray-300">
                                Email Address
                            </label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) =>
                                    setData("email", e.target.value)
                                }
                                placeholder="you@example.com"
                                className="mt-1 w-full px-4 py-3 rounded-lg bg-black/60 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600"
                            />
                            {errors.email && (
                                <p className="text-red-500 text-xs mt-1">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="text-sm text-gray-300">
                                Password
                            </label>
                            <input
                                type="password"
                                value={data.password}
                                onChange={(e) =>
                                    setData("password", e.target.value)
                                }
                                placeholder="••••••••"
                                className="mt-1 w-full px-4 py-3 rounded-lg bg-black/60 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600"
                            />
                            {errors.password && (
                                <p className="text-red-500 text-xs mt-1">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="text-sm text-gray-300">
                                Confirm Password
                            </label>
                            <input
                                type="password"
                                value={data.password_confirmation}
                                onChange={(e) =>
                                    setData(
                                        "password_confirmation",
                                        e.target.value,
                                    )
                                }
                                placeholder="••••••••"
                                className="mt-1 w-full px-4 py-3 rounded-lg bg-black/60 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600"
                            />
                        </div>
                        <div>
                            <label className="text-sm text-gray-300">
                                Account Type
                            </label>
                            <select
                                value={data.type}
                                onChange={(e) =>
                                    setData("type", e.target.value)
                                }
                                className="mt-1 w-full px-4 py-3 rounded-lg bg-black/60 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-red-600"
                            >
                                <option value="customer">Customer</option>
                                <option value="vendor">Vendor</option>
                            </select>

                            {errors.type && (
                                <p className="text-red-500 text-xs mt-1">
                                    {errors.type}
                                </p>
                            )}
                        </div>
                        {/* Button */}
                        <button
                            disabled={processing}
                            className="w-full bg-red-600 hover:bg-red-700 transition py-3 rounded-lg font-semibold text-white disabled:opacity-50"
                        >
                            {processing ? "Creating account..." : "Sign Up"}
                        </button>
                    </form>

                    {/* Footer */}
                    <p className="text-center text-gray-400 text-sm mt-6">
                        Already have an account?{" "}
                        <Link
                            href="/login"
                            className="text-red-500 hover:underline"
                        >
                            Sign in
                        </Link>
                    </p>

                    <p className="text-center text-gray-500 text-xs mt-4">
                        © {new Date().getFullYear()} Subscription Management
                    </p>
                </div>
            </div>
        </AppLayout>
    );
}
