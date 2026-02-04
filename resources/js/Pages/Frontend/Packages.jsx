import AppLayout from "@/Layouts/AppLayout";
import { router, usePage } from "@inertiajs/react";

export default function Packages({ packages, vendor = null }) {
    const { auth } = usePage().props;
    console.log(packages);
    return (
        <AppLayout>
            <section className="min-h-screen bg-gray-100 px-4 pt-24">
                <div className="w-full max-w-7xl mx-auto">
                    <h2 className="text-4xl font-extrabold text-gray-900 text-center mb-12">
                        Choose Your Plan {vendor ? `from ${vendor.name}` : ""}
                    </h2>

                    <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                        {packages.length ? (
                            packages.map((pkg) => (
                                <div
                                    key={pkg.id}
                                    className="relative flex flex-col h-full p-6 rounded-xl
             bg-white border border-gray-200 shadow-lg
             hover:shadow-2xl transition-shadow duration-300"
                                >
                                    {/* Vendor Badge */}
                                    {pkg.vendor && (
                                        <div
                                            onClick={() =>
                                                router.get(
                                                    route(
                                                        "users.vendors.show",
                                                        {
                                                            id: pkg.vendor_id,
                                                        },
                                                    ),
                                                )
                                            }
                                            className="absolute top-0 right-0 bg-orange-600 text-white
                                                       px-3 py-1 rounded-bl-xl font-semibold text-xs cursor-pointer
                                                       hover:bg-orange-700 transition"
                                        >
                                            {pkg.vendor.name}
                                        </div>
                                    )}

                                    {/* Package Header */}
                                    <div className="mb-4">
                                        <h3 className="text-2xl font-bold text-gray-900 capitalize">
                                            {pkg.name}
                                        </h3>
                                        <p className="text-gray-600 mt-1 text-sm">
                                            {pkg.description}
                                        </p>
                                    </div>

                                    {/* Price */}
                                    <div className="mb-4">
                                        <span className="text-3xl font-extrabold text-red-600">
                                            ${pkg.price}
                                        </span>
                                        <span className="text-gray-500 text-sm">
                                            {" "}
                                            / {pkg.duration} {pkg.duration_unit}
                                        </span>
                                    </div>

                                    {/* Features */}
                                    <ul className="mb-4 space-y-2 flex-1">
                                        {pkg.features.map((feature, idx) => (
                                            <li
                                                key={idx}
                                                className="text-gray-700 text-sm flex items-center gap-2"
                                            >
                                                <span className="text-green-600 font-bold">
                                                    ✓
                                                </span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    {/* Purchase Button */}
                                    <button
                                        onClick={() =>
                                            auth.is_customer
                                                ? router.get(
                                                      route(
                                                          "packages.purchase",
                                                          {
                                                              id: pkg.id,
                                                          },
                                                      ),
                                                  )
                                                : router.get(route("login"))
                                        }
                                        className="mt-auto w-full bg-orange-500 hover:bg-orange-600
                                                   text-white py-3 rounded-lg font-semibold transition-all duration-300"
                                    >
                                        Purchase
                                    </button>
                                </div>
                            ))
                        ) : (
                            <p className="text-center col-span-full text-gray-500">
                                No packages available.
                            </p>
                        )}
                    </div>
                </div>
            </section>
        </AppLayout>
    );
}
