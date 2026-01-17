"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

/* ================================
   EMPTY STATE COMPONENT
   Reusable for empty lists
   ================================ */

interface EmptyStateProps {
    icon: LucideIcon;
    title: string;
    description: string;
    actionLabel?: string;
    actionHref?: string;
}

export default function EmptyState({
    icon: Icon,
    title,
    description,
    actionLabel = "Mua sắm ngay",
    actionHref = "/",
}: EmptyStateProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-16 px-4 text-center"
        >
            {/* Icon */}
            <div className="w-24 h-24 rounded-full bg-[var(--color-soft-gray)] flex items-center justify-center mb-6">
                <Icon className="w-12 h-12 text-[var(--color-stone)]" strokeWidth={1.5} />
            </div>

            {/* Title */}
            <h3 className="font-serif text-xl font-semibold text-[var(--color-charcoal)] mb-2">
                {title}
            </h3>

            {/* Description */}
            <p className="text-[var(--color-stone)] mb-6 max-w-sm">
                {description}
            </p>

            {/* Action Button */}
            {actionLabel && actionHref && (
                <Link
                    href={actionHref}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-[var(--color-charcoal)] text-white text-sm font-medium rounded-full hover:bg-[var(--color-sage)] transition-colors"
                >
                    {actionLabel}
                    <span aria-hidden="true">→</span>
                </Link>
            )}
        </motion.div>
    );
}
