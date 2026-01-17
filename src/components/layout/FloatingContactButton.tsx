"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

/* ================================
   FLOATING CONTACT BUTTON (Zalo)
   ================================ */

interface FloatingContactButtonProps {
    phoneNumber?: string;
    className?: string;
}

// Zalo Icon SVG
function ZaloIcon({ className }: { className?: string }) {
    return (
        <svg
            className={className}
            viewBox="0 0 48 48"
            fill="currentColor"
        >
            <path d="M24 4C12.954 4 4 12.954 4 24s8.954 20 20 20 20-8.954 20-20S35.046 4 24 4zm9.707 14.293c.391.391.391 1.024 0 1.414l-4 4a1 1 0 01-1.414 0l-2-2-2.586 2.586a1 1 0 01-1.414 0l-2.586-2.586-2 2a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0l2 2 2.586-2.586a1 1 0 011.414 0l2.586 2.586 2-2a1 1 0 011.414 0l4 4z" />
        </svg>
    );
}

export default function FloatingContactButton({
    phoneNumber = "0901234567",
    className,
}: FloatingContactButtonProps) {
    const handleClick = () => {
        window.open(`https://zalo.me/${phoneNumber}`, "_blank");
    };

    return (
        <motion.button
            onClick={handleClick}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1, type: "spring", stiffness: 200 }}
            className={cn(
                "fixed z-50 md:hidden",
                "bottom-20 right-4",
                "w-12 h-12 rounded-full",
                "bg-[#0068FF] hover:bg-[#0055DD]",
                "flex items-center justify-center",
                "shadow-lg shadow-blue-500/30",
                "active:scale-95 transition-transform",
                className
            )}
            aria-label="Liên hệ qua Zalo"
        >
            {/* Animated ring */}
            <span className="absolute inset-0 rounded-full bg-[#0068FF] animate-ping opacity-30" />

            {/* Icon */}
            <svg
                className="h-6 w-6 text-white relative z-10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
        </motion.button>
    );
}
