import React, { useState } from "react";
import { usePage, router } from "@inertiajs/react";
import AppLayout from "@/Layouts/AppLayout";
import Sidebar from "@/Components/Frontend/Sidebar";
import { FiMenu } from "react-icons/fi";
import { toast } from "react-hot-toast";

export default function Profile() {
    const { auth } = usePage().props;
    const vendor = auth?.user;

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [form, setForm] = useState({
        name: vendor?.name || "",
        email: vendor?.email || "",
        description: vendor?.description || "",
        logo_url: vendor?.logo_url || "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const submit = (e) => {
        e.preventDefault();
        router.post(
            route("vendors.profile.update"),
            {
                ...form,
            },
            {
                onSuccess: () => toast.success("Profile updated successfully!"),
            },
        );
    };

    return (
        <AppLayout>
            <div className="flex h-screen bg-gray-100 overflow-hidden pt-16">
                {/* Sidebar */}
                <Sidebar
                    sidebarOpen={sidebarOpen}
                    setSidebarOpen={setSidebarOpen}
                    vendor={vendor}
                />

                {sidebarOpen && (
                    <div
                        className="fixed inset-0 bg-black/30 z-20 md:hidden"
                        onClick={() => setSidebarOpen(false)}
                    ></div>
                )}

                {/* Main */}
                <main className="flex-1 p-6 overflow-auto">
                    {/* Top bar for mobile */}
                    <div className="flex items-center justify-between mb-6 md:hidden">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="text-gray-700 text-2xl"
                        >
                            <FiMenu />
                        </button>
                        <h1 className="text-xl font-bold">Profile</h1>
                        <div></div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Left: Vendor Info */}
                        <div className="bg-white shadow rounded-xl p-6 flex flex-col items-center">
                            <div className="w-32 h-32 rounded-full overflow-hidden mb-4">
                                <img
                                    src={
                                        form.logo_url ||
                                        "/images/vendor-placeholder.jpg"
                                    }
                                    alt={vendor.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <h2 className="text-2xl font-bold">
                                {vendor.name}
                            </h2>
                            <p className="text-gray-500 mt-2 text-center">
                                {vendor.description || "No description"}
                            </p>
                            <p className="text-gray-400 mt-1 text-sm">
                                {vendor.email}
                            </p>
                        </div>

                        {/* Right: Edit Form */}
                        <div className="bg-white shadow rounded-xl p-6 lg:col-span-2">
                            <h2 className="text-2xl font-bold mb-4">
                                Edit Profile
                            </h2>
                            <form
                                onSubmit={submit}
                                className="grid grid-cols-1 gap-4"
                            >
                                <input
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Name"
                                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                    required
                                />
                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="Email"
                                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                    required
                                />
                                <textarea
                                    name="description"
                                    value={form.description}
                                    onChange={handleChange}
                                    placeholder="Description"
                                    rows={4}
                                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                />

                                {/* Image URL input */}
                                <input
                                    type="url"
                                    name="logo_url"
                                    value={form.logo_url}
                                    onChange={handleChange}
                                    placeholder="Image URL (Logo)"
                                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                />

                                <button className="mt-4 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold">
                                    Save Changes
                                </button>
                            </form>
                        </div>
                    </div>
                </main>
            </div>
        </AppLayout>
    );
}
