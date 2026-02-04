import React from "react";
import { useForm, Link } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";

export default function Create() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
        description: "",
        logo_url: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("admin.vendors.store"), {
            onSuccess: () => reset(),
        });
    };

    return (
        <AdminLayout title="Add User">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
                <h1 className="text-xl sm:text-2xl font-bold">
                    Add New Vendor
                </h1>

                <Link
                    href={route("admin.vendors")}
                    className="w-full sm:w-auto text-center px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg"
                >
                    Back to Vendors
                </Link>
            </div>

            {/* Form Wrapper */}
            <div className="bg-white shadow rounded-lg p-4 sm:p-6 max-w-3xl mx-auto">
                <form onSubmit={submit} className="space-y-5">
                    {/* Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Name
                        </label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                            className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-indigo-500"
                            placeholder="Enter full name"
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData("email", e.target.value)}
                            className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-indigo-500"
                            placeholder="Enter email address"
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    {/* Passwords (responsive grid) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Password
                            </label>
                            <input
                                type="password"
                                value={data.password}
                                onChange={(e) =>
                                    setData("password", e.target.value)
                                }
                                className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-indigo-500"
                                placeholder="Enter password"
                            />
                            {errors.password && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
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
                                className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-indigo-500"
                                placeholder="Confirm password"
                            />
                            {errors.password_confirmation && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.password_confirmation}
                                </p>
                            )}
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Description
                            </label>
                            <input
                                type="text"
                                value={data.description}
                                onChange={(e) =>
                                    setData("description", e.target.value)
                                }
                                className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-indigo-500"
                                placeholder="Enter description"
                            />
                            {errors.description && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.description}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Logo URL
                            </label>
                            <input
                                type="url"
                                value={data.logo_url}
                                onChange={(e) =>
                                    setData("logo_url", e.target.value)
                                }
                                className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-indigo-500"
                                placeholder="Enter logo URL"
                            />
                            {errors.logo_url && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.logo_url}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-4">
                        <Link
                            href={route("admin.vendors")}
                            className="w-full sm:w-auto text-center px-6 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full sm:w-auto px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg disabled:opacity-50"
                        >
                            {processing ? "Saving..." : "Create"}
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
