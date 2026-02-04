import React from "react";
import { useForm, Link } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";

export default function Edit({ plan, vendors }) {
    const { data, setData, put, processing, errors } = useForm({
        vendor_id: plan?.vendor_id || "",
        name: plan?.name || "",
        price: plan?.price || "",
        duration: plan?.duration || "",
        duration_unit: plan?.duration_unit || "month",
        description: plan?.description || "",
        features: Array.isArray(plan?.features) ? plan.features : [""],
    });

    const submit = (e) => {
        e.preventDefault();
        put(route("admin.plans.update", plan.id));
    };

    const updateFeature = (index, value) => {
        const updated = [...data.features];
        updated[index] = value;
        setData("features", updated);
    };

    const addFeature = () => {
        setData("features", [...data.features, ""]);
    };

    const removeFeature = (index) => {
        setData(
            "features",
            data.features.filter((_, i) => i !== index),
        );
    };

    return (
        <AdminLayout title="Edit Subscription Plan">
            <form
                onSubmit={submit}
                className="bg-white p-6 sm:p-8 rounded-lg shadow max-w-3xl mx-auto space-y-6"
            >
                {/* Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Select Vendor
                        </label>
                        <select
                            className="w-full border px-4 py-2 rounded-lg"
                            value={data.vendor_id}
                            onChange={(e) =>
                                setData("vendor_id", e.target.value)
                            }
                        >
                            {vendors.map((vendor) => (
                                <option key={vendor.id} value={vendor.id}>
                                    {vendor.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                {/* Name & Price */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Plan Name
                        </label>
                        <input
                            className="w-full border px-4 py-2 rounded focus:ring-2 focus:ring-indigo-500"
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Price
                        </label>
                        <input
                            type="number"
                            className="w-full border px-4 py-2 rounded focus:ring-2 focus:ring-indigo-500"
                            value={data.price}
                            onChange={(e) => setData("price", e.target.value)}
                        />
                        {errors.price && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.price}
                            </p>
                        )}
                    </div>
                </div>

                {/* Duration */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Duration
                        </label>
                        <input
                            type="number"
                            className="w-full border px-4 py-2 rounded focus:ring-2 focus:ring-indigo-500"
                            value={data.duration}
                            onChange={(e) =>
                                setData("duration", e.target.value)
                            }
                        />
                        {errors.duration && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.duration}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Duration Unit
                        </label>
                        <select
                            className="w-full border px-4 py-2 rounded focus:ring-2 focus:ring-indigo-500"
                            value={data.duration_unit}
                            onChange={(e) =>
                                setData("duration_unit", e.target.value)
                            }
                        >
                            <option value="day">Day</option>
                            <option value="month">Month</option>
                            <option value="year">Year</option>
                        </select>
                    </div>
                </div>

                <div className="w-full">
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Description
                        </label>
                        <textarea
                            className="w-full border px-4 py-2 rounded-lg"
                            value={data.description}
                            onChange={(e) =>
                                setData("description", e.target.value)
                            }
                            placeholder="Description"
                        />
                        {errors.description && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.description}
                            </p>
                        )}
                    </div>
                </div>
                {/* Features */}
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Features
                    </label>

                    <div className="space-y-3">
                        {data.features.map((feature, index) => (
                            <div
                                key={index}
                                className="flex flex-col sm:flex-row gap-2"
                            >
                                <input
                                    className="flex-1 border px-4 py-2 rounded focus:ring-2 focus:ring-indigo-500"
                                    value={feature}
                                    onChange={(e) =>
                                        updateFeature(index, e.target.value)
                                    }
                                />

                                {data.features.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeFeature(index)}
                                        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                                    >
                                        ✕
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={addFeature}
                        className="mt-3 text-indigo-600 hover:underline"
                    >
                        + Add Feature
                    </button>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
                    <Link
                        href={route("admin.plans")}
                        className="px-4 py-2 bg-gray-200 rounded text-center hover:bg-gray-300"
                    >
                        Cancel
                    </Link>

                    <button
                        disabled={processing}
                        className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
                    >
                        Update
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}
