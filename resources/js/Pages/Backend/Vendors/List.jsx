import React, { useState } from "react";
import { Link, router } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import DeleteModal from "@/Components/Backend/DeleteModal";

export default function List({ vendors }) {
    const [search, setSearch] = useState("");
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [deleteItemId, setDeleteItemId] = useState(null);

    const handleDelete = (id) => {
        setDeleteItemId(id);
        setOpenDeleteModal(true);
    };

    const filteredVendors = vendors.data.filter(
        (user) =>
            user.name.toLowerCase().includes(search.toLowerCase()) ||
            user.email.toLowerCase().includes(search.toLowerCase()),
    );

    return (
        <AdminLayout title="Vendors">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
                <h1 className="text-xl sm:text-2xl font-bold">Vendors</h1>

                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <input
                        type="text"
                        placeholder="Search name or email"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="border px-4 py-2 rounded-lg w-full sm:w-64 focus:ring-2 focus:ring-indigo-500"
                    />

                    <button
                        onClick={() =>
                            router.get(route("admin.vendors.create"))
                        }
                        className="w-full sm:w-auto px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold"
                    >
                        Add Vendor
                    </button>
                </div>
            </div>

            {/* ===== Desktop Table ===== */}
            <div className="hidden md:block overflow-x-auto bg-white shadow rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                Name
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                Email
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                Description
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                Logo
                            </th>
                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                                Actions
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-200">
                        {filteredVendors.length ? (
                            filteredVendors.map((user) => (
                                <tr key={user.id}>
                                    <td className="px-6 py-4">{user.name}</td>
                                    <td className="px-6 py-4">{user.email}</td>
                                    <td className="px-6 py-4">
                                        {user.description}
                                    </td>
                                    <td className="px-6 py-4">
                                        <img
                                            src={user.logo_url}
                                            className="h-[70px] w-[70px] object-cover rounded-full"
                                        />
                                    </td>
                                    <td className="px-6 py-4 text-center space-x-2">
                                        <button
                                            onClick={() =>
                                                router.get(
                                                    route(
                                                        "admin.vendors.edit",
                                                        user.id,
                                                    ),
                                                )
                                            }
                                            className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() =>
                                                handleDelete(user.id)
                                            }
                                            className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan="3"
                                    className="px-6 py-4 text-center text-gray-500"
                                >
                                    No vendors found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* ===== Mobile Cards ===== */}
            <div className="md:hidden space-y-4">
                {filteredVendors.length ? (
                    filteredVendors.map((user) => (
                        <div
                            key={user.id}
                            className="bg-white shadow rounded-lg p-4"
                        >
                            <div className="mb-2">
                                <p className="font-semibold">{user.name}</p>
                                <p className="text-sm text-gray-600">
                                    {user.email}
                                </p>
                            </div>

                            <div className="flex gap-2">
                                <button
                                    onClick={() =>
                                        router.get(
                                            route(
                                                "admin.vendors.edit",
                                                user.id,
                                            ),
                                        )
                                    }
                                    className="flex-1 px-3 py-2 bg-indigo-600 text-white rounded-lg text-sm"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => handleDelete(user.id)}
                                    className="flex-1 px-3 py-2 bg-red-600 text-white rounded-lg text-sm"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-gray-500">
                        No vendors found.
                    </p>
                )}
            </div>

            {/* Pagination */}
            {vendors.links && (
                <div className="mt-6 flex flex-wrap justify-center sm:justify-end gap-2">
                    {vendors.links.map((link, i) => (
                        <Link
                            key={i}
                            href={link.url || "#"}
                            className={`px-3 py-1 border rounded-lg ${
                                link.active
                                    ? "bg-gray-200 font-semibold"
                                    : "hover:bg-gray-100"
                            }`}
                            dangerouslySetInnerHTML={{
                                __html: link.label,
                            }}
                        />
                    ))}
                </div>
            )}

            {/* Delete Modal */}
            <DeleteModal
                isOpen={openDeleteModal}
                onClose={() => setOpenDeleteModal(false)}
                onConfirm={() => {
                    router.delete(route("admin.vendors.delete", deleteItemId));
                    setOpenDeleteModal(false);
                }}
                title="Delete Vendor"
                message="Are you sure you want to delete this vendor?"
            />
        </AdminLayout>
    );
}
