"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
    Plus,
    Search,
    X,
    Check,
    Percent,
    Calendar,
    Package,
    Clock,
    Play,
    Pause,
} from "lucide-react";
import { cn } from "@/lib/cn";

/* ================================
   FORM SCHEMA
   ================================ */

const campaignSchema = z.object({
    name: z.string().min(1, "Tên chiến dịch là bắt buộc"),
    startTime: z.string().min(1, "Thời gian bắt đầu là bắt buộc"),
    endTime: z.string().min(1, "Thời gian kết thúc là bắt buộc"),
    discountType: z.enum(["percentage", "fixed"]),
    discountValue: z.number().min(1, "Giá trị giảm phải lớn hơn 0"),
});

type CampaignFormData = z.infer<typeof campaignSchema>;

/* ================================
   MOCK DATA
   ================================ */

const mockProducts = [
    { id: "1", name: "Serum Vitamin C 20%", price: 520000, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=80&h=80&fit=crop" },
    { id: "2", name: "Kem Chống Nắng SPF50+", price: 650000, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=80&h=80&fit=crop" },
    { id: "3", name: "Son Kem Lì Velvet", price: 350000, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=80&h=80&fit=crop" },
    { id: "4", name: "Nước Tẩy Trang Micellar", price: 380000, image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=80&h=80&fit=crop" },
    { id: "5", name: "Kem Dưỡng Ẩm Ceramide", price: 580000, image: "https://images.unsplash.com/photo-1570194065650-d99fb4b38b8f?w=80&h=80&fit=crop" },
];

const mockCampaigns = [
    {
        id: "1",
        name: "Flash Sale Cuối Tuần",
        startTime: "2024-01-13T10:00",
        endTime: "2024-01-14T22:00",
        discountType: "percentage" as const,
        discountValue: 30,
        productCount: 12,
        status: "active" as const,
    },
    {
        id: "2",
        name: "Sale Tết Nguyên Đán",
        startTime: "2024-02-01T00:00",
        endTime: "2024-02-15T23:59",
        discountType: "percentage" as const,
        discountValue: 50,
        productCount: 25,
        status: "scheduled" as const,
    },
    {
        id: "3",
        name: "Flash Sale 12.12",
        startTime: "2023-12-12T00:00",
        endTime: "2023-12-12T23:59",
        discountType: "fixed" as const,
        discountValue: 100000,
        productCount: 8,
        status: "ended" as const,
    },
];

/* ================================
   CAMPAIGN PAGE
   ================================ */

export default function CampaignPage() {
    const [showModal, setShowModal] = useState(false);
    const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
    const [productSearch, setProductSearch] = useState("");
    const [campaigns] = useState(mockCampaigns);

    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors },
    } = useForm<CampaignFormData>({
        resolver: zodResolver(campaignSchema),
        defaultValues: {
            discountType: "percentage",
            discountValue: 10,
        },
    });

    const discountType = watch("discountType");
    const discountValue = watch("discountValue");

    const filteredProducts = useMemo(() => {
        return mockProducts.filter((p) =>
            p.name.toLowerCase().includes(productSearch.toLowerCase())
        );
    }, [productSearch]);

    const toggleProduct = (productId: string) => {
        setSelectedProducts((prev) =>
            prev.includes(productId)
                ? prev.filter((id) => id !== productId)
                : [...prev, productId]
        );
    };

    const calculateSalePrice = (originalPrice: number) => {
        if (discountType === "percentage") {
            return originalPrice * (1 - (discountValue || 0) / 100);
        }
        return Math.max(0, originalPrice - (discountValue || 0));
    };

    const onSubmit = (data: CampaignFormData) => {
        console.log("Campaign data:", data);
        console.log("Selected products:", selectedProducts);
        alert("Chiến dịch đã được tạo thành công!");
        setShowModal(false);
        reset();
        setSelectedProducts([]);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="font-serif text-2xl font-semibold text-gray-900">
                        Chiến dịch Sale
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Quản lý các chương trình khuyến mãi
                    </p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--color-sage)] text-white font-medium rounded-xl hover:bg-[var(--color-sage)]/90"
                >
                    <Plus className="w-5 h-5" />
                    Tạo chiến dịch
                </button>
            </div>

            {/* Campaign List */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-sm overflow-hidden"
            >
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Tên chiến dịch</th>
                            <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Thời gian</th>
                            <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Giảm giá</th>
                            <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Sản phẩm</th>
                            <th className="text-left py-4 px-6 text-sm font-medium text-gray-500">Trạng thái</th>
                            <th className="text-left py-4 px-6 text-sm font-medium text-gray-500"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {campaigns.map((campaign) => (
                            <tr key={campaign.id} className="border-t border-gray-100 hover:bg-gray-50">
                                <td className="py-4 px-6">
                                    <p className="font-medium text-gray-900">{campaign.name}</p>
                                </td>
                                <td className="py-4 px-6">
                                    <div className="text-sm text-gray-600">
                                        <p>{new Date(campaign.startTime).toLocaleDateString("vi-VN")}</p>
                                        <p className="text-gray-400">→ {new Date(campaign.endTime).toLocaleDateString("vi-VN")}</p>
                                    </div>
                                </td>
                                <td className="py-4 px-6">
                                    <span className="font-semibold text-red-600">
                                        {campaign.discountType === "percentage"
                                            ? `-${campaign.discountValue}%`
                                            : `-${new Intl.NumberFormat("vi-VN").format(campaign.discountValue)}đ`}
                                    </span>
                                </td>
                                <td className="py-4 px-6">
                                    <span className="text-sm text-gray-600">{campaign.productCount} sản phẩm</span>
                                </td>
                                <td className="py-4 px-6">
                                    <span
                                        className={cn(
                                            "px-3 py-1 text-xs font-medium rounded-full",
                                            campaign.status === "active"
                                                ? "bg-green-100 text-green-700"
                                                : campaign.status === "scheduled"
                                                    ? "bg-blue-100 text-blue-700"
                                                    : "bg-gray-100 text-gray-700"
                                        )}
                                    >
                                        {campaign.status === "active" ? (
                                            <><Play className="w-3 h-3 inline mr-1" />Đang chạy</>
                                        ) : campaign.status === "scheduled" ? (
                                            <><Clock className="w-3 h-3 inline mr-1" />Đã lên lịch</>
                                        ) : (
                                            "Đã kết thúc"
                                        )}
                                    </span>
                                </td>
                                <td className="py-4 px-6">
                                    {campaign.status === "active" && (
                                        <button className="p-2 text-orange-500 hover:bg-orange-50 rounded-lg">
                                            <Pause className="w-4 h-4" />
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </motion.div>

            {/* Create Campaign Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden"
                    >
                        {/* Modal Header */}
                        <div className="flex items-center justify-between p-6 border-b">
                            <h2 className="text-xl font-semibold">Tạo chiến dịch mới</h2>
                            <button
                                onClick={() => setShowModal(false)}
                                className="p-2 hover:bg-gray-100 rounded-lg"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <form onSubmit={handleSubmit(onSubmit)} className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
                            <div className="space-y-6">
                                {/* Campaign Name */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Tên chiến dịch <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        {...register("name")}
                                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                                        placeholder="VD: Flash Sale Cuối Tuần"
                                    />
                                    {errors.name && (
                                        <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                                    )}
                                </div>

                                {/* Time Range */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Bắt đầu <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="datetime-local"
                                            {...register("startTime")}
                                            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Kết thúc <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="datetime-local"
                                            {...register("endTime")}
                                            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                                        />
                                    </div>
                                </div>

                                {/* Discount Type & Value */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Loại giảm giá
                                        </label>
                                        <select
                                            {...register("discountType")}
                                            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] bg-white"
                                        >
                                            <option value="percentage">Phần trăm (%)</option>
                                            <option value="fixed">Số tiền cố định (đ)</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Giá trị giảm
                                        </label>
                                        <div className="relative">
                                            <input
                                                type="number"
                                                {...register("discountValue", { valueAsNumber: true })}
                                                className="w-full px-4 py-2.5 pr-10 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                                            />
                                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                                                {discountType === "percentage" ? "%" : "đ"}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Product Selection */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Chọn sản phẩm áp dụng ({selectedProducts.length} đã chọn)
                                    </label>

                                    {/* Search */}
                                    <div className="relative mb-3">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <input
                                            type="text"
                                            placeholder="Tìm kiếm sản phẩm..."
                                            value={productSearch}
                                            onChange={(e) => setProductSearch(e.target.value)}
                                            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                                        />
                                    </div>

                                    {/* Product List */}
                                    <div className="border border-gray-200 rounded-xl max-h-60 overflow-y-auto">
                                        {filteredProducts.map((product) => {
                                            const isSelected = selectedProducts.includes(product.id);
                                            const salePrice = calculateSalePrice(product.price);

                                            return (
                                                <div
                                                    key={product.id}
                                                    onClick={() => toggleProduct(product.id)}
                                                    className={cn(
                                                        "flex items-center gap-4 p-3 cursor-pointer border-b border-gray-100 last:border-0 transition-colors",
                                                        isSelected ? "bg-green-50" : "hover:bg-gray-50"
                                                    )}
                                                >
                                                    <div
                                                        className={cn(
                                                            "w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0",
                                                            isSelected
                                                                ? "bg-green-500 border-green-500"
                                                                : "border-gray-300"
                                                        )}
                                                    >
                                                        {isSelected && <Check className="w-3 h-3 text-white" />}
                                                    </div>
                                                    <img
                                                        src={product.image}
                                                        alt=""
                                                        className="w-10 h-10 rounded-lg object-cover"
                                                    />
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-medium text-gray-900 truncate">{product.name}</p>
                                                        <div className="flex items-center gap-2 text-sm">
                                                            <span className="text-gray-400 line-through">
                                                                {new Intl.NumberFormat("vi-VN").format(product.price)}đ
                                                            </span>
                                                            <span className="text-red-600 font-semibold">
                                                                → {new Intl.NumberFormat("vi-VN").format(salePrice)}đ
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex justify-end gap-3 mt-6 pt-6 border-t">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-6 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50"
                                >
                                    Hủy
                                </button>
                                <button
                                    type="submit"
                                    disabled={selectedProducts.length === 0}
                                    className="px-6 py-2.5 bg-[var(--color-sage)] text-white rounded-xl hover:bg-[var(--color-sage)]/90 disabled:opacity-50"
                                >
                                    Tạo chiến dịch
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
