import { FiHome, FiUsers, FiLogOut, FiMenu, FiX } from "react-icons/fi";
import { Link, router } from "@inertiajs/react";

export default function SidebarMenu({ sidebarOpen, setSidebarOpen }) {
    const navItems = [
        { name: "Dashboard", route: "admin.dashboard", icon: <FiHome /> },
        {
            name: "Plans",
            route: "admin.plans",
            icon: <FiMenu />,
        },
        { name: "Vendors", route: "admin.vendors", icon: <FiUsers /> },
        { name: "Users", route: "admin.users", icon: <FiUsers /> },
        { name: "Admins", route: "admin.admins", icon: <FiUsers /> },
    ];

    const isActive = (routeName) => route().current(routeName);

    return (
        <>
            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-40 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
                    fixed md:static z-50 h-full
                    ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
                    ${sidebarOpen ? "w-64" : "w-16"}
                    bg-white shadow-lg
                    transition-all duration-300
                    flex flex-col
                `}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b">
                    <span
                        className={`font-bold text-lg ${!sidebarOpen && "hidden"}`}
                    >
                        Admin
                    </span>

                    {/* Mobile close */}
                    <button
                        className="md:hidden"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <FiX size={20} />
                    </button>

                    {/* Desktop toggle */}
                    <button
                        className="hidden md:block"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                        <FiMenu size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 mt-4">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={route(item.route)}
                            className={`
                                flex items-center p-3 rounded-lg mx-2 my-1 transition
                                ${
                                    isActive(item.route)
                                        ? "bg-gray-200 font-semibold"
                                        : "text-gray-700 hover:bg-gray-100"
                                }
                            `}
                            onClick={() => setSidebarOpen(false)}
                        >
                            <span className="mr-3">{item.icon}</span>
                            <span className={`${!sidebarOpen && "hidden"}`}>
                                {item.name}
                            </span>
                        </Link>
                    ))}
                </nav>

                {/* Logout */}
                <div className="p-4 border-t">
                    <button
                        onClick={() => router.post(route("admin.logout"))}
                        className="flex items-center w-full text-red-500 hover:bg-gray-100 p-2 rounded-lg transition"
                    >
                        <FiLogOut className="mr-3" />
                        <span className={`${!sidebarOpen && "hidden"}`}>
                            Logout
                        </span>
                    </button>
                </div>
            </aside>
        </>
    );
}
