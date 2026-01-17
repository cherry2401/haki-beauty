"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    Plus,
    Ticket,
    Copy,
    Trash2,
    ToggleLeft,
    ToggleRight,
} from "lucide-react";
import { cn } from "@/lib/cn";

/* ================================
   MOCK DATA
   ================================ */

const mockVouchers = [
    {
        id: "1",
        code: "WELCOME10",
        type: "percentage" as const,
        value: 10,
        minOrder: 200000,
        maxDiscount: 50000,
        usageLimit: 100,
        usedCount: 45,
        startDate: "2024-01-01",
        endDate: "2024-12-31",
        isActive: true,
    },
    {
        id: "2",
        code: "FREESHIP",
        type: "fixed" as const,
        value: 30000,
        minOrder: 300000,
        maxDiscount: null,
        usageLimit: 500,
        usedCount: 234,
        startDate: "2024-01-01",
        endDate: "2024-06-30",
        isActive: true,
    },
    {
        id: "3",
        code: "NEWYEAR50",
        type: "percentage" as const,
        value: 50,
        minOrder: 500000,
        maxDiscount: 200000,
        usageLimit: 50,
        usedCount: 50,
        startDate: "2024-01-01",
        endDate: "2024-01-15",
        isActive: false,
    },
];

/* ================================
   VOUCHER PAGE
   ================================ */

export default function VoucherPage() {
    const [vouchers, setVouchers] = useState(mockVouchers);
    const [showModal, setShowModal] = useState(false);

    const toggleVoucher = (id: string) => {
        setVouchers((prev) =>
            prev.map((v) => (v.id === id ? { ...v, isActive: !v.isActive } : v))
        );
    };

    const copyCode = (code: string) => {
        navigator.clipboard.writeText(code);
        alert(`Đã copy: ${code}`);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="font-serif text-2xl font-semibold text-gray-900">
                        Mã giảm giá
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Quản lý voucher và coupon
                    </p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--color-sage)] text-white font-medium rounded-xl hover:bg-[var(--color-sage)]/90"
                >
                    <Plus className="w-5 h-5" />
                    Thêm voucher
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl p-6 shadow-sm"
                >
                    <p className="text-sm text-gray-500">Tổng voucher</p>
                    <p className="text-3xl font-semibold mt-1">{vouchers.length}</p>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-2xl p-6 shadow-sm"
                >
                    <p className="text-sm text-gray-500">Đang hoạt động</p>
                    <p className="text-3xl font-semibold mt-1 text-green-600">
                        {vouchers.filter((v) => v.isActive).length}
                    </p>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-2xl p-6 shadow-sm"
                >
                    <p className="text-sm text-gray-500">Đã sử dụng</p>
                    <p className="text-3xl font-semibold mt-1 text-blue-600">
                        {vouchers.reduce((acc, v) => acc + v.usedCount, 0)}
                    </p>
                </motion.div>
            </div>

            {/* Voucher List */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-2xl shadow-sm overflow-hidden"
            >
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Mã</th>
                                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Giá trị</th>
                                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Điều kiện</th>
                                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Sử dụng</th>
                                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Thời hạn</th>
                                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Trạng thái</th>
                                <th className="text-left py-4 px-6 text-sm font-medium text-gray-500"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {vouchers.map((voucher) => (
                                <tr key={voucher.id} className="border-t border-gray-100 hover:bg-gray-50">
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-2">
                                            <Ticket className="w-4 h-4 text-[var(--color-sage)]" />
                                            <code className="font-mono font-semibold text-gray-900">
                                                {voucher.code}
                                            </code>
                                            <button
                                                onClick={() => copyCode(voucher.code)}
                                                className="p-1 hover:bg-gray-100 rounded"
                                            >
                                                <Copy className="w-3 h-3 text-gray-400" />
                                            </button>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <span className="font-semibold text-red-600">
                                            {voucher.type === "percentage"
                                                ? `-${voucher.value}%`
                                                : `-${new Intl.NumberFormat("vi-VN").format(voucher.value)}đ`}
                                        </span>
                                        {voucher.maxDiscount && (
                                            <p className="text-xs text-gray-500">
                                                Tối đa {new Intl.NumberFormat("vi-VN").format(voucher.maxDiscount)}đ
                                            </p>
                                        )}
                                    </td>
                                    <td className="py-4 px-6 text-sm text-gray-600">
                                        Đơn từ {new Intl.NumberFormat("vi-VN").format(voucher.minOrder)}đ
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-2">
                                            <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-[var(--color-sage)]"
                                                    style={{
                                                        width: `${(voucher.usedCount / voucher.usageLimit) * 100}%`,
                                                    }}
                                                />
                                            </div>
                                            <span className="text-sm text-gray-600">
                                                {voucher.usedCount}/{voucher.usageLimit}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 text-sm text-gray-600">
                                        {new Date(voucher.endDate).toLocaleDateString("vi-VN")}
                                    </td>
                                    <td className="py-4 px-6">
                                        <button
                                            onClick={() => toggleVoucher(voucher.id)}
                                            className={cn(
                                                "flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full transition-colors",
                                                voucher.isActive
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-gray-100 text-gray-700"
                                            )}
                                        >
                                            {voucher.isActive ? (
                                                <><ToggleRight className="w-4 h-4" />Bật</>
                                            ) : (
                                                <><ToggleLeft className="w-4 h-4" />Tắt</>
                                            )}
                                        </button>
                                    </td>
                                    <td className="py-4 px-6">
                                        <button className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                                            <Trash2 className="w-4 h-4" />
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
