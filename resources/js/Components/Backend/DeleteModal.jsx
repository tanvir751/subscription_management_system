import React from "react";

export default function DeleteModal({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
}) {
    if (!isOpen) return null; // modal hidden if not open

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Overlay */}
            <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            ></div>

            {/* Modal content */}
            <div className="bg-black/90 backdrop-blur-lg rounded-xl shadow-2xl max-w-md w-full p-6 z-50 relative">
                <h3 className="text-xl font-bold text-white">
                    {title || "Confirm Delete"}
                </h3>
                <p className="text-gray-300 mt-2">
                    {message || "Are you sure you want to delete this item?"}
                </p>

                <div className="mt-6 flex justify-end space-x-3">
                    <button
                        className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button
                        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg"
                        onClick={() => {
                            onConfirm();
                            onClose();
                        }}
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
