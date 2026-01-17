"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Camera, Save } from "lucide-react";
import { cn } from "@/lib/cn";

/* ================================
   PROFILE PAGE
   ================================ */

export default function ProfilePage() {
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        fullName: "Nguyễn Văn A",
        phone: "0901234567",
        email: "nguyenvana@gmail.com",
        birthDate: "1995-01-15",
        gender: "male",
    });

    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        console.log("Profile updated:", formData);
        setIsLoading(false);

        // Show success message
        alert("Đã lưu thay đổi thành công!");
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm p-6 md:p-8"
        >
            {/* Page Title */}
            <div className="mb-8">
                <h2 className="font-serif text-xl font-semibold text-[var(--color-charcoal)]">
                    Thông tin tài khoản
                </h2>
                <p className="text-sm text-[var(--color-stone)] mt-1">
                    Cập nhật thông tin cá nhân của bạn
                </p>
            </div>

            <form onSubmit={handleSubmit}>
                {/* ===== AVATAR SECTION ===== */}
                <div className="flex justify-center mb-8">
                    <div className="relative">
                        {/* Avatar Image */}
                        <div className="w-28 h-28 rounded-full overflow-hidden bg-[var(--color-soft-gray)] flex items-center justify-center border-4 border-white shadow-lg">
                            {avatarPreview ? (
                                <img
                                    src={avatarPreview}
                                    alt="Avatar"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <span className="text-5xl">👤</span>
                            )}
                        </div>

                        {/* Camera Button */}
                        <label className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-[var(--color-charcoal)] flex items-center justify-center cursor-pointer hover:bg-[var(--color-sage)] transition-colors shadow-md">
                            <Camera className="w-4 h-4 text-white" />
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleAvatarChange}
                                className="hidden"
                            />
                        </label>
                    </div>
                </div>

                {/* ===== FORM FIELDS ===== */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div>
                        <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-2">
                            Họ và tên <span className="text-[var(--color-rose)]">*</span>
                        </label>
                        <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-[var(--color-warm-gray)] focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] focus:border-transparent"
                            placeholder="Nhập họ tên"
                        />
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-2">
                            Số điện thoại
                        </label>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            disabled
                            className="w-full px-4 py-3 rounded-xl border border-[var(--color-warm-gray)] bg-gray-100 text-gray-500 cursor-not-allowed"
                        />
                        <p className="text-xs text-[var(--color-stone)] mt-1">
                            Số điện thoại không thể thay đổi
                        </p>
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-[var(--color-warm-gray)] focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] focus:border-transparent"
                            placeholder="email@example.com"
                        />
                    </div>

                    {/* Birth Date */}
                    <div>
                        <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-2">
                            Ngày sinh
                        </label>
                        <input
                            type="date"
                            name="birthDate"
                            value={formData.birthDate}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-[var(--color-warm-gray)] focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] focus:border-transparent"
                        />
                    </div>
                </div>

                {/* Gender */}
                <div className="mt-6">
                    <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-3">
                        Giới tính
                    </label>
                    <div className="flex flex-wrap gap-4">
                        {[
                            { value: "male", label: "Nam" },
                            { value: "female", label: "Nữ" },
                            { value: "other", label: "Khác" },
                        ].map((option) => (
                            <label
                                key={option.value}
                                className={cn(
                                    "flex items-center gap-2 px-4 py-2 rounded-xl border cursor-pointer transition-all",
                                    formData.gender === option.value
                                        ? "border-[var(--color-sage)] bg-[var(--color-cream)]"
                                        : "border-[var(--color-warm-gray)] hover:border-[var(--color-sage)]"
                                )}
                            >
                                <input
                                    type="radio"
                                    name="gender"
                                    value={option.value}
                                    checked={formData.gender === option.value}
                                    onChange={handleChange}
                                    className="sr-only"
                                />
                                <span
                                    className={cn(
                                        "w-4 h-4 rounded-full border-2 flex items-center justify-center",
                                        formData.gender === option.value
                                            ? "border-[var(--color-sage)]"
                                            : "border-gray-300"
                                    )}
                                >
                                    {formData.gender === option.value && (
                                        <span className="w-2 h-2 rounded-full bg-[var(--color-sage)]" />
                                    )}
                                </span>
                                <span className="text-sm">{option.label}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* ===== SUBMIT BUTTON ===== */}
                <div className="mt-8 flex justify-center">
                    <motion.button
                        type="submit"
                        disabled={isLoading}
                        whileTap={{ scale: 0.98 }}
                        className={cn(
                            "flex items-center gap-2 px-6 py-2.5 rounded-full text-sm",
                            "bg-[var(--color-charcoal)] text-white font-medium",
                            "hover:bg-[var(--color-sage)] transition-colors",
                            "disabled:opacity-50 disabled:cursor-not-allowed"
                        )}
                    >
                        <Save className="w-4 h-4" />
                        {isLoading ? "Đang lưu..." : "Lưu thay đổi"}
                    </motion.button>
                </div>
            </form>
        </motion.div>
    );
}
