import React, { useState } from "react";
import { usePage, router } from "@inertiajs/react";
import AppLayout from "@/Layouts/AppLayout";
import Sidebar from "@/Components/Frontend/Sidebar";
import { FiMenu, FiPlus, FiTrash2, FiX } from "react-icons/fi";
import { toast } from "react-hot-toast";

export default function Plans() {
    const { auth, plans } = usePage().props;
    const vendor = auth?.user;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const [form, setForm] = useState({
        name: "",
        price: "",
        duration: "",
        duration_unit: "month",
        description: "",
        features: [""],
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const addFeature = () =>
        setForm({ ...form, features: [...form.features, ""] });
    const removeFeature = (index) => {
        const updated = [...form.features];
        updated.splice(index, 1);
        setForm({ ...form, features: updated.length ? updated : [""] });
    };
    const updateFeature = (index, value) => {
        const updated = [...form.features];
        updated[index] = value;
        setForm({ ...form, features: updated });
    };

    const submit = (e) => {
        e.preventDefault();
        router.post(
            route("vendors.plans.store"),
            {
                ...form,
                features: form.features.filter((f) => f.trim() !== ""),
            },
            {
                onSuccess: () => {
                    setForm({
                        name: "",
                        price: "",
                        duration: "",
                        duration_unit: "month",
                        description: "",
                        features: [""],
                    });
                },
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
                        <h1 className="text-xl font-bold">Plans</h1>
                        <div></div>
                    </div>

                    {/* Two-column layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Left: Plans Table */}
                        <div className="bg-white shadow rounded-xl p-6 flex flex-col">
                            <h2 className="text-2xl font-bold mb-4">
                                Plans List
                            </h2>
                            {plans.length ? (
                                <div className="overflow-x-auto overflow-y-auto max-h-[600px]">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50 sticky top-0">
                                            <tr>
                                                <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">
                                                    Name
                                                </th>
                                                <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">
                                                    Price
                                                </th>
                                                <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">
                                                    Duration
                                                </th>
                                                <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">
                                                    Features
                                                </th>
                                                <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">
                                                    Actions
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-200">
                                            {plans.map((plan) => (
                                                <tr key={plan.id}>
                                                    <td className="px-4 py-2">
                                                        {plan.name}
                                                    </td>
                                                    <td className="px-4 py-2">
                                                        ${plan.price}
                                                    </td>
                                                    <td className="px-4 py-2">
                                                        {plan.duration}{" "}
                                                        {plan.duration_unit}
                                                    </td>
                                                    <td className="px-4 py-2">
                                                        <div className="flex flex-wrap gap-2">
                                                            {plan.features?.map(
                                                                (f, i) => (
                                                                    <span
                                                                        key={i}
                                                                        className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-xs"
                                                                    >
                                                                        {f}
                                                                    </span>
                                                                ),
                                                            )}
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-2">
                                                        <button
                                                            onClick={() =>
                                                                router.get(
                                                                    route(
                                                                        "vendors.plans.delete",
                                                                        plan.id,
                                                                    ),
                                                                )
                                                            }
                                                            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg"
                                                        >
                                                            <FiTrash2 />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <p className="text-gray-500 text-center py-6">
                                    No plans created yet.
                                </p>
                            )}
                        </div>

                        {/* Right: Create Plan Form */}
                        <div className="bg-white shadow rounded-xl p-6 flex flex-col">
                            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                <FiPlus /> Create Plan
                            </h2>
                            <form
                                onSubmit={submit}
                                className="grid grid-cols-1 gap-4"
                            >
                                <input
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Plan Name"
                                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                    required
                                />
                                <input
                                    type="number"
                                    name="price"
                                    value={form.price}
                                    onChange={handleChange}
                                    placeholder="Price"
                                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                    required
                                />
                                <div className="flex gap-2">
                                    <input
                                        type="number"
                                        name="duration"
                                        value={form.duration}
                                        onChange={handleChange}
                                        placeholder="Duration"
                                        className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                        required
                                    />
                                    <select
                                        name="duration_unit"
                                        value={form.duration_unit}
                                        onChange={handleChange}
                                        className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                    >
                                        <option value="day">Day</option>
                                        <option value="month">Month</option>
                                        <option value="year">Year</option>
                                    </select>
                                </div>
                                <textarea
                                    name="description"
                                    value={form.description}
                                    onChange={handleChange}
                                    placeholder="Description"
                                    rows={3}
                                    className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                />

                                {/* Dynamic Features */}
                                <div>
                                    <label className="font-semibold text-gray-700 mb-2 block">
                                        Features
                                    </label>
                                    <div className="space-y-2">
                                        {form.features.map((feature, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center gap-2"
                                            >
                                                <input
                                                    value={feature}
                                                    onChange={(e) =>
                                                        updateFeature(
                                                            index,
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder={`Feature ${index + 1}`}
                                                    className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        removeFeature(index)
                                                    }
                                                    className="text-red-600 hover:text-red-800"
                                                >
                                                    <FiX />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={addFeature}
                                        className="mt-2 text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1"
                                    >
                                        <FiPlus /> Add Feature
                                    </button>
                                </div>

                                <button className="mt-4 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold">
                                    Save Plan
                                </button>
                            </form>
                        </div>
                    </div>
                </main>
            </div>
        </AppLayout>
    );
}
