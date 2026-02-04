import Header from "@/Components/Frontend/Header";
import { usePage } from "@inertiajs/react";
import { useEffect } from "react";
import { Toaster, toast } from "react-hot-toast";

export default function AppLayout({ children }) {
    const { flash } = usePage().props;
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
            <Header />
            <main className="pt-0">{children}</main>{" "}
            <Toaster position="top-right" reverseOrder={false} />
        </>
    );
}
