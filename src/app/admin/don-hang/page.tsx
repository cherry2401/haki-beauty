"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
    Search,
    Eye,
    Clock,
    Truck,
    CheckCircle,
    XCircle,
    RefreshCw,
    Package,
} from "lucide-react";
import { cn } from "@/lib/cn";
import OrderDetailSheet from "@/components/admin/OrderDetailSheet";

/* ================================
   TYPES
   ================================ */

interface OrderItem {
    id: string;
    name: string;
    quantity: number;
    price: number;
}

interface Order {
    id: string;
    code: string;
    fullName: string;
    phone: string;
    email?: string;
    address: string;
    ward: string;
    district: string;
    province: string;
    note?: string;
    subtotal: number;
    shippingFee: number;
    discount: number;
    total: number;
    status: string;
    paymentMethod: string;
    createdAt: string;
    items: OrderItem[];
}

/* ================================
   CONFIG
   ================================ */

const statusConfig: Record<string, { label: string; icon: typeof Clock; color: string }> = {
    PENDING: {
        label: "Chờ xử lý",
        icon: Clock,
        color: "bg-yellow-100 text-yellow-700",
    },
    CONFIRMED: {
        label: "Đã xác nhận",
        icon: Package,
        color: "bg-purple-100 text-purple-700",
    },
    SHIPPING: {
        label: "Đang giao",
        icon: Truck,
        color: "bg-blue-100 text-blue-700",
    },
    COMPLETED: {
        label: "Đã giao",
        icon: CheckCircle,
        color: "bg-green-100 text-green-700",
    },
    CANCELLED: {
        label: "Đã hủy",
        icon: XCircle,
        color: "bg-red-100 text-red-700",
    },
};

const paymentMethodLabels: Record<string, string> = {
    cod: "COD",
    bank: "Chuyển khoản",
    momo: "MoMo",
    vnpay: "VNPay",
};

/* ================================
   ORDERS PAGE
   ================================ */

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [sheetOpen, setSheetOpen] = useState(false);

    // Fetch orders from API
    const fetchOrders = useCallback(async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (statusFilter !== "all") params.set("status", statusFilter);
            if (search) params.set("search", search);

            const res = await fetch(`/api/admin/orders?${params}`);
            const data = await res.json();

            if (data.success) {
                setOrders(data.orders);
            }
        } catch (error) {
            console.error("Failed to fetch orders:", error);
        } finally {
            setLoading(false);
        }
    }, [search, statusFilter]);

    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]);

    // Calculate stats
    const statsCounts = {
        PENDING: orders.filter((o) => o.status === "PENDING").length,
        SHIPPING: orders.filter((o) => o.status === "SHIPPING").length,
        COMPLETED: orders.filter((o) => o.status === "COMPLETED").length,
        CANCELLED: orders.filter((o) => o.status === "CANCELLED").length,
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="font-serif text-2xl font-semibold text-gray-900">
                        Đơn hàng
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Quản lý {orders.length} đơn hàng
                    </p>
                </div>
                <button
                    onClick={fetchOrders}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition-colors"
                >
                    <RefreshCw className={cn("w-4 h-4", loading && "animate-spin")} />
                    Làm mới
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {(["PENDING", "SHIPPING", "COMPLETED", "CANCELLED"] as const).map((key, idx) => {
                    const config = statusConfig[key];
                    const count = statsCounts[key];
                    const Icon = config.icon;
                    return (
                        <motion.div
                            key={key}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className={cn(
                                "bg-white rounded-xl p-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow",
                                statusFilter === key.toLowerCase() && "ring-2 ring-[var(--color-sage)]"
                            )}
                            onClick={() => setStatusFilter(key.toLowerCase() === statusFilter ? "all" : key.toLowerCase())}
                        >
                            <div className="flex items-center gap-3">
                                <div className={cn("p-2 rounded-lg", config.color)}>
                                    <Icon className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-2xl font-semibold">{count}</p>
                                    <p className="text-xs text-gray-500">{config.label}</p>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Filters */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-2xl p-4 shadow-sm"
            >
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Tìm theo mã đơn, tên hoặc SĐT..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                        />
                    </div>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] bg-white"
                    >
                        <option value="all">Tất cả trạng thái</option>
                        <option value="pending">Chờ xử lý</option>
                        <option value="confirmed">Đã xác nhận</option>
                        <option value="shipping">Đang giao</option>
                        <option value="completed">Đã giao</option>
                        <option value="cancelled">Đã hủy</option>
                    </select>
                </div>
            </motion.div>

            {/* Orders Table */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white rounded-2xl shadow-sm overflow-hidden"
            >
                {loading ? (
                    <div className="p-12 text-center">
                        <RefreshCw className="w-8 h-8 animate-spin mx-auto text-gray-400" />
                        <p className="mt-2 text-gray-500">Đang tải...</p>
                    </div>
                ) : orders.length === 0 ? (
                    <div className="p-12 text-center">
                        <Package className="w-12 h-12 mx-auto text-gray-300" />
                        <p className="mt-2 text-gray-500">Chưa có đơn hàng nào</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Mã đơn</th>
                                    <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Khách hàng</th>
                                    <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Sản phẩm</th>
                                    <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Tổng tiền</th>
                                    <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Thanh toán</th>
                                    <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Trạng thái</th>
                                    <th className="text-left py-4 px-6 text-sm font-medium text-gray-500"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((order) => {
                                    const status = statusConfig[order.status] || statusConfig.PENDING;
                                    const Icon = status.icon;
                                    return (
                                        <tr key={order.id} className="border-t border-gray-100 hover:bg-gray-50">
                                            <td className="py-4 px-6">
                                                <p className="font-medium text-gray-900">#{order.code}</p>
                                                <p className="text-xs text-gray-500">
                                                    {new Date(order.createdAt).toLocaleString("vi-VN")}
                                                </p>
                                            </td>
                                            <td className="py-4 px-6">
                                                <p className="font-medium text-gray-900">{order.fullName}</p>
                                                <p className="text-sm text-gray-500">{order.phone}</p>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className="text-sm text-gray-600">{order.items.length} sản phẩm</span>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className="font-semibold text-gray-900">
                                                    {new Intl.NumberFormat("vi-VN").format(order.total)}đ
                                                </span>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className="text-sm text-gray-600">
                                                    {paymentMethodLabels[order.paymentMethod] || order.paymentMethod}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className={cn("inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full", status.color)}>
                                                    <Icon className="w-3 h-3" />
                                                    {status.label}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6">
                                                <button
                                                    onClick={() => {
                                                        setSelectedOrder(order);
                                                        setSheetOpen(true);
                                                    }}
                                                    className="p-2 hover:bg-gray-100 rounded-lg"
                                                >
                                                    <Eye className="w-4 h-4 text-gray-500" />
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </motion.div>

            {/* Order Detail Sheet */}
            <OrderDetailSheet
                order={selectedOrder}
                open={sheetOpen}
                onClose={() => setSheetOpen(false)}
                onStatusUpdate={fetchOrders}
            />
        </div>
    );
}
