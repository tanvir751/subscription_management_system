import React, { useState } from "react";
import { Link, router } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import DeleteModal from "@/Components/Backend/DeleteModal";

export default function List({ admins }) {
    const [search, setSearch] = useState("");
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [deleteItemId, setDeleteItemId] = useState(null);

    const handleDelete = (id) => {
        setDeleteItemId(id);
        setOpenDeleteModal(true);
    };

    const filteredAdmins = admins.data.filter(
        (admin) =>
            admin.name.toLowerCase().includes(search.toLowerCase()) ||
            admin.email.toLowerCase().includes(search.toLowerCase()),
    );

    return (
        <AdminLayout title="Admins">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
                <h1 className="text-xl sm:text-2xl font-bold">Admins</h1>

                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <input
                        type="text"
                        placeholder="Search name or email"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="border px-4 py-2 rounded-lg w-full sm:w-64 focus:ring-2 focus:ring-indigo-500"
                    />

                    <button
                        onClick={() => router.get(route("admin.admins.create"))}
                        className="w-full sm:w-auto px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold"
                    >
                        Add Admin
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
                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">
                                Actions
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-200">
                        {filteredAdmins.length ? (
                            filteredAdmins.map((admin) => (
                                <tr key={admin.id}>
                                    <td className="px-6 py-4">{admin.name}</td>
                                    <td className="px-6 py-4">{admin.email}</td>
                                    <td className="px-6 py-4 text-center space-x-2">
                                        <button
                                            onClick={() =>
                                                router.get(
                                                    route(
                                                        "admin.admins.edit",
                                                        admin.id,
                                                    ),
                                                )
                                            }
                                            className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() =>
                                                handleDelete(admin.id)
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
                                    No admins found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* ===== Mobile Cards ===== */}
            <div className="md:hidden space-y-4">
                {filteredAdmins.length ? (
                    filteredAdmins.map((admin) => (
                        <div
                            key={admin.id}
                            className="bg-white shadow rounded-lg p-4"
                        >
                            <div className="mb-2">
                                <p className="font-semibold">{admin.name}</p>
                                <p className="text-sm text-gray-600">
                                    {admin.email}
                                </p>
                            </div>

                            <div className="flex gap-2">
                                <button
                                    onClick={() =>
                                        router.get(
                                            route(
                                                "admin.admins.edit",
                                                admin.id,
                                            ),
                                        )
                                    }
                                    className="flex-1 px-3 py-2 bg-indigo-600 text-white rounded-lg text-sm"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => handleDelete(admin.id)}
                                    className="flex-1 px-3 py-2 bg-red-600 text-white rounded-lg text-sm"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-gray-500">
                        No admins found.
                    </p>
                )}
            </div>

            {/* Pagination */}
            {admins.links && (
                <div className="mt-6 flex flex-wrap justify-center sm:justify-end gap-2">
                    {admins.links.map((link, i) => (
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
                    router.delete(route("admin.admins.delete", deleteItemId));
                    setOpenDeleteModal(false);
                }}
                title="Delete Admin"
                message="Are you sure you want to delete this admin?"
            />
        </AdminLayout>
    );
}
