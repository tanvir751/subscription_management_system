import { useState, useRef, useEffect } from "react";
import { Link, usePage, router } from "@inertiajs/react";

export default function Header() {
    const [open, setOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const { auth } = usePage().props;

    const user = auth?.user || null;
    const isVendor = auth?.is_vendor || false;
    const isAdmin = auth?.is_admin || false;
    const isCustomer = auth?.is_customer || false;

    const dropdownRef = useRef();

    const handleLogout = () => {
        if (isVendor) {
            router.post(route("vendors.logout"));
        } else if (isAdmin) {
            router.post(route("admin.logout"));
        } else if (isCustomer) {
            router.post(route("users.logout"));
        }
    };

    // Close dropdown if clicked outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <header className="fixed top-0 w-full z-50 bg-black text-white shadow-md">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <span className="text-2xl font-extrabold text-red-600">
                        SUBSCRIPTION
                    </span>
                    <span className="hidden sm:block font-semibold">
                        Management System
                    </span>
                </Link>

                {/* Desktop Menu */}
                <nav className="hidden md:flex items-center gap-6 text-sm">
                    <NavLink href="/" label="Home" />
                    <NavLink href="/packages" label="Packages" />
                    <NavLink href="/products" label="Products" />

                    {user ? (
                        <div className="relative" ref={dropdownRef}>
                            <button
                                onClick={() => setDropdownOpen(!dropdownOpen)}
                                className="flex items-center gap-2 px-3 py-1 bg-gray-800 rounded hover:bg-gray-700 transition"
                            >
                                Hi, {user.name || "User"}
                                <svg
                                    className={`w-4 h-4 transform transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M19 9l-7 7-7-7"
                                    />
                                </svg>
                            </button>

                            {dropdownOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded shadow-lg py-2 flex flex-col">
                                    {isVendor && (
                                        <Link
                                            href={route("vendors.dashboard")}
                                            className="px-4 py-2 hover:bg-gray-100 transition"
                                        >
                                            Dashboard
                                        </Link>
                                    )}
                                    {isAdmin && (
                                        <Link
                                            href={route("admin.dashboard")}
                                            className="px-4 py-2 hover:bg-gray-100 transition"
                                        >
                                            Dashboard
                                        </Link>
                                    )}
                                    {isCustomer && (
                                        <Link
                                            href={route("users.dashboard")}
                                            className="px-4 py-2 hover:bg-gray-100 transition"
                                        >
                                            Dashboard
                                        </Link>
                                    )}
                                    <button
                                        onClick={handleLogout}
                                        className="px-4 py-2 text-left hover:bg-gray-100 transition w-full"
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <NavLink href="/login" label="Login" />
                            <Link
                                href="/register"
                                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-white font-semibold transition"
                            >
                                Register
                            </Link>
                        </>
                    )}
                </nav>

                {/* Mobile Button */}
                <button
                    onClick={() => setOpen(!open)}
                    className="md:hidden text-white text-2xl"
                >
                    ☰
                </button>
            </div>

            {/* Mobile Menu */}
            {open && (
                <div className="md:hidden bg-black px-6 py-6 space-y-4">
                    <MobileNavLink href="/" label="Home" />
                    <MobileNavLink href="/packages" label="Packages" />
                    <MobileNavLink href="/products" label="Products" />

                    {user ? (
                        <>
                            <hr />
                            <span className="block text-gray-300">
                                Hi, {user.name || "User"}
                            </span>
                            {isVendor && (
                                <MobileNavLink
                                    href={route("vendors.dashboard")}
                                    label="Dashboard"
                                />
                            )}
                            {isAdmin && (
                                <MobileNavLink
                                    href={route("admin.dashboard")}
                                    label="Admin"
                                />
                            )}
                            <button
                                onClick={handleLogout}
                                className="w-full text-left text-gray-300 hover:text-white py-2"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <MobileNavLink href="/login" label="Login" />
                            <MobileNavLink href="/register" label="Register" />
                        </>
                    )}
                </div>
            )}
        </header>
    );
}

/* ---------- Components ---------- */
function NavLink({ href, label }) {
    return (
        <Link href={href} className="text-gray-300 hover:text-white transition">
            {label}
        </Link>
    );
}

function MobileNavLink({ href, label }) {
    return (
        <Link
            href={href}
            className="block text-gray-300 hover:text-white text-lg transition"
        >
            {label}
        </Link>
    );
}
