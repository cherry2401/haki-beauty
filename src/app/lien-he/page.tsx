"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Facebook, Instagram, ChevronRight, Check } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/cn";

/* ================================
   CONTACT PAGE
   ================================ */

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const validateForm = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.name.trim()) newErrors.name = "Vui lòng nhập họ tên";
        if (!formData.email.trim()) {
            newErrors.email = "Vui lòng nhập email";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Email không hợp lệ";
        }
        if (!formData.message.trim()) newErrors.message = "Vui lòng nhập nội dung";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsSubmitting(true);
        await new Promise((r) => setTimeout(r, 1500));
        setIsSubmitted(true);
        setIsSubmitting(false);
    };

    const handleChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
    };

    return (
        <div className="min-h-screen bg-[var(--color-off-white)]">
            {/* Breadcrumb */}
            <nav className="bg-white border-b border-[var(--color-warm-gray)]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
                    <ol className="flex items-center gap-2 text-sm">
                        <li><Link href="/" className="text-[var(--color-stone)] hover:text-[var(--color-charcoal)]">Trang chủ</Link></li>
                        <ChevronRight className="h-4 w-4 text-[var(--color-stone)]" />
                        <li className="text-[var(--color-charcoal)] font-medium">Liên hệ</li>
                    </ol>
                </div>
            </nav>

            {/* Hero */}
            <div className="bg-gradient-to-br from-[var(--color-sage)]/10 via-[var(--color-blush)]/10 to-[var(--color-cream)] py-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-serif text-4xl font-bold text-[var(--color-charcoal)]"
                    >
                        Liên hệ với chúng tôi
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mt-4 text-lg text-[var(--color-stone)]"
                    >
                        Chúng tôi luôn sẵn sàng hỗ trợ bạn
                    </motion.p>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Contact Info */}
                    <div className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white rounded-2xl p-6 shadow-sm"
                        >
                            <h2 className="font-serif text-xl font-semibold text-[var(--color-charcoal)] mb-6">
                                Thông tin liên hệ
                            </h2>

                            <div className="space-y-5">
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[var(--color-sage)]/10 flex items-center justify-center flex-shrink-0">
                                        <MapPin className="h-5 w-5 text-[var(--color-sage)]" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-[var(--color-charcoal)]">Địa chỉ</p>
                                        <p className="text-sm text-[var(--color-stone)]">123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[var(--color-sage)]/10 flex items-center justify-center flex-shrink-0">
                                        <Phone className="h-5 w-5 text-[var(--color-sage)]" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-[var(--color-charcoal)]">Hotline</p>
                                        <a href="tel:1900xxxx" className="text-sm text-[var(--color-sage)] hover:underline">1900 xxxx</a>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[var(--color-sage)]/10 flex items-center justify-center flex-shrink-0">
                                        <Mail className="h-5 w-5 text-[var(--color-sage)]" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-[var(--color-charcoal)]">Email</p>
                                        <a href="mailto:support@hakibeauty.vn" className="text-sm text-[var(--color-sage)] hover:underline">support@hakibeauty.vn</a>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[var(--color-sage)]/10 flex items-center justify-center flex-shrink-0">
                                        <Clock className="h-5 w-5 text-[var(--color-sage)]" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-[var(--color-charcoal)]">Giờ làm việc</p>
                                        <p className="text-sm text-[var(--color-stone)]">8:00 - 22:00 (T2 - CN)</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Social & Quick Links */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white rounded-2xl p-6 shadow-sm"
                        >
                            <h3 className="font-medium text-[var(--color-charcoal)] mb-4">Theo dõi chúng tôi</h3>
                            <div className="flex gap-3">
                                <a href="#" className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:opacity-80 transition-opacity">
                                    <Facebook className="h-5 w-5" />
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white flex items-center justify-center hover:opacity-80 transition-opacity">
                                    <Instagram className="h-5 w-5" />
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:opacity-80 transition-opacity">
                                    <MessageCircle className="h-5 w-5" />
                                </a>
                            </div>
                        </motion.div>
                    </div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="lg:col-span-2 bg-white rounded-2xl p-6 sm:p-8 shadow-sm"
                    >
                        {isSubmitted ? (
                            <div className="text-center py-12">
                                <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-4">
                                    <Check className="h-8 w-8 text-green-600" />
                                </div>
                                <h2 className="font-serif text-2xl font-semibold text-[var(--color-charcoal)] mb-2">
                                    Gửi thành công!
                                </h2>
                                <p className="text-[var(--color-stone)]">
                                    Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi trong thời gian sớm nhất.
                                </p>
                                <button
                                    onClick={() => {
                                        setIsSubmitted(false);
                                        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
                                    }}
                                    className="mt-6 px-6 py-2 rounded-full bg-[var(--color-sage)] text-white font-medium hover:bg-[var(--color-sage)]/90 transition-colors"
                                >
                                    Gửi tin nhắn khác
                                </button>
                            </div>
                        ) : (
                            <>
                                <h2 className="font-serif text-xl font-semibold text-[var(--color-charcoal)] mb-6">
                                    Gửi tin nhắn cho chúng tôi
                                </h2>

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                                                Họ và tên <span className="text-[var(--color-rose)]">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.name}
                                                onChange={(e) => handleChange("name", e.target.value)}
                                                className={cn(
                                                    "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]",
                                                    errors.name ? "border-[var(--color-rose)]" : "border-[var(--color-warm-gray)]"
                                                )}
                                                placeholder="Nguyễn Văn A"
                                            />
                                            {errors.name && <p className="mt-1 text-sm text-[var(--color-rose)]">{errors.name}</p>}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                                                Email <span className="text-[var(--color-rose)]">*</span>
                                            </label>
                                            <input
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => handleChange("email", e.target.value)}
                                                className={cn(
                                                    "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]",
                                                    errors.email ? "border-[var(--color-rose)]" : "border-[var(--color-warm-gray)]"
                                                )}
                                                placeholder="email@example.com"
                                            />
                                            {errors.email && <p className="mt-1 text-sm text-[var(--color-rose)]">{errors.email}</p>}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                                                Số điện thoại
                                            </label>
                                            <input
                                                type="tel"
                                                value={formData.phone}
                                                onChange={(e) => handleChange("phone", e.target.value)}
                                                className="w-full px-4 py-3 rounded-xl border border-[var(--color-warm-gray)] focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                                                placeholder="0901234567"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                                                Chủ đề
                                            </label>
                                            <select
                                                value={formData.subject}
                                                onChange={(e) => handleChange("subject", e.target.value)}
                                                className="w-full px-4 py-3 rounded-xl border border-[var(--color-warm-gray)] focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                                            >
                                                <option value="">Chọn chủ đề</option>
                                                <option value="order">Đơn hàng</option>
                                                <option value="product">Sản phẩm</option>
                                                <option value="shipping">Vận chuyển</option>
                                                <option value="return">Đổi/Trả hàng</option>
                                                <option value="other">Khác</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                                            Nội dung <span className="text-[var(--color-rose)]">*</span>
                                        </label>
                                        <textarea
                                            value={formData.message}
                                            onChange={(e) => handleChange("message", e.target.value)}
                                            rows={5}
                                            className={cn(
                                                "w-full px-4 py-3 rounded-xl border resize-none focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]",
                                                errors.message ? "border-[var(--color-rose)]" : "border-[var(--color-warm-gray)]"
                                            )}
                                            placeholder="Nhập nội dung tin nhắn..."
                                        />
                                        {errors.message && <p className="mt-1 text-sm text-[var(--color-rose)]">{errors.message}</p>}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full sm:w-auto px-8 py-3 rounded-full bg-[var(--color-charcoal)] text-white font-semibold hover:bg-[var(--color-sage)] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                                    >
                                        {isSubmitting ? "Đang gửi..." : (
                                            <>
                                                <Send className="h-4 w-4" />
                                                Gửi tin nhắn
                                            </>
                                        )}
                                    </button>
                                </form>
                            </>
                        )}
                    </motion.div>
                </div>

                {/* Map */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mt-12 rounded-2xl overflow-hidden h-80 bg-[var(--color-soft-gray)]"
                >
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4946681007847!2d106.70232087481891!3d10.773330059235925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f4b3330bcc7%3A0x4db964d76bf6e18e!2zMTIzIE5ndXnhu4VuIEh14buHLCBC4bq_biBOZ2jDqSwgUXXhuq1uIDEsIEjhu5MgQ2jDrSBNaW5o!5e0!3m2!1svi!2s!4v1704000000000!5m2!1svi!2s"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </motion.div>
            </div>
        </div>
    );
}
