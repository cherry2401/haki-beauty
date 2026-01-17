"use client";

import { useState, useEffect, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
    X,
    User,
    Phone,
    MapPin,
    Mail,
    CreditCard,
    Package,
    Clock,
    Truck,
    CheckCircle,
    XCircle,
    Loader2,
    Save,
    ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { updateOrderStatus } from "@/actions/update-order";
import { toast } from "sonner";

/* ================================
   TYPES
   ================================ */

interface OrderItem {
    id: string;
    name: string;
    brand?: string;
    quantity: number;
    price: number;
    image?: string;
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
    paymentMethod: string;
    status: string;
    createdAt: string;
    items: OrderItem[];
}

interface OrderDetailSheetProps {
    order: Order | null;
    open: boolean;
    onClose: () => void;
    onStatusUpdate?: () => void;
}

/* ================================
   STATUS CONFIG
   ================================ */

const statusOptions = [
    { value: "PENDING", label: "Chờ xử lý", icon: Clock, color: "bg-yellow-100 text-yellow-700 border-yellow-200" },
    { value: "CONFIRMED", label: "Đã xác nhận", icon: Package, color: "bg-purple-100 text-purple-700 border-purple-200" },
    { value: "SHIPPING", label: "Đang giao", icon: Truck, color: "bg-blue-100 text-blue-700 border-blue-200" },
    { value: "COMPLETED", label: "Hoàn thành", icon: CheckCircle, color: "bg-green-100 text-green-700 border-green-200" },
    { value: "CANCELLED", label: "Đã hủy", icon: XCircle, color: "bg-red-100 text-red-700 border-red-200" },
];

const paymentMethodLabels: Record<string, string> = {
    cod: "Thanh toán khi nhận hàng (COD)",
    bank: "Chuyển khoản ngân hàng",
    momo: "Ví MoMo",
    vnpay: "VNPay",
};

/* ================================
   ORDER DETAIL SHEET
   ================================ */

export default function OrderDetailSheet({ order, open, onClose, onStatusUpdate }: OrderDetailSheetProps) {
    const [selectedStatus, setSelectedStatus] = useState(order?.status || "PENDING");
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isPending, startTransition] = useTransition();

    // Update selected status when order changes
    useEffect(() => {
        if (order) {
            setSelectedStatus(order.status);
        }
    }, [order]);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("vi-VN").format(price) + "đ";
    };

    const handleSave = () => {
        if (!order) return;

        startTransition(async () => {
            const result = await updateOrderStatus(order.id, selectedStatus);

            if (result.success) {
                toast.success("Đã cập nhật trạng thái đơn hàng!");
                onStatusUpdate?.();
                onClose();
            } else {
                toast.error("Lỗi cập nhật trạng thái");
            }
        });
    };

    const currentStatusConfig = statusOptions.find((s) => s.value === selectedStatus) || statusOptions[0];
    const StatusIcon = currentStatusConfig.icon;

    return (
        <AnimatePresence>
            {open && order && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/50 z-40"
                    />

                    {/* Sheet */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 30, stiffness: 300 }}
                        className="fixed right-0 top-0 h-full w-full max-w-lg bg-white shadow-2xl z-50 flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b">
                            <div>
                                <h2 className="font-serif text-xl font-semibold text-gray-900">
                                    Chi tiết đơn hàng
                                </h2>
                                <p className="text-sm text-gray-500 mt-1">#{order.code}</p>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5 text-gray-500" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {/* Status Selector */}
                            <div className="bg-gray-50 rounded-xl p-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Trạng thái đơn hàng
                                </label>
                                <div className="relative">
                                    <button
                                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                        className={cn(
                                            "w-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl border-2 transition-colors",
                                            currentStatusConfig.color
                                        )}
                                    >
                                        <div className="flex items-center gap-2">
                                            <StatusIcon className="w-4 h-4" />
                                            <span className="font-medium">{currentStatusConfig.label}</span>
                                        </div>
                                        <ChevronDown className={cn("w-4 h-4 transition-transform", isDropdownOpen && "rotate-180")} />
                                    </button>

                                    {/* Dropdown */}
                                    <AnimatePresence>
                                        {isDropdownOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border overflow-hidden z-10"
                                            >
                                                {statusOptions.map((option) => {
                                                    const Icon = option.icon;
                                                    return (
                                                        <button
                                                            key={option.value}
                                                            onClick={() => {
                                                                setSelectedStatus(option.value);
                                                                setIsDropdownOpen(false);
                                                            }}
                                                            className={cn(
                                                                "w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left",
                                                                selectedStatus === option.value && "bg-gray-50"
                                                            )}
                                                        >
                                                            <div className={cn("p-1.5 rounded-lg", option.color)}>
                                                                <Icon className="w-4 h-4" />
                                                            </div>
                                                            <span className="font-medium text-gray-900">{option.label}</span>
                                                            {selectedStatus === option.value && (
                                                                <CheckCircle className="w-4 h-4 text-green-500 ml-auto" />
                                                            )}
                                                        </button>
                                                    );
                                                })}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>

                            {/* Customer Info */}
                            <div className="bg-white rounded-xl border p-4 space-y-3">
                                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                                    <User className="w-4 h-4 text-gray-400" />
                                    Thông tin khách hàng
                                </h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <User className="w-4 h-4 text-gray-400" />
                                        <span className="font-medium text-gray-900">{order.fullName}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <Phone className="w-4 h-4 text-gray-400" />
                                        <span>{order.phone}</span>
                                    </div>
                                    {order.email && (
                                        <div className="flex items-center gap-2 text-gray-600">
                                            <Mail className="w-4 h-4 text-gray-400" />
                                            <span>{order.email}</span>
                                        </div>
                                    )}
                                    <div className="flex items-start gap-2 text-gray-600">
                                        <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                                        <span>
                                            {order.address}, {order.ward}, {order.district}, {order.province}
                                        </span>
                                    </div>
                                    {order.note && (
                                        <div className="pt-2 border-t mt-2">
                                            <p className="text-gray-500 text-xs">Ghi chú:</p>
                                            <p className="text-gray-700">{order.note}</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Products */}
                            <div className="bg-white rounded-xl border p-4">
                                <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-4">
                                    <Package className="w-4 h-4 text-gray-400" />
                                    Sản phẩm ({order.items.length})
                                </h3>
                                <div className="space-y-3">
                                    {order.items.map((item) => (
                                        <div key={item.id} className="flex gap-3">
                                            <div className="w-14 h-14 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                                                {item.image ? (
                                                    <Image
                                                        src={item.image}
                                                        alt={item.name}
                                                        width={56}
                                                        height={56}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center">
                                                        <Package className="w-6 h-6 text-gray-300" />
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-medium text-gray-900 text-sm truncate">{item.name}</p>
                                                {item.brand && (
                                                    <p className="text-xs text-gray-500">{item.brand}</p>
                                                )}
                                                <div className="flex justify-between mt-1">
                                                    <span className="text-xs text-gray-500">x{item.quantity}</span>
                                                    <span className="text-sm font-semibold text-gray-900">
                                                        {formatPrice(item.price * item.quantity)}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Payment Info */}
                            <div className="bg-white rounded-xl border p-4">
                                <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-4">
                                    <CreditCard className="w-4 h-4 text-gray-400" />
                                    Thanh toán
                                </h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Tạm tính</span>
                                        <span>{formatPrice(order.subtotal)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">Phí vận chuyển</span>
                                        <span>{order.shippingFee === 0 ? "Miễn phí" : formatPrice(order.shippingFee)}</span>
                                    </div>
                                    {order.discount > 0 && (
                                        <div className="flex justify-between text-green-600">
                                            <span>Giảm giá</span>
                                            <span>-{formatPrice(order.discount)}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between pt-2 border-t font-semibold text-base">
                                        <span>Tổng cộng</span>
                                        <span className="text-[var(--color-rose)]">{formatPrice(order.total)}</span>
                                    </div>
                                    <div className="pt-2">
                                        <p className="text-gray-500 text-xs">Phương thức:</p>
                                        <p className="font-medium text-gray-900">
                                            {paymentMethodLabels[order.paymentMethod] || order.paymentMethod}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="p-6 border-t bg-gray-50">
                            <button
                                onClick={handleSave}
                                disabled={isPending || selectedStatus === order.status}
                                className={cn(
                                    "w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-colors",
                                    selectedStatus !== order.status
                                        ? "bg-[var(--color-charcoal)] text-white hover:bg-[var(--color-sage)]"
                                        : "bg-gray-200 text-gray-500 cursor-not-allowed"
                                )}
                            >
                                {isPending ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        Đang lưu...
                                    </>
                                ) : (
                                    <>
                                        <Save className="w-4 h-4" />
                                        Lưu thay đổi
                                    </>
                                )}
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
