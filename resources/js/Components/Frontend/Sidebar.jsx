import React from "react";
import { Link, usePage, router } from "@inertiajs/react";
import {
    FiHome,
    FiBox,
    FiLogOut,
    FiMenu,
    FiCheckCircle,
    FiXCircle,
    FiClock,
} from "react-icons/fi";

const Sidebar = ({ sidebarOpen = false, setSidebarOpen, vendor }) => {
    return (
        <aside
            className={`fixed inset-y-0 left-0 z-30 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
                        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
                        md:translate-x-0 md:static md:w-64 flex flex-col`}
        >
            <div className="flex items-center justify-between p-4 border-b md:hidden">
                <h2 className="text-lg font-bold">Menu</h2>
                <button
                    onClick={() => setSidebarOpen(false)}
                    className="text-gray-600"
                >
                    ✕
                </button>
            </div>

            {/* Vendor info */}
            <div className="flex flex-col items-center py-6 border-b hidden md:flex">
                <img
                    src={vendor?.logo_url || "https://i.pravatar.cc/100"}
                    alt={vendor?.name}
                    className="w-20 h-20 rounded-full mb-2"
                />
                <h3 className="font-semibold">{vendor?.name}</h3>
                <p className="text-gray-500 text-sm">Vendor</p>
            </div>

            {/* Menu */}
            <nav className="flex flex-col mt-4 px-4 md:px-0">
                <SidebarLink
                    href={route("vendors.dashboard")}
                    label="Dashboard"
                    icon={<FiHome />}
                />
                <SidebarLink
                    href={route("vendors.plans")}
                    label="Plans"
                    icon={<FiBox />}
                />
                <SidebarLink
                    href={route("vendors.profile")}
                    label="Profile"
                    icon={<FiBox />}
                />
                <button
                    onClick={() => router.post(route("vendors.logout"))}
                    className="flex items-center gap-3 px-4 py-2 mt-4 rounded-lg hover:bg-red-100 text-red-600 font-medium"
                >
                    <FiLogOut size={20} />
                    Logout
                </button>
            </nav>
        </aside>
    );
};
function SidebarLink({ href, label, icon }) {
    return (
        <Link
            href={href}
            className="flex items-center gap-3 px-4 py-2 mt-2 rounded-lg hover:bg-indigo-100 text-gray-700 font-medium"
        >
            {icon}
            <span>{label}</span>
        </Link>
    );
}

export default Sidebar;
