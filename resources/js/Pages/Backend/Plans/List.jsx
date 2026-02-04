import React, { useState } from "react";
import { Link, usePage, router } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";

export default function List() {
    const { plans } = usePage().props;
    const [search, setSearch] = useState("");

    const filteredPlans = plans.data.filter(
        (plan) =>
            plan.name.toLowerCase().includes(search.toLowerCase()) ||
            plan.price.toString().includes(search),
    );

    return (
        <AdminLayout title="Subscription Plans">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
                <h1 className="text-xl sm:text-2xl font-bold">
                    Subscription Plans
                </h1>

                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <input
                        type="text"
                        placeholder="Search by name or price"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="border px-4 py-2 rounded-lg w-full sm:w-64 focus:ring-2 focus:ring-indigo-500"
                    />

                    <Link
                        href={route("admin.plans.create")}
                        className="w-full sm:w-auto px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold text-center"
                    >
                        Add Plan
                    </Link>
                </div>
            </div>

            {/* DESKTOP TABLE */}
            <div className="hidden md:block bg-white shadow rounded-lg overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-4 py-3 text-left">Name</th>
                            <th className="px-4 py-3 text-center">Price</th>
                            <th className="px-4 py-3 text-center">Duration</th>
                            <th className="px-4 py-3 text-center">
                                Description
                            </th>
                            <th className="px-4 py-3">Features</th>
                            <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredPlans.length > 0 ? (
                            filteredPlans.map((plan) => (
                                <tr key={plan.id} className="border-t">
                                    <td className="px-4 py-3 font-medium">
                                        {plan.name}
                                    </td>

                                    <td className="px-4 py-3 text-center">
                                        ৳{plan.price}
                                    </td>

                                    <td className="px-4 py-3 text-center">
                                        {plan.duration} {plan.duration_unit}
                                    </td>
                                    <td className="px-4 py-3 text-center">
                                        {plan.description}
                                    </td>

                                    <td className="px-4 py-3">
                                        <ul className="list-disc list-inside text-sm">
                                            {(plan.features || []).map(
                                                (f, i) => (
                                                    <li key={i}>{f}</li>
                                                ),
                                            )}
                                        </ul>
                                    </td>

                                    <td className="px-4 py-3 text-right space-x-2">
                                        <Link
                                            href={route(
                                                "admin.plans.edit",
                                                plan.id,
                                            )}
                                            className="px-3 py-1 bg-blue-500 text-white rounded"
                                        >
                                            Edit
                                        </Link>

                                        <Link
                                            href={route(
                                                "admin.plans.delete",
                                                plan.id,
                                            )}
                                            method="delete"
                                            as="button"
                                            className="px-3 py-1 bg-red-500 text-white rounded"
                                        >
                                            Delete
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan="5"
                                    className="px-4 py-6 text-center text-gray-500"
                                >
                                    No subscription plans found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* MOBILE CARDS */}
            <div className="md:hidden space-y-4">
                {filteredPlans.length > 0 ? (
                    filteredPlans.map((plan) => (
                        <div
                            key={plan.id}
                            className="bg-white shadow rounded-lg p-4 space-y-3"
                        >
                            <div>
                                <p className="text-sm text-gray-500">Plan</p>
                                <p className="font-semibold">{plan.name}</p>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-sm text-gray-500">
                                    Price
                                </span>
                                <span className="font-medium">
                                    ৳{plan.price}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-sm text-gray-500">
                                    Duration
                                </span>
                                <span className="font-medium">
                                    {plan.duration} {plan.duration_unit}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-500">
                                    Description
                                </span>
                                <span className="font-medium">
                                    {plan.description}
                                </span>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500 mb-1">
                                    Features
                                </p>
                                <ul className="list-disc list-inside text-sm">
                                    {(plan.features || []).map((f, i) => (
                                        <li key={i}>{f}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex gap-2 pt-2">
                                <Link
                                    href={route("admin.plans.edit", plan.id)}
                                    className="flex-1 text-center px-3 py-2 bg-blue-500 text-white rounded"
                                >
                                    Edit
                                </Link>

                                <Link
                                    href={route("admin.plans.delete", plan.id)}
                                    method="delete"
                                    as="button"
                                    className="flex-1 px-3 py-2 bg-red-500 text-white rounded"
                                >
                                    Delete
                                </Link>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center text-gray-500 py-6">
                        No subscription plans found
                    </div>
                )}
            </div>

            {/* Pagination */}
            {plans.links && (
                <div className="mt-6 flex flex-wrap justify-center sm:justify-end gap-2">
                    {plans.links.map((link, i) => (
                        <Link
                            key={i}
                            href={link.url || "#"}
                            className={`px-3 py-1 border rounded-lg ${
                                link.active
                                    ? "bg-gray-200 font-semibold"
                                    : "hover:bg-gray-100"
                            }`}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
