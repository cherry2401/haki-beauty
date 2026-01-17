"use client";

import { motion } from "framer-motion";
import { Package, Clock, CheckCircle, PackageOpen, XCircle, Truck } from "lucide-react";
import EmptyState from "@/components/ui/EmptyState";
import Link from "next/link";

interface OrderItem {
    id: string;
    name: string;
}

export interface Order {
    id: string;
    code: string;
    createdAt: Date;
    status: string;
    total: number;
    items: OrderItem[];
}

interface OrderListClientProps {
    orders: Order[];
}

const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
    PENDING: { label: "Chờ xử lý", color: "bg-yellow-100 text-yellow-700", icon: Clock },
    CONFIRMED: { label: "Đã xác nhận", color: "bg-purple-100 text-purple-700", icon: Package },
    SHIPPING: { label: "Đang giao", color: "bg-blue-100 text-blue-700", icon: Truck },
    COMPLETED: { label: "Hoàn thành", color: "bg-green-100 text-green-700", icon: CheckCircle },
    CANCELLED: { label: "Đã hủy", color: "bg-red-100 text-red-700", icon: XCircle },
};

export default function OrderListClient({ orders }: OrderListClientProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm p-6 md:p-8"
        >
            <h2 className="font-serif text-xl font-semibold text-[var(--color-charcoal)] mb-6">
                Lịch sử đơn hàng
            </h2>

            {orders.length === 0 ? (
                <EmptyState
                    icon={PackageOpen}
                    title="Chưa có đơn hàng nào"
                    description="Bạn chưa đặt đơn hàng nào. Hãy khám phá các sản phẩm tuyệt vời của chúng tôi!"
                    actionLabel="Mua sắm ngay"
                    actionHref="/"
                />
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => {
                        const status = statusConfig[order.status] || statusConfig["PENDING"];
                        const StatusIcon = status.icon;

                        return (
                            <div
                                key={order.id}
                                className="border border-gray-200 rounded-xl p-4 hover:border-[var(--color-sage)] transition-colors"
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium text-[var(--color-charcoal)]">
                                        #{order.code}
                                    </span>
                                    <span
                                        className={`px-3 py-1 text-xs font-medium rounded-full flex items-center gap-1 ${status.color}`}
                                    >
                                        <StatusIcon className="w-3 h-3" />
                                        {status.label}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between text-sm text-[var(--color-stone)]">
                                    <span>
                                        {new Date(order.createdAt).toLocaleDateString("vi-VN")} · {order.items.length} sản phẩm
                                    </span>
                                    <span className="font-semibold text-[var(--color-rose)]">
                                        {new Intl.NumberFormat("vi-VN").format(order.total)}đ
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </motion.div>
    );
}
