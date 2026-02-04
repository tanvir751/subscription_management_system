import AppLayout from "@/Layouts/AppLayout";
import { useForm, Link } from "@inertiajs/react";

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: "",
        password: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("login.post"));
    };

    return (
        <AppLayout>
            {/* Main Content */}
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-purple-900 px-4 pt-24">
                <div className="w-full max-w-md bg-black/70 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-8">
                    {/* Logo / Title */}
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-extrabold text-white">
                            Login
                        </h1>
                        <p className="text-gray-400 text-sm mt-2">
                            Manage your subscriptions with ease
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={submit} className="space-y-5">
                        {/* Email */}
                        <div>
                            <label className="text-sm text-gray-300">
                                Email address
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

                        {/* Actions */}
                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 text-gray-400">
                                <input
                                    type="checkbox"
                                    className="rounded bg-black border-gray-600 text-red-600 focus:ring-red-600"
                                />
                                Remember me
                            </label>

                            <Link
                                href="/forgot-password"
                                className="text-red-500 hover:underline"
                            >
                                Forgot password?
                            </Link>
                        </div>

                        {/* Button */}
                        <button
                            disabled={processing}
                            className="w-full bg-red-600 hover:bg-red-700 transition py-3 rounded-lg font-semibold text-white disabled:opacity-50"
                        >
                            {processing ? "Signing in..." : "Sign In"}
                        </button>
                    </form>

                    {/* Footer */}
                    <p className="text-center text-gray-500 text-sm mt-6">
                        Don't have an account?{" "}
                        <Link
                            href="/register"
                            className="text-red-500 hover:underline"
                        >
                            Sign up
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
