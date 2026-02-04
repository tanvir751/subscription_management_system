// resources/js/Pages/Backend/Dashboard.jsx
import React from "react";
import { FiPackage, FiUser, FiUsers } from "react-icons/fi";
import AdminLayout from "@/Layouts/AdminLayout";

export default function Dashboard({ subscriptions, vendors, users, admins }) {
    return (
        <AdminLayout title="Dashboard">
            <main className="p-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                    <Card
                        icon={<FiPackage size={24} />}
                        title="Subscribed Packages"
                        value={subscriptions.length}
                        bg="bg-yellow-100"
                        color="text-yellow-700"
                    />
                    <Card
                        icon={<FiPackage size={24} />}
                        title="Total Admin"
                        value={admins.length}
                        bg="bg-purple-100"
                        color="text-purple-700"
                    />
                    <Card
                        icon={<FiUser size={24} />}
                        title="Total Vendors"
                        value={vendors.length}
                        bg="bg-green-100"
                        color="text-green-700"
                    />
                    <Card
                        icon={<FiUsers size={24} />}
                        title="Total Users"
                        value={users.length}
                        bg="bg-indigo-100"
                        color="text-indigo-700"
                    />
                </div>

                {/* Recent Vendor Packages */}
                <div className="bg-white shadow rounded-lg p-6 mb-6">
                    <h2 className="text-lg font-semibold mb-4">
                        Recent Vendor Subscribed Packages
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Package Name
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        User
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Price
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {subscriptions.length ? (
                                    subscriptions.slice(0, 5).map((pkg) => (
                                        <tr key={pkg.id}>
                                            <td className="px-6 py-4">
                                                {pkg.plan?.name}
                                            </td>
                                            <td className="px-6 py-4">
                                                {pkg.user?.name}
                                            </td>
                                            <td className="px-6 py-4">
                                                ${pkg.plan?.price}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="3"
                                            className="px-6 py-4 text-center text-gray-500"
                                        >
                                            No vendor packages found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Vendors */}
                <div className="bg-white shadow rounded-lg p-6 mb-6">
                    <h2 className="text-lg font-semibold mb-4">
                        Recent Vendors
                    </h2>
                    <div className="overflow-x-auto">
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
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {vendors.length ? (
                                    vendors.slice(0, 5).map((vendor) => (
                                        <tr key={vendor.id}>
                                            <td className="px-6 py-4">
                                                {vendor.name}
                                            </td>
                                            <td className="px-6 py-4">
                                                {vendor.email}
                                            </td>
                                            <td className="px-6 py-4">
                                                {vendor.description}
                                            </td>
                                            <td className="px-6 py-4">
                                                <img
                                                    src={vendor.logo_url}
                                                    alt=""
                                                    className="h-[80px]"
                                                />
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="2"
                                            className="px-6 py-4 text-center text-gray-500"
                                        >
                                            No vendors found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Users */}
                <div className="bg-white shadow rounded-lg p-6">
                    <h2 className="text-lg font-semibold mb-4">Recent Users</h2>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Name
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Email
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {users.length ? (
                                    users.slice(0, 5).map((user) => (
                                        <tr key={user.id}>
                                            <td className="px-6 py-4">
                                                {user.name}
                                            </td>
                                            <td className="px-6 py-4">
                                                {user.email}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="2"
                                            className="px-6 py-4 text-center text-gray-500"
                                        >
                                            No users found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </AdminLayout>
    );
}

/* ---------- Card Component ---------- */
function Card({ icon, title, value, bg, color }) {
    return (
        <div className="bg-white shadow rounded-lg p-6 flex items-center space-x-4 hover:shadow-lg transition">
            <div className={`p-3 rounded-full ${bg} ${color}`}>{icon}</div>
            <div>
                <p className="text-gray-500">{title}</p>
                <p className="text-2xl font-bold">{value}</p>
            </div>
        </div>
    );
}
