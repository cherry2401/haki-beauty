"use client";

import { motion } from "framer-motion";
import { Menu, GripVertical, Plus, Trash2, Edit2 } from "lucide-react";

const mockMenuItems = [
    { id: "1", label: "Chăm sóc da", href: "/cham-soc-da", children: [] },
    { id: "2", label: "Trang điểm", href: "/trang-diem", children: [] },
    { id: "3", label: "Chăm sóc tóc", href: "/cham-soc-toc", children: [] },
    { id: "4", label: "Chăm sóc cơ thể", href: "/cham-soc-co-the", children: [] },
    { id: "5", label: "Thương hiệu", href: "/thuong-hieu", children: [] },
];

export default function MenuManagementPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="font-serif text-2xl font-semibold text-gray-900">
                        Menu & Navigation
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Chỉnh sửa menu header và footer
                    </p>
                </div>
                <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--color-sage)] text-white font-medium rounded-xl hover:bg-[var(--color-sage)]/90">
                    <Plus className="w-5 h-5" />
                    Thêm menu
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Header Menu */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl p-6 shadow-sm"
                >
                    <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <Menu className="w-5 h-5" />
                        Menu Header
                    </h2>
                    <div className="space-y-2">
                        {mockMenuItems.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl group"
                            >
                                <GripVertical className="w-4 h-4 text-gray-400 cursor-grab" />
                                <span className="flex-1 font-medium text-gray-900">
                                    {item.label}
                                </span>
                                <span className="text-sm text-gray-500">{item.href}</span>
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-1.5 hover:bg-gray-200 rounded-lg">
                                        <Edit2 className="w-3.5 h-3.5 text-gray-500" />
                                    </button>
                                    <button className="p-1.5 hover:bg-red-100 rounded-lg">
                                        <Trash2 className="w-3.5 h-3.5 text-red-500" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="mt-4 w-full py-2 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 hover:border-[var(--color-sage)] hover:text-[var(--color-sage)] transition-colors">
                        + Thêm mục menu
                    </button>
                </motion.div>

                {/* Footer Menu */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-2xl p-6 shadow-sm"
                >
                    <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <Menu className="w-5 h-5" />
                        Menu Footer
                    </h2>
                    <div className="space-y-2">
                        {[
                            { label: "Về chúng tôi", href: "/ve-chung-toi" },
                            { label: "Chính sách bảo hành", href: "/chinh-sach-bao-hanh" },
                            { label: "Liên hệ", href: "/lien-he" },
                        ].map((item, idx) => (
                            <div
                                key={idx}
                                className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl group"
                            >
                                <GripVertical className="w-4 h-4 text-gray-400 cursor-grab" />
                                <span className="flex-1 font-medium text-gray-900">
                                    {item.label}
                                </span>
                                <span className="text-sm text-gray-500">{item.href}</span>
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-1.5 hover:bg-gray-200 rounded-lg">
                                        <Edit2 className="w-3.5 h-3.5 text-gray-500" />
                                    </button>
                                    <button className="p-1.5 hover:bg-red-100 rounded-lg">
                                        <Trash2 className="w-3.5 h-3.5 text-red-500" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="mt-4 w-full py-2 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 hover:border-[var(--color-sage)] hover:text-[var(--color-sage)] transition-colors">
                        + Thêm mục menu
                    </button>
                </motion.div>
            </div>
        </div>
    );
}
