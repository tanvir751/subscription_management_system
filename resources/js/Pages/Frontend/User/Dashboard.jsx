import React, { useState } from "react";
import { Link, usePage, router } from "@inertiajs/react";
import AppLayout from "@/Layouts/AppLayout";
import { toast } from "react-hot-toast";
import {
    FiHome,
    FiBox,
    FiLogOut,
    FiMenu,
    FiCheckCircle,
    FiXCircle,
    FiClock,
} from "react-icons/fi";
import UpdateModal from "@/Components/Backend/UpdateModal";
import axios from "axios";
import SidebarUsers from "@/Components/Frontend/SidebarUsers";

export default function Dashboard() {
    const { auth, subscriptions } = usePage().props;
    const customer = auth?.user;
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [packages, setPackages] = useState([]);
    const [openUpgradeModal, setOpenUpgradeModal] = useState(false);
    const [currentPackage, setCurrentPackage] = useState(null);

    // Stats calculation
    const total = subscriptions?.length || 0;
    const active =
        subscriptions?.filter((p) => p.status === "Active").length || 0;
    const expired =
        subscriptions?.filter((p) => p.status === "Expired").length || 0;
    const pending = total - active - expired;

    // Handle Upgrade button click
    const handleUpgrade = (pkg) => {
        axios
            .get(route("users.upgrade-packages", { id: pkg.id }))
            .then((res) => {
                setCurrentPackage(pkg);
                setOpenUpgradeModal(true);
                setPackages(res.data);
            })
            .catch((err) => {
                console.error(err);
            });
    };

    // Handle Confirm in modal
    const handleConfirmUpgrade = (selectedPackageId) => {
        if (!selectedPackageId) {
            toast.error("Please select a package!");
            return;
        }

        router.post(
            route("users.upgrade"),
            {
                current_package_id: currentPackage.id,
                new_package_id: selectedPackageId,
            },
            {
                onSuccess: (page) => {
                    setOpenUpgradeModal(false);
                },
                onError: (err) => {
                    console.error(err);
                    toast.error("Upgrade failed!");
                },
            },
        );
    };

    return (
        <AppLayout>
            <div className="flex h-screen bg-gray-100 overflow-hidden pt-16">
                {/* Sidebar */}
                <SidebarUsers
                    sidebarOpen={sidebarOpen}
                    setSidebarOpen={setSidebarOpen}
                    customer={customer}
                />

                {/* Overlay */}
                {sidebarOpen && (
                    <div
                        className="fixed inset-0 bg-black/30 z-20 md:hidden"
                        onClick={() => setSidebarOpen(false)}
                    ></div>
                )}

                {/* Main content */}
                <main className="flex-1 p-6 overflow-auto">
                    {/* Top bar for mobile */}
                    <div className="flex items-center justify-between mb-6 md:hidden">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="text-gray-700 text-2xl"
                        >
                            <FiMenu />
                        </button>
                        <h1 className="text-xl font-bold">Dashboard</h1>
                        <div></div>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                        <StatCard
                            title="Total Packages"
                            value={total}
                            icon={<FiBox />}
                            color="bg-indigo-100"
                            textColor="text-indigo-700"
                        />
                        <StatCard
                            title="Active"
                            value={active}
                            icon={<FiCheckCircle />}
                            color="bg-green-100"
                            textColor="text-green-700"
                        />
                        <StatCard
                            title="Expired"
                            value={expired}
                            icon={<FiXCircle />}
                            color="bg-red-100"
                            textColor="text-red-700"
                        />
                        <StatCard
                            title="Pending"
                            value={pending}
                            icon={<FiClock />}
                            color="bg-yellow-100"
                            textColor="text-yellow-700"
                        />
                    </div>

                    {/* Subscription List */}
                    <div className="bg-white shadow rounded-xl p-6">
                        <h2 className="text-2xl font-bold mb-4">
                            My Subscriptions
                        </h2>
                        {subscriptions?.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">
                                                Plan Name
                                            </th>
                                            <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">
                                                Price
                                            </th>
                                            <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">
                                                Duration
                                            </th>
                                            <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">
                                                Start Date
                                            </th>
                                            <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">
                                                End Date
                                            </th>
                                            <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">
                                                Status
                                            </th>
                                            <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {subscriptions.map((pkg) => (
                                            <tr key={pkg.id}>
                                                <td className="px-4 py-2">
                                                    {pkg.plan.name}
                                                </td>
                                                <td className="px-4 py-2">
                                                    ${pkg.plan.price}
                                                </td>
                                                <td className="px-4 py-2">
                                                    {pkg.plan.duration}{" "}
                                                    {pkg.plan.duration_unit}
                                                </td>
                                                <td className="px-4 py-2">
                                                    {pkg.start_date}
                                                </td>
                                                <td className="px-4 py-2">
                                                    {pkg.end_date}
                                                </td>
                                                <td className="px-4 py-2">
                                                    <span
                                                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                            pkg.status ===
                                                            "Active"
                                                                ? "bg-green-100 text-green-800"
                                                                : pkg.status ===
                                                                    "Expired"
                                                                  ? "bg-red-100 text-red-800"
                                                                  : "bg-yellow-100 text-yellow-800"
                                                        }`}
                                                    >
                                                        {pkg.status}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-2">
                                                    <button
                                                        onClick={() =>
                                                            handleUpgrade(pkg)
                                                        }
                                                        className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg"
                                                    >
                                                        Upgrade
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p className="text-gray-500 text-center py-6">
                                You have no subscriptions yet.
                            </p>
                        )}
                    </div>
                </main>

                {/* Upgrade Modal */}
                <UpdateModal
                    isOpen={openUpgradeModal}
                    onClose={() => setOpenUpgradeModal(false)}
                    onConfirm={handleConfirmUpgrade}
                    packages={packages}
                    selectedPackage={currentPackage?.plan?.id}
                />
            </div>
        </AppLayout>
    );
}

/* ---------- Sidebar Link ---------- */

/* ---------- Stats Card ---------- */
function StatCard({ title, value, icon, color, textColor }) {
    return (
        <div className="bg-white shadow rounded-xl p-6 flex items-center space-x-4 hover:shadow-2xl transition">
            <div className={`p-3 rounded-full ${color} ${textColor}`}>
                {icon}
            </div>
            <div>
                <p className="text-gray-500">{title}</p>
                <p className="text-2xl font-bold">{value}</p>
            </div>
        </div>
    );
}
