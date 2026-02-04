import AppLayout from "@/Layouts/AppLayout";
import { router, usePage } from "@inertiajs/react";

export default function Products({ products, accessCheck }) {
    const { auth } = usePage().props;

    return (
        <AppLayout>
            <section className="min-h-screen bg-slate-50 px-4 pt-24">
                <div className="w-full max-w-7xl mx-auto">
                    <h2 className="text-4xl font-extrabold text-slate-900 text-center mb-12">
                        Products
                    </h2>

                    <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                        {products.map((product) => {
                            const isLocked =
                                product.is_premium && auth?.is_customer;

                            return (
                                <div
                                    key={product.id}
                                    className={`relative flex flex-col justify-between p-6 rounded-2xl
                                    border transition-all duration-300
                                    ${
                                        product.is_premium
                                            ? "bg-white border-orange-200 shadow-lg"
                                            : "bg-white border-slate-200 shadow-md"
                                    }
                                    hover:shadow-xl`}
                                >
                                    {/* Premium Badge */}
                                    {product.is_premium ? (
                                        <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                                            Premium
                                        </span>
                                    ) : (
                                        ""
                                    )}

                                    {/* Product Info */}
                                    <div className="mb-6">
                                        <h3 className="text-xl font-bold text-slate-900 capitalize">
                                            {product.name}
                                        </h3>
                                        <p className="text-slate-600 mt-2 text-sm">
                                            {product.description}
                                        </p>
                                    </div>

                                    {/* Divider */}
                                    <div className="border-t border-slate-200 my-4" />

                                    {/* Action */}
                                    {!isLocked && product.is_premium ? (
                                        <button
                                            className="w-full bg-red-600 text-white
                                            py-3 rounded-xl font-semibold cursor-pointer
                                            hover:bg-red-700 transition"
                                        >
                                            Upgrade to Access
                                        </button>
                                    ) : accessCheck && isLocked ? (
                                        <button
                                            className="w-full bg-orange-600 hover:bg-orange-700
                                            text-white py-3 rounded-xl font-semibold transition"
                                        >
                                            You Have Access To View
                                        </button>
                                    ) : (
                                        <button
                                            className="w-full bg-indigo-600 hover:bg-indigo-700
                                            text-white py-3 rounded-xl font-semibold transition"
                                        >
                                            View Product
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </AppLayout>
    );
}
