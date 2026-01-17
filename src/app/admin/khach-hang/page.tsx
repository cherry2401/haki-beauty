"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    Search,
    Users,
    ShoppingBag,
    Mail,
    Phone,
    MoreHorizontal,
} from "lucide-react";

/* ================================
   MOCK DATA
   ================================ */

const mockCustomers = [
    {
        id: "1",
        name: "Nguyễn Văn A",
        email: "nguyenvana@gmail.com",
        phone: "0901234567",
        orders: 12,
        totalSpent: 5250000,
        lastOrder: "2024-01-13",
        avatar: null,
    },
    {
        id: "2",
        name: "Trần Thị B",
        email: "tranthib@gmail.com",
        phone: "0912345678",
        orders: 8,
        totalSpent: 3800000,
        lastOrder: "2024-01-10",
        avatar: null,
    },
    {
        id: "3",
        name: "Lê Văn C",
        email: "levanc@gmail.com",
        phone: "0923456789",
        orders: 5,
        totalSpent: 1650000,
        lastOrder: "2024-01-05",
        avatar: null,
    },
    {
        id: "4",
        name: "Phạm Thị D",
        email: "phamthid@gmail.com",
        phone: "0934567890",
        orders: 3,
        totalSpent: 980000,
        lastOrder: "2024-01-02",
        avatar: null,
    },
    {
        id: "5",
        name: "Hoàng Văn E",
        email: "hoangvane@gmail.com",
        phone: "0945678901",
        orders: 15,
        totalSpent: 8200000,
        lastOrder: "2024-01-12",
        avatar: null,
    },
];

/* ================================
   CUSTOMERS PAGE
   ================================ */

export default function CustomersPage() {
    const [search, setSearch] = useState("");

    const filteredCustomers = mockCustomers.filter((customer) =>
        customer.name.toLowerCase().includes(search.toLowerCase()) ||
        customer.email.toLowerCase().includes(search.toLowerCase()) ||
        customer.phone.includes(search)
    );

    const totalRevenue = mockCustomers.reduce((acc, c) => acc + c.totalSpent, 0);
    const totalOrders = mockCustomers.reduce((acc, c) => acc + c.orders, 0);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="font-serif text-2xl font-semibold text-gray-900">
                    Khách hàng
                </h1>
                <p className="text-gray-500 mt-1">
                    Quản lý {mockCustomers.length} khách hàng
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl p-6 shadow-sm"
                >
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-blue-100">
                            <Users className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Tổng khách hàng</p>
                            <p className="text-2xl font-semibold">{mockCustomers.length}</p>
                        </div>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-2xl p-6 shadow-sm"
                >
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-green-100">
                            <ShoppingBag className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Tổng đơn hàng</p>
                            <p className="text-2xl font-semibold">{totalOrders}</p>
                        </div>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-2xl p-6 shadow-sm"
                >
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-purple-100">
                            <span className="text-xl">💰</span>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Tổng doanh thu</p>
                            <p className="text-2xl font-semibold">
                                {(totalRevenue / 1000000).toFixed(1)}M
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Search */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-2xl p-4 shadow-sm"
            >
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Tìm theo tên, email hoặc số điện thoại..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                    />
                </div>
            </motion.div>

            {/* Customers Table */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-2xl shadow-sm overflow-hidden"
            >
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Khách hàng</th>
                                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Liên hệ</th>
                                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Đơn hàng</th>
                                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Chi tiêu</th>
                                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Lần mua cuối</th>
                                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredCustomers.map((customer) => (
                                <tr key={customer.id} className="border-t border-gray-100 hover:bg-gray-50">
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-[var(--color-sage)] flex items-center justify-center text-white font-medium">
                                                {customer.name.charAt(0)}
                                            </div>
                                            <p className="font-medium text-gray-900">{customer.name}</p>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="space-y-1">
                                            <p className="flex items-center gap-1 text-sm text-gray-600">
                                                <Mail className="w-3 h-3" />
                                                {customer.email}
                                            </p>
                                            <p className="flex items-center gap-1 text-sm text-gray-600">
                                                <Phone className="w-3 h-3" />
                                                {customer.phone}
                                            </p>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <span className="font-medium text-gray-900">{customer.orders}</span>
                                        <span className="text-gray-500"> đơn</span>
                                    </td>
                                    <td className="py-4 px-6">
                                        <span className="font-semibold text-[var(--color-sage)]">
                                            {new Intl.NumberFormat("vi-VN").format(customer.totalSpent)}đ
                                        </span>
                                    </td>
                                    <td className="py-4 px-6 text-sm text-gray-600">
                                        {new Date(customer.lastOrder).toLocaleDateString("vi-VN")}
                                    </td>
                                    <td className="py-4 px-6">
                                        <button className="p-2 hover:bg-gray-100 rounded-lg">
                                            <MoreHorizontal className="w-4 h-4 text-gray-500" />
                                        </button>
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
