"use client";

import { motion } from "framer-motion";
import {
    Package,
    ShoppingCart,
    Users,
    TrendingUp,
    DollarSign,
    ArrowUpRight,
    ArrowDownRight,
} from "lucide-react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

/* ================================
   MOCK DATA
   ================================ */

const stats = [
    {
        label: "Doanh thu hôm nay",
        value: "12.500.000đ",
        change: "+15%",
        isPositive: true,
        icon: DollarSign,
        color: "bg-green-500",
    },
    {
        label: "Đơn hàng mới",
        value: "23",
        change: "+8%",
        isPositive: true,
        icon: ShoppingCart,
        color: "bg-blue-500",
    },
    {
        label: "Sản phẩm",
        value: "156",
        change: "+3",
        isPositive: true,
        icon: Package,
        color: "bg-purple-500",
    },
    {
        label: "Khách hàng",
        value: "1.234",
        change: "+12%",
        isPositive: true,
        icon: Users,
        color: "bg-orange-500",
    },
];

const chartData = [
    { name: "T2", revenue: 4000000 },
    { name: "T3", revenue: 3000000 },
    { name: "T4", revenue: 5000000 },
    { name: "T5", revenue: 4500000 },
    { name: "T6", revenue: 6000000 },
    { name: "T7", revenue: 8500000 },
    { name: "CN", revenue: 12500000 },
];

const recentOrders = [
    { id: "ORD-001234", customer: "Nguyễn Văn A", total: 850000, status: "pending" },
    { id: "ORD-001233", customer: "Trần Thị B", total: 1250000, status: "shipping" },
    { id: "ORD-001232", customer: "Lê Văn C", total: 420000, status: "delivered" },
    { id: "ORD-001231", customer: "Phạm Thị D", total: 680000, status: "pending" },
];

const topProducts = [
    { name: "Serum Vitamin C 20%", sold: 156, revenue: 65520000 },
    { name: "Kem Chống Nắng SPF50+", sold: 134, revenue: 87100000 },
    { name: "Son Kem Lì Velvet", sold: 98, revenue: 27440000 },
    { name: "Nước Tẩy Trang Micellar", sold: 87, revenue: 33060000 },
];

/* ================================
   DASHBOARD PAGE
   ================================ */

export default function AdminDashboard() {
    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="font-serif text-2xl font-semibold text-gray-900">
                    Tổng quan
                </h1>
                <p className="text-gray-500 mt-1">
                    Chào mừng trở lại! Đây là tình hình shop hôm nay.
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-6 shadow-sm"
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm text-gray-500">{stat.label}</p>
                                    <p className="text-2xl font-semibold mt-1">{stat.value}</p>
                                </div>
                                <div className={`p-3 rounded-xl ${stat.color}`}>
                                    <Icon className="w-5 h-5 text-white" />
                                </div>
                            </div>
                            <div className="flex items-center gap-1 mt-3">
                                {stat.isPositive ? (
                                    <ArrowUpRight className="w-4 h-4 text-green-500" />
                                ) : (
                                    <ArrowDownRight className="w-4 h-4 text-red-500" />
                                )}
                                <span
                                    className={`text-sm font-medium ${stat.isPositive ? "text-green-500" : "text-red-500"
                                        }`}
                                >
                                    {stat.change}
                                </span>
                                <span className="text-sm text-gray-400">vs tuần trước</span>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Charts & Tables Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm"
                >
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="font-semibold text-gray-900">Doanh thu tuần này</h3>
                            <p className="text-sm text-gray-500">Tổng: 43.500.000đ</p>
                        </div>
                        <div className="flex items-center gap-2 text-green-500 text-sm font-medium">
                            <TrendingUp className="w-4 h-4" />
                            +23% so với tuần trước
                        </div>
                    </div>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6B8E7B" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#6B8E7B" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
                                />
                                <Tooltip
                                    formatter={(value) => [
                                        new Intl.NumberFormat("vi-VN").format(value as number) + "đ",
                                        "Doanh thu",
                                    ]}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#6B8E7B"
                                    strokeWidth={2}
                                    fillOpacity={1}
                                    fill="url(#colorRevenue)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Top Products */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-white rounded-2xl p-6 shadow-sm"
                >
                    <h3 className="font-semibold text-gray-900 mb-4">Sản phẩm bán chạy</h3>
                    <div className="space-y-4">
                        {topProducts.map((product, index) => (
                            <div key={product.name} className="flex items-center gap-3">
                                <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-600">
                                    {index + 1}
                                </span>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900 truncate">
                                        {product.name}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {product.sold} đã bán
                                    </p>
                                </div>
                                <span className="text-sm font-medium text-[var(--color-sage)]">
                                    {(product.revenue / 1000000).toFixed(1)}M
                                </span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Recent Orders */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white rounded-2xl p-6 shadow-sm"
            >
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900">Đơn hàng gần đây</h3>
                    <a href="/admin/don-hang" className="text-sm text-[var(--color-sage)] hover:underline">
                        Xem tất cả →
                    </a>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-100">
                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Mã đơn</th>
                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Khách hàng</th>
                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Tổng tiền</th>
                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Trạng thái</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentOrders.map((order) => (
                                <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50">
                                    <td className="py-3 px-4 text-sm font-medium text-gray-900">{order.id}</td>
                                    <td className="py-3 px-4 text-sm text-gray-600">{order.customer}</td>
                                    <td className="py-3 px-4 text-sm font-medium">
                                        {new Intl.NumberFormat("vi-VN").format(order.total)}đ
                                    </td>
                                    <td className="py-3 px-4">
                                        <span
                                            className={`px-2 py-1 text-xs font-medium rounded-full ${order.status === "delivered"
                                                ? "bg-green-100 text-green-700"
                                                : order.status === "shipping"
                                                    ? "bg-blue-100 text-blue-700"
                                                    : "bg-yellow-100 text-yellow-700"
                                                }`}
                                        >
                                            {order.status === "delivered"
                                                ? "Đã giao"
                                                : order.status === "shipping"
                                                    ? "Đang giao"
                                                    : "Chờ xử lý"}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </div>
    );
}
