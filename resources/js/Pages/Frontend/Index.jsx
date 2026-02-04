import React from "react";
import AppLayout from "@/Layouts/AppLayout";
import { router } from "@inertiajs/react";

const Index = ({ vendors }) => {
    return (
        <AppLayout>
            {/* HERO SECTION */}
            <section
                className="relative min-h-screen bg-cover bg-center flex items-center"
                style={{ backgroundImage: 'url("/images/bg-slider.jpg")' }}
            >
                <div className="absolute inset-0 bg-black/60" />
                <div className="relative z-10 w-full text-center px-6 pt-24">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
                        Unlimited Movies, TV Shows, and More
                    </h1>
                    <p className="text-lg md:text-2xl mt-4 text-gray-200">
                        Watch anytime, anywhere. Seamless entertainment on any
                        device.
                    </p>
                    <p className="mt-6 text-sm md:text-base text-gray-300 max-w-xl mx-auto">
                        Join now to stream your favorite shows and movies
                        instantly. No commitments, just great content.
                    </p>
                    <div className="mt-8 flex justify-center">
                        <button
                            onClick={() => router.get(route("packages"))}
                            className="bg-red-600 hover:bg-red-700 transition px-8 py-4 rounded-lg font-semibold text-lg text-white shadow-lg"
                        >
                            Get Started →
                        </button>
                    </div>
                </div>
            </section>

            {/* VENDORS GRID */}
            <section className="py-16 bg-gray-100">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
                        Our Vendors
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {vendors.length ? (
                            vendors.map((vendor) => (
                                <div
                                    key={vendor.id}
                                    className="bg-white rounded-xl shadow-lg overflow-hidden 
                                   hover:shadow-2xl transition-shadow duration-300 
                                   flex flex-col h-full"
                                >
                                    {/* Image */}
                                    <img
                                        src={
                                            vendor.logo_url ||
                                            "/images/vendor-placeholder.png"
                                        }
                                        alt={vendor.name}
                                        className="w-full h-48 object-cover"
                                    />

                                    {/* Content */}
                                    <div className="p-4 flex flex-col flex-1">
                                        <h3 className="text-xl font-semibold text-gray-800">
                                            {vendor.name}
                                        </h3>
                                        <p className="text-gray-500 mt-2 text-sm flex-1">
                                            {vendor.description ||
                                                "No description available."}
                                        </p>

                                        {/* Button aligned at bottom */}
                                        <button
                                            onClick={() =>
                                                router.get(
                                                    route(
                                                        "users.vendors.show",
                                                        vendor.id,
                                                    ),
                                                )
                                            }
                                            className="mt-4 w-full bg-orange-600 hover:bg-orange-700 text-white py-2 rounded-lg font-medium transition"
                                        >
                                            View Profile
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-center col-span-full text-gray-500">
                                No vendors available.
                            </p>
                        )}
                    </div>
                </div>
            </section>
        </AppLayout>
    );
};

export default Index;
