"use client";

import { usePathname } from "next/navigation";
import { Toaster } from "sonner";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import FloatingContactButton from "@/components/layout/FloatingContactButton";

export default function ClientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const isAdminRoute = pathname?.startsWith("/admin");

    // Admin routes have their own layout - don't show main site header/footer
    if (isAdminRoute) {
        return (
            <>
                {children}
                <Toaster
                    position="top-center"
                    toastOptions={{
                        style: {
                            background: "#fff",
                            color: "#000",
                            border: "1px solid #e5e7eb",
                            borderRadius: "8px",
                            padding: "12px",
                            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                            fontFamily: "var(--font-inter), system-ui, sans-serif",
                        },
                    }}
                />
            </>
        );
    }

    // Regular site layout with header, footer, etc.
    return (
        <>
            <Header />
            <main className="pb-14 md:pb-0">{children}</main>
            <Footer />
            <CartDrawer />
            <MobileBottomNav />
            <FloatingContactButton phoneNumber="0901234567" />
            <Toaster
                position="top-center"
                toastOptions={{
                    style: {
                        background: "#fff",
                        color: "#000",
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                        padding: "12px",
                        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                        fontFamily: "var(--font-inter), system-ui, sans-serif",
                    },
                }}
            />
        </>
    );
}

