import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";

export default function UpdateModal({
    isOpen,
    onClose,
    onConfirm,
    packages = [],
    selectedPackage,
}) {
    const [selected, setSelected] = useState("");

    // Reset selected whenever modal opens or selectedPackage changes
    useEffect(() => {
        if (isOpen) {
            setSelected(selectedPackage ? String(selectedPackage) : "");
        }
    }, [isOpen, selectedPackage]);

    if (!isOpen) return null;

    const handleConfirm = () => {
        if (!selected) {
            // Use toast instead of alert
            toast.error("Please select a package to upgrade.");
            return;
        }
        onConfirm(parseInt(selected)); // send number ID to parent
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Overlay */}
            <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            ></div>

            {/* Modal content */}
            <div className="bg-black/90 backdrop-blur-lg rounded-xl shadow-2xl max-w-md w-full p-6 z-50 relative">
                <h3 className="text-xl font-bold text-white mb-4">
                    Upgrade Package
                </h3>

                <select
                    className="w-full p-2 rounded-lg text-black"
                    value={selected}
                    onChange={(e) => setSelected(e.target.value)}
                >
                    <option value="">Select a package</option>
                    {packages.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                            {pkg.name} - ${pkg.price} ({pkg.duration}{" "}
                            {pkg.duration_unit})
                        </option>
                    ))}
                </select>

                <div className="mt-6 flex justify-end space-x-3">
                    <button
                        className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
                        onClick={handleConfirm}
                    >
                        Upgrade
                    </button>
                </div>
            </div>
        </div>
    );
}
