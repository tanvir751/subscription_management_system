import SidebarMenu from "@/Components/Backend/SidebarMenu";
import { usePage } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import { Toaster, toast } from "react-hot-toast";
import { FiMenu } from "react-icons/fi";

export default function AdminLayout({ children, title = "Dashboard" }) {
    const { auth, flash } = usePage().props;
    const user = auth?.user;
    const [sidebarOpen, setSidebarOpen] = useState(true);

    // Mobile sidebar toggle
    useEffect(() => {
        if (window.innerWidth <= 767) setSidebarOpen(false);
    }, []);

    // Show flash messages
    useEffect(() => {
        if (!flash) return;
        if (flash.success) toast.success(flash.success);
        if (flash.error) toast.error(flash.error);
        if (flash.warning) toast(flash.warning, { icon: "⚠️" });
        if (flash.info) toast(flash.info);
    }, [flash]);

    return (
        <>
            <div className="flex h-screen bg-gray-100 overflow-hidden">
                {/* Sidebar */}
                <SidebarMenu
                    sidebarOpen={sidebarOpen}
                    setSidebarOpen={setSidebarOpen}
                />

                {/* Main content */}
                <div className="flex-1 flex flex-col">
                    {/* Header */}
                    <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
                        <div className="flex items-center space-x-3">
                            <button
                                className="md:hidden"
                                onClick={() => setSidebarOpen(true)}
                            >
                                <FiMenu size={22} />
                            </button>

                            <h1 className="text-xl font-semibold">{title}</h1>
                        </div>

                        <div className="flex items-center space-x-4">
                            <span className="hidden sm:block text-gray-700">
                                {user?.name}
                            </span>
                            <img
                                src="https://i.pravatar.cc/100"
                                alt={user?.name}
                                className="w-10 h-10 rounded-full"
                            />
                        </div>
                    </header>

                    {/* Content */}
                    <main className="p-6 overflow-auto">{children}</main>
                </div>
            </div>

            {/* Toaster */}
            <Toaster position="top-right" reverseOrder={false} />
        </>
    );
}
