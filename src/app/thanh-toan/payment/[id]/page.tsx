"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
    CreditCard,
    Copy,
    CheckCircle2,
    AlertCircle,
    Loader2,
    ArrowRight
} from "lucide-react";
import { toast } from "sonner";
import { BANK_CONFIG, generateVietQRUrl } from "@/lib/bank-config";

/* ================================
   PAYMENT PAGE - QR TRANSFER
   ================================ */

interface OrderDetails {
    id: string;
    code: string;
    total: number;
    paymentMethod: string;
    status: string;
}

export default function PaymentPage() {
    const router = useRouter();
    const params = useParams();
    const orderId = params.id as string;

    const [order, setOrder] = useState<OrderDetails | null>(null);
    const [loading, setLoading] = useState(true);
    const [confirming, setConfirming] = useState(false);

    useEffect(() => {
        if (orderId) {
            fetch(`/api/order?id=${orderId}`)
                .then((res) => res.json())
                .then((data) => {
                    if (data.success && data.order) {
                        const orderData = data.order;
                        setOrder(orderData);

                        // If COD, redirect directly to success
                        if (orderData.paymentMethod === "cod") {
                            router.replace(`/thanh-toan/thanh-cong?id=${orderId}&code=${orderData.code}`);
                        }
                    } else {
                        toast.error("Không tìm thấy đơn hàng");
                        router.replace("/");
                    }
                })
                .catch((err) => {
                    console.error(err);
                    toast.error("Có lỗi xảy ra");
                    router.replace("/");
                })
                .finally(() => setLoading(false));
        }
    }, [orderId, router]);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
        }).format(price);
    };

    const copyToClipboard = (text: string, label: string) => {
        navigator.clipboard.writeText(text);
        toast.success(`Đã sao chép ${label}!`);
    };

    const handleConfirmPayment = async () => {
        setConfirming(true);

        try {
            // Optional: Update order status to "pending_verification"
            // await fetch(`/api/order/${orderId}/confirm-payment`, { method: 'POST' });

            // Redirect to success page
            router.push(`/thanh-toan/thanh-cong?id=${orderId}&code=${order?.code}`);
        } catch (error) {
            toast.error("Có lỗi xảy ra");
            setConfirming(false);
        }
    };

    // Loading state
    if (loading) {
        return (
            <div className="min-h-screen bg-[var(--color-off-white)] flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-[var(--color-sage)]" />
            </div>
        );
    }

    // No order or COD (will redirect)
    if (!order || order.paymentMethod === "cod") {
        return null;
    }

    return (
        <div className="min-h-screen bg-[var(--color-off-white)] py-8 px-4">
            <div className="max-w-lg mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-6"
                >
                    <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--color-charcoal)]">
                        Thanh toán đơn hàng
                    </h1>
                    <p className="text-[var(--color-sage)] font-mono text-lg mt-2">
                        #{order.code}
                    </p>
                </motion.div>

                {/* Alert Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6"
                >
                    <div className="flex gap-3">
                        <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="font-medium text-amber-800">
                                Đơn hàng đã được tạo thành công!
                            </p>
                            <p className="text-sm text-amber-700 mt-1">
                                Vui lòng quét mã QR hoặc chuyển khoản theo thông tin bên dưới để hoàn tất thanh toán.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* QR Code Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-2xl p-6 shadow-sm"
                >
                    {/* Amount */}
                    <div className="text-center mb-6">
                        <p className="text-sm text-[var(--color-stone)]">Số tiền cần thanh toán</p>
                        <p className="text-3xl font-bold text-[var(--color-rose)]">
                            {formatPrice(order.total)}
                        </p>
                    </div>

                    {/* QR Code */}
                    <div className="flex justify-center mb-6">
                        <div className="relative w-[280px] h-[280px] rounded-2xl overflow-hidden border-2 border-gray-100 bg-white">
                            <Image
                                src={generateVietQRUrl(order.total, order.code)}
                                alt="VietQR Code"
                                fill
                                className="object-contain p-2"
                                unoptimized
                            />
                        </div>
                    </div>

                    <p className="text-center text-sm text-[var(--color-stone)] mb-6">
                        Mở app ngân hàng và quét mã QR để thanh toán
                    </p>

                    {/* Bank Info */}
                    <div className="p-4 bg-[var(--color-soft-gray)] rounded-xl space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-[var(--color-stone)]">Ngân hàng:</span>
                            <span className="font-medium text-[var(--color-charcoal)]">
                                {BANK_CONFIG.BANK_ID}
                            </span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-[var(--color-stone)]">Số tài khoản:</span>
                            <div className="flex items-center gap-2">
                                <span className="font-mono font-medium text-[var(--color-charcoal)]">
                                    {BANK_CONFIG.ACCOUNT_NO}
                                </span>
                                <button
                                    onClick={() => copyToClipboard(BANK_CONFIG.ACCOUNT_NO, "STK")}
                                    className="p-1 rounded hover:bg-white transition-colors"
                                >
                                    <Copy className="w-4 h-4 text-[var(--color-stone)]" />
                                </button>
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-[var(--color-stone)]">Chủ tài khoản:</span>
                            <span className="font-medium text-[var(--color-charcoal)]">
                                {BANK_CONFIG.ACCOUNT_NAME}
                            </span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-[var(--color-stone)]">Nội dung CK:</span>
                            <div className="flex items-center gap-2">
                                <span className="font-mono font-medium text-[var(--color-charcoal)]">
                                    {order.code}
                                </span>
                                <button
                                    onClick={() => copyToClipboard(order.code, "nội dung CK")}
                                    className="p-1 rounded hover:bg-white transition-colors"
                                >
                                    <Copy className="w-4 h-4 text-[var(--color-stone)]" />
                                </button>
                            </div>
                        </div>
                    </div>

                    <p className="text-center text-xs text-[var(--color-stone)] mt-4">
                        Lưu ý: Ghi đúng nội dung CK để đơn hàng được xác nhận tự động
                    </p>
                </motion.div>

                {/* Confirm Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mt-6"
                >
                    <button
                        onClick={handleConfirmPayment}
                        disabled={confirming}
                        className="w-full flex items-center justify-center gap-3 py-4 rounded-full bg-[var(--color-sage)] text-white font-semibold text-lg hover:bg-[var(--color-charcoal)] transition-colors disabled:opacity-50"
                    >
                        {confirming ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            <>
                                <CheckCircle2 className="w-5 h-5" />
                                Tôi đã chuyển khoản
                                <ArrowRight className="w-5 h-5" />
                            </>
                        )}
                    </button>

                    <p className="text-center text-xs text-[var(--color-stone)] mt-3">
                        Bấm nút trên sau khi bạn đã hoàn tất chuyển khoản
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
