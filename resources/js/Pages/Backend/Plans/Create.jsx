import React from "react";
import { useForm, Link } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";

export default function Create({ vendors }) {
    const { data, setData, post, processing, errors } = useForm({
        vendor_id: "",
        name: "",
        price: "",
        duration: "",
        duration_unit: "month",
        features: [""],
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("admin.plans.store"));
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
        <AdminLayout title="Add Subscription Plan">
            {" "}
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
                <h1 className="text-xl sm:text-2xl font-bold">
                    Add New Subscription Plan
                </h1>

                <Link
                    href={route("admin.plans")}
                    className="w-full sm:w-auto text-center px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg"
                >
                    Back to Subscription Plans
                </Link>
            </div>
            <form
                onSubmit={submit}
                className="bg-white p-4 sm:p-6 rounded-lg shadow max-w-3xl mx-auto space-y-5"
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Plan Name
                        </label>
                        <input
                            className="w-full border px-4 py-2 rounded-lg"
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                            placeholder="Basic / Premium"
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    {/* Price */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Price
                        </label>
                        <input
                            type="number"
                            className="w-full border px-4 py-2 rounded-lg"
                            value={data.price}
                            onChange={(e) => setData("price", e.target.value)}
                            placeholder="1000"
                        />
                        {errors.price && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.price}
                            </p>
                        )}
                    </div>
                </div>

                {/* Duration */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Duration
                        </label>
                        <input
                            type="number"
                            className="w-full border px-4 py-2 rounded-lg"
                            value={data.duration}
                            onChange={(e) =>
                                setData("duration", e.target.value)
                            }
                            placeholder="30"
                        />
                        {errors.duration && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.duration}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Unit
                        </label>
                        <select
                            className="w-full border px-4 py-2 rounded-lg"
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

                    <div className="space-y-2">
                        {data.features.map((feature, index) => (
                            <div
                                key={index}
                                className="flex gap-2 items-center"
                            >
                                <input
                                    className="flex-1 border px-4 py-2 rounded-lg"
                                    value={feature}
                                    onChange={(e) =>
                                        updateFeature(index, e.target.value)
                                    }
                                    placeholder="Feature description"
                                />

                                {data.features.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeFeature(index)}
                                        className="px-3 py-2 bg-red-500 text-white rounded-lg"
                                    >
                                        ✕
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>

                    {errors.features && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.features}
                        </p>
                    )}

                    <button
                        type="button"
                        onClick={addFeature}
                        className="mt-2 text-indigo-600 font-medium"
                    >
                        + Add Feature
                    </button>
                </div>

                {/* Actions */}
                <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-4">
                    <Link
                        href={route("admin.plans")}
                        className="px-4 py-2 bg-gray-200 rounded-lg text-center"
                    >
                        Cancel
                    </Link>

                    <button
                        disabled={processing}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg disabled:opacity-50"
                    >
                        {processing ? "Saving..." : "Save"}
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}
