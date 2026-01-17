"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Package, Copy, Home, Phone } from "lucide-react";
import { toast } from "sonner";

/* ================================
   ORDER SUCCESS PAGE
   ================================ */

interface OrderDetails {
    id: string;
    code: string;
    fullName: string;
    phone: string;
    email?: string;
    address: string;
    ward: string;
    district: string;
    province: string;
    total: number;
    paymentMethod: string;
    status: string;
    createdAt: string;
    items: Array<{
        name: string;
        quantity: number;
        price: number;
    }>;
}

export default function OrderSuccessPage() {
    const searchParams = useSearchParams();
    const orderId = searchParams.get("id");
    const orderCode = searchParams.get("code");

    const [order, setOrder] = useState<OrderDetails | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (orderId) {
            fetch(`/api/order?id=${orderId}`)
                .then((res) => res.json())
                .then((data) => {
                    if (data.success && data.order) {
                        setOrder(data.order);
                    }
                })
                .catch(console.error)
                .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, [orderId]);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
        }).format(price);
    };

    const copyOrderCode = () => {
        if (orderCode) {
            navigator.clipboard.writeText(orderCode);
            toast.success("Đã sao chép mã đơn hàng!");
        }
    };

    const paymentMethodText: Record<string, string> = {
        cod: "Thanh toán khi nhận hàng (COD)",
        bank: "Chuyển khoản ngân hàng",
        momo: "Ví MoMo",
        vnpay: "VNPay",
    };

    return (
        <div className="min-h-screen bg-[var(--color-off-white)] py-12 px-4">
            <div className="max-w-2xl mx-auto">
                {/* Success Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl p-8 text-center shadow-sm mb-6"
                >
                    <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-6">
                        <Check className="h-10 w-10 text-green-600" />
                    </div>

                    <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--color-charcoal)] mb-2">
                        Đặt hàng thành công!
                    </h1>

                    <p className="text-[var(--color-stone)] mb-6">
                        Cảm ơn bạn đã mua hàng tại HaKi Beauty. Chúng tôi sẽ liên hệ xác nhận đơn hàng trong thời gian sớm nhất.
                    </p>

                    {/* Order Code */}
                    {orderCode && (
                        <div className="inline-flex items-center gap-3 px-6 py-3 bg-[var(--color-soft-gray)] rounded-full">
                            <Package className="h-5 w-5 text-[var(--color-sage)]" />
                            <span className="font-mono font-bold text-lg text-[var(--color-charcoal)]">
                                #{orderCode}
                            </span>
                            <button
                                onClick={copyOrderCode}
                                className="p-1.5 rounded-full hover:bg-white transition-colors"
                                title="Sao chép mã"
                            >
                                <Copy className="h-4 w-4 text-[var(--color-stone)]" />
                            </button>
                        </div>
                    )}
                </motion.div>

                {/* Order Details */}
                {loading ? (
                    <div className="bg-white rounded-2xl p-8 shadow-sm animate-pulse">
                        <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
                        <div className="space-y-3">
                            <div className="h-4 bg-gray-200 rounded w-full"></div>
                            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                        </div>
                    </div>
                ) : order ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm space-y-6"
                    >
                        <h2 className="font-serif text-xl font-semibold text-[var(--color-charcoal)]">
                            Chi tiết đơn hàng
                        </h2>

                        {/* Customer Info */}
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-[var(--color-stone)]">Khách hàng:</span>
                                <span className="font-medium text-[var(--color-charcoal)]">{order.fullName}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-[var(--color-stone)]">Số điện thoại:</span>
                                <span className="font-medium text-[var(--color-charcoal)]">{order.phone}</span>
                            </div>
                            {order.email && (
                                <div className="flex justify-between">
                                    <span className="text-[var(--color-stone)]">Email:</span>
                                    <span className="font-medium text-[var(--color-charcoal)]">{order.email}</span>
                                </div>
                            )}
                            <div className="flex justify-between">
                                <span className="text-[var(--color-stone)]">Địa chỉ:</span>
                                <span className="font-medium text-[var(--color-charcoal)] text-right max-w-[200px]">
                                    {order.address}, {order.ward}, {order.district}, {order.province}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-[var(--color-stone)]">Thanh toán:</span>
                                <span className="font-medium text-[var(--color-charcoal)]">
                                    {paymentMethodText[order.paymentMethod] || order.paymentMethod}
                                </span>
                            </div>
                        </div>

                        {/* Items */}
                        <div className="border-t border-[var(--color-warm-gray)] pt-4">
                            <h3 className="font-medium text-[var(--color-charcoal)] mb-3">Sản phẩm</h3>
                            <div className="space-y-2">
                                {order.items.map((item, index) => (
                                    <div key={index} className="flex justify-between text-sm">
                                        <span className="text-[var(--color-stone)]">
                                            {item.name} x{item.quantity}
                                        </span>
                                        <span className="font-medium text-[var(--color-charcoal)]">
                                            {formatPrice(item.price * item.quantity)}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Total */}
                        <div className="border-t border-[var(--color-warm-gray)] pt-4">
                            <div className="flex justify-between text-lg">
                                <span className="font-semibold text-[var(--color-charcoal)]">Tổng cộng</span>
                                <span className="font-bold text-[var(--color-rose)]">
                                    {formatPrice(order.total)}
                                </span>
                            </div>
                        </div>
                    </motion.div>
                ) : null}

                {/* Action Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col sm:flex-row gap-4 mt-8"
                >
                    <Link
                        href="/"
                        className="flex-1 flex items-center justify-center gap-2 py-4 rounded-full bg-[var(--color-charcoal)] text-white font-semibold hover:bg-[var(--color-sage)] transition-colors"
                    >
                        <Home className="h-5 w-5" />
                        Tiếp tục mua sắm
                    </Link>

                    <a
                        href="tel:0901234567"
                        className="flex-1 flex items-center justify-center gap-2 py-4 rounded-full border-2 border-[var(--color-charcoal)] text-[var(--color-charcoal)] font-semibold hover:bg-[var(--color-soft-gray)] transition-colors"
                    >
                        <Phone className="h-5 w-5" />
                        Liên hệ hotline
                    </a>
                </motion.div>
            </div>
        </div>
    );
}
