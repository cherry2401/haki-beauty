"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";
import { cn } from "@/lib/cn";

/* ================================
   TYPE DEFINITIONS
   ================================ */

interface AccordionItem {
    id: string;
    title: string;
    content: React.ReactNode;
}

interface ProductAccordionProps {
    items?: AccordionItem[];
    defaultOpenId?: string;
    className?: string;
}

/* ================================
   DEFAULT CONTENT DATA
   ================================ */

const defaultItems: AccordionItem[] = [
    {
        id: "description",
        title: "Mô tả chi tiết",
        content: (
            <div className="space-y-4 text-[var(--color-stone)]">
                <p>
                    Serum Vitamin C 20% Pure Brightening là sản phẩm chăm sóc da cao cấp,
                    được nghiên cứu và phát triển với công thức độc quyền giúp làm sáng da,
                    mờ thâm nám và đều màu da hiệu quả.
                </p>
                <p>
                    Với nồng độ Vitamin C nguyên chất 20% (L-Ascorbic Acid) ổn định,
                    sản phẩm thẩm thấu nhanh vào da, kích thích sản sinh collagen và
                    bảo vệ da khỏi tác hại của môi trường.
                </p>
                <h4 className="font-semibold text-[var(--color-charcoal)] pt-2">Công dụng chính:</h4>
                <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>Làm sáng da, đều màu da rõ rệt sau 2-4 tuần</li>
                    <li>Mờ thâm nám, tàn nhang hiệu quả</li>
                    <li>Chống oxy hóa, bảo vệ da khỏi gốc tự do</li>
                    <li>Kích thích sản sinh collagen, làm săn chắc da</li>
                    <li>Cải thiện kết cấu và độ đàn hồi của da</li>
                </ul>
            </div>
        ),
    },
    {
        id: "ingredients",
        title: "Thành phần (Ingredients)",
        content: (
            <div className="space-y-4">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-[var(--color-warm-gray)]">
                                <th className="text-left py-2 pr-4 font-semibold text-[var(--color-charcoal)]">Thành phần</th>
                                <th className="text-left py-2 font-semibold text-[var(--color-charcoal)]">Công dụng</th>
                            </tr>
                        </thead>
                        <tbody className="text-[var(--color-stone)]">
                            <tr className="border-b border-[var(--color-warm-gray)]/50">
                                <td className="py-2.5 pr-4 font-medium">L-Ascorbic Acid 20%</td>
                                <td className="py-2.5">Vitamin C nguyên chất, làm sáng da mạnh mẽ</td>
                            </tr>
                            <tr className="border-b border-[var(--color-warm-gray)]/50">
                                <td className="py-2.5 pr-4 font-medium">Hyaluronic Acid</td>
                                <td className="py-2.5">Cấp ẩm sâu, duy trì độ ẩm cho da</td>
                            </tr>
                            <tr className="border-b border-[var(--color-warm-gray)]/50">
                                <td className="py-2.5 pr-4 font-medium">Vitamin E</td>
                                <td className="py-2.5">Chống oxy hóa, bảo vệ da</td>
                            </tr>
                            <tr className="border-b border-[var(--color-warm-gray)]/50">
                                <td className="py-2.5 pr-4 font-medium">Ferulic Acid</td>
                                <td className="py-2.5">Tăng cường hiệu quả Vitamin C</td>
                            </tr>
                            <tr>
                                <td className="py-2.5 pr-4 font-medium">Niacinamide</td>
                                <td className="py-2.5">Làm đều màu da, se khít lỗ chân lông</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="text-xs text-[var(--color-stone)] italic">
                    * Không chứa Paraben, Sulfate, Alcohol, hương liệu nhân tạo.
                </p>
            </div>
        ),
    },
    {
        id: "usage",
        title: "Hướng dẫn sử dụng",
        content: (
            <div className="space-y-4 text-[var(--color-stone)]">
                <div className="space-y-3">
                    <div className="flex gap-3">
                        <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[var(--color-sage)] text-white text-sm font-semibold flex items-center justify-center">1</span>
                        <div>
                            <p className="font-medium text-[var(--color-charcoal)]">Làm sạch da</p>
                            <p className="text-sm">Rửa mặt với sữa rửa mặt phù hợp, lau khô nhẹ nhàng.</p>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[var(--color-sage)] text-white text-sm font-semibold flex items-center justify-center">2</span>
                        <div>
                            <p className="font-medium text-[var(--color-charcoal)]">Dùng toner (nếu có)</p>
                            <p className="text-sm">Cân bằng pH da trước khi dùng serum.</p>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[var(--color-sage)] text-white text-sm font-semibold flex items-center justify-center">3</span>
                        <div>
                            <p className="font-medium text-[var(--color-charcoal)]">Thoa serum</p>
                            <p className="text-sm">Lấy 3-4 giọt, massage nhẹ nhàng theo chiều từ dưới lên trên.</p>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[var(--color-sage)] text-white text-sm font-semibold flex items-center justify-center">4</span>
                        <div>
                            <p className="font-medium text-[var(--color-charcoal)]">Dưỡng ẩm & Chống nắng</p>
                            <p className="text-sm">Đợi serum thấm, thoa kem dưỡng. Ban ngày nhớ dùng kem chống nắng SPF30+.</p>
                        </div>
                    </div>
                </div>
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200">
                    <p className="text-sm text-amber-800">
                        <strong>Lưu ý:</strong> Sử dụng 1-2 lần/ngày. Nếu lần đầu sử dụng, nên thử trên vùng da nhỏ trước.
                        Tránh tiếp xúc trực tiếp với ánh nắng mặt trời khi dùng sản phẩm.
                    </p>
                </div>
            </div>
        ),
    },
];

/* ================================
   ACCORDION COMPONENT
   ================================ */

export default function ProductAccordion({
    items = defaultItems,
    defaultOpenId = "description",
    className,
}: ProductAccordionProps) {
    const [openId, setOpenId] = useState<string | null>(defaultOpenId);

    const toggleItem = (id: string) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <div className={cn("divide-y divide-[var(--color-warm-gray)]/50", className)}>
            {items.map((item) => {
                const isOpen = openId === item.id;

                return (
                    <div key={item.id} className="py-1">
                        {/* Accordion Header */}
                        <button
                            onClick={() => toggleItem(item.id)}
                            className={cn(
                                "w-full flex items-center justify-between py-4",
                                "text-left transition-colors",
                                "hover:text-[var(--color-sage)]",
                                isOpen && "text-[var(--color-sage)]"
                            )}
                            aria-expanded={isOpen}
                        >
                            <span className="font-semibold text-[var(--color-charcoal)]">
                                {item.title}
                            </span>
                            <motion.div
                                animate={{ rotate: isOpen ? 45 : 0 }}
                                transition={{ duration: 0.2 }}
                                className="flex-shrink-0 ml-4"
                            >
                                <Plus className={cn(
                                    "h-5 w-5 transition-colors",
                                    isOpen ? "text-[var(--color-sage)]" : "text-[var(--color-stone)]"
                                )} />
                            </motion.div>
                        </button>

                        {/* Accordion Content */}
                        <AnimatePresence initial={false}>
                            {isOpen && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                    className="overflow-hidden"
                                >
                                    <div className="pb-5 pr-8">
                                        {item.content}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                );
            })}
        </div>
    );
}
