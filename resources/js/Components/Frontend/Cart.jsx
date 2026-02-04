import { useEffect, useRef } from "react";

export default function Cart({ cartItems = [], onClose }) {
    const cartRef = useRef();

    useEffect(() => {
        // Function to handle clicks outside the cart
        const handleClickOutside = (event) => {
            if (cartRef.current && !cartRef.current.contains(event.target)) {
                onClose(); // close cart
            }
        };

        // Attach listener
        document.addEventListener("mousedown", handleClickOutside);

        // Cleanup
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [onClose]);

    const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
    );

    return (
        <div className="fixed inset-0 z-50 flex">
            {/* Overlay */}
            <div className="fixed inset-0 bg-black/40" />

            {/* Cart sidebar */}
            <div
                ref={cartRef}
                className="ml-auto w-96 h-screen bg-black/95 backdrop-blur-2xl shadow-2xl p-6 flex flex-col relative z-50"
            >
                <h3 className="text-2xl font-bold text-white mb-6 flex justify-between items-center">
                    Your Cart
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-red-600 text-xl"
                    >
                        ✕
                    </button>
                </h3>

                <div className="flex-1 overflow-y-auto">
                    {cartItems.length === 0 ? (
                        <p className="text-gray-400 text-sm">
                            Your cart is empty.
                        </p>
                    ) : (
                        cartItems.map((item, i) => (
                            <div
                                key={i}
                                className="flex justify-between items-center mb-4 border-b border-gray-700 pb-3"
                            >
                                <div>
                                    <h4 className="text-white font-semibold">
                                        {item.name}
                                    </h4>
                                    <p className="text-gray-400 text-sm">
                                        ${item.price} x {item.quantity}
                                    </p>
                                </div>
                                <button
                                    className="text-red-600 hover:text-red-400 font-bold text-xl"
                                    onClick={item.remove}
                                >
                                    ✕
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="mt-4">
                        <p className="text-white font-semibold mb-2">
                            Total: ${totalPrice}
                        </p>
                        <a
                            href="/checkout"
                            className="w-full block text-center bg-red-600 hover:bg-red-700 transition py-3 rounded-lg font-semibold text-white"
                        >
                            Checkout
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
}
