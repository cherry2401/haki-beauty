"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/cn";
import { useRouter } from "next/navigation";
import { login, register } from "@/actions/auth-actions";
import { toast } from "sonner";

/* ================================
   AUTH FORM COMPONENT
   ================================ */

type AuthMode = "login" | "register";

export default function AuthForm() {
    const router = useRouter();
    const [mode, setMode] = useState<AuthMode>("login");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Form states
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [fullName, setFullName] = useState("");
    const [phone, setPhone] = useState("");

    const [errors, setErrors] = useState<Record<string, string>>({});

    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!email.trim()) {
            newErrors.email = "Vui lòng nhập email";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "Email không hợp lệ";
        }

        if (!password.trim()) {
            newErrors.password = "Vui lòng nhập mật khẩu";
        } else if (password.length < 6) {
            newErrors.password = "Mật khẩu phải có ít nhất 6 ký tự";
        }

        if (mode === "register") {
            if (!fullName.trim()) {
                newErrors.fullName = "Vui lòng nhập họ tên";
            }
            if (!confirmPassword.trim()) {
                newErrors.confirmPassword = "Vui lòng xác nhận mật khẩu";
            } else if (confirmPassword !== password) {
                newErrors.confirmPassword = "Mật khẩu không khớp";
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsLoading(true);
        setErrors({});

        const formData = new FormData();
        formData.append("email", email);
        formData.append("password", password);

        if (mode === "register") {
            formData.append("fullName", fullName);
            formData.append("phone", phone);

            const result = await register(formData);

            if (result.success) {
                toast.success("Đăng ký thành công! Vui lòng đăng nhập.");
                setMode("login");
                setErrors({});
            } else {
                if (typeof result.error === "string") {
                    toast.error(result.error);
                } else {
                    // Mapping field errors to state
                    const fieldErrors: Record<string, string> = {};
                    Object.entries(result.error as Record<string, string[]>).forEach(([key, values]) => {
                        fieldErrors[key] = values[0];
                    });
                    setErrors(fieldErrors);
                }
            }
        } else {
            const result = await login(formData);
            if (result.success) {
                toast.success("Đăng nhập thành công!");
                router.push("/tai-khoan/don-hang");
                router.refresh();
            } else {
                toast.error(result.error as string);
            }
        }

        setIsLoading(false);
    };

    const switchMode = () => {
        setMode(mode === "login" ? "register" : "login");
        setErrors({});
    };

    return (
        <div className="min-h-screen bg-[var(--color-off-white)] flex">
            {/* ===== LEFT: DECORATIVE ===== */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-[var(--color-sage)] to-[var(--color-charcoal)]">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }} />
                </div>

                <div className="relative z-10 flex flex-col items-center justify-center w-full px-12 text-white">
                    <Link href="/" className="mb-8">
                        <h1 className="font-serif text-4xl font-semibold">
                            HaKi<span className="text-[var(--color-rose)]">Beauty</span>
                        </h1>
                    </Link>

                    <motion.div
                        key={mode}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center max-w-md"
                    >
                        <h2 className="text-3xl font-serif font-semibold mb-4">
                            {mode === "login" ? "Chào mừng trở lại!" : "Tham gia cùng chúng tôi"}
                        </h2>
                        <p className="text-white/80 leading-relaxed">
                            {mode === "login"
                                ? "Đăng nhập để khám phá các ưu đãi độc quyền và theo dõi đơn hàng của bạn."
                                : "Tạo tài khoản để nhận ưu đãi đặc biệt và trải nghiệm mua sắm tốt hơn."}
                        </p>
                    </motion.div>

                    <div className="absolute bottom-8 left-8">
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
                        >
                            <ChevronLeft className="h-4 w-4" />
                            Về trang chủ
                        </Link>
                    </div>
                </div>
            </div>

            {/* ===== RIGHT: FORM ===== */}
            <div className="flex-1 flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-md">
                    {/* Mobile Logo */}
                    <Link href="/" className="lg:hidden block text-center mb-8">
                        <h1 className="font-serif text-2xl font-semibold text-[var(--color-sage)]">
                            HaKi<span className="text-[var(--color-rose)]">Beauty</span>
                        </h1>
                    </Link>

                    {/* Form Header */}
                    <div className="text-center mb-8">
                        <h2 className="font-serif text-2xl font-semibold text-[var(--color-charcoal)]">
                            {mode === "login" ? "Đăng nhập" : "Tạo tài khoản"}
                        </h2>
                        <p className="mt-2 text-[var(--color-stone)]">
                            {mode === "login" ? "Chưa có tài khoản? " : "Đã có tài khoản? "}
                            <button
                                onClick={switchMode}
                                className="text-[var(--color-sage)] font-medium hover:underline"
                            >
                                {mode === "login" ? "Đăng ký ngay" : "Đăng nhập"}
                            </button>
                        </p>
                    </div>

                    {/* Form */}
                    <motion.form
                        key={mode}
                        initial={{ opacity: 0, x: mode === "login" ? -20 : 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >
                        {/* Full Name (Register only) */}
                        {mode === "register" && (
                            <div>
                                <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                                    Họ và tên
                                </label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--color-stone)]" />
                                    <input
                                        type="text"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        className={cn(
                                            "w-full pl-12 pr-4 py-3 rounded-xl border",
                                            "focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]",
                                            errors.fullName
                                                ? "border-[var(--color-rose)]"
                                                : "border-[var(--color-warm-gray)]"
                                        )}
                                        placeholder="Nguyễn Văn A"
                                    />
                                </div>
                                {errors.fullName && (
                                    <p className="mt-1 text-sm text-[var(--color-rose)]">{errors.fullName}</p>
                                )}
                            </div>
                        )}

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                                Email
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--color-stone)]" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className={cn(
                                        "w-full pl-12 pr-4 py-3 rounded-xl border",
                                        "focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]",
                                        errors.email
                                            ? "border-[var(--color-rose)]"
                                            : "border-[var(--color-warm-gray)]"
                                    )}
                                    placeholder="email@example.com"
                                />
                            </div>
                            {errors.email && (
                                <p className="mt-1 text-sm text-[var(--color-rose)]">{errors.email}</p>
                            )}
                        </div>

                        {/* Phone (Register only) */}
                        {mode === "register" && (
                            <div>
                                <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                                    Số điện thoại (không bắt buộc)
                                </label>
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-[var(--color-warm-gray)] focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                                    placeholder="0901234567"
                                />
                            </div>
                        )}

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                                Mật khẩu
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--color-stone)]" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className={cn(
                                        "w-full pl-12 pr-12 py-3 rounded-xl border",
                                        "focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]",
                                        errors.password
                                            ? "border-[var(--color-rose)]"
                                            : "border-[var(--color-warm-gray)]"
                                    )}
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-stone)] hover:text-[var(--color-charcoal)]"
                                >
                                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="mt-1 text-sm text-[var(--color-rose)]">{errors.password}</p>
                            )}
                        </div>

                        {/* Confirm Password (Register only) */}
                        {mode === "register" && (
                            <div>
                                <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                                    Xác nhận mật khẩu
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--color-stone)]" />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className={cn(
                                            "w-full pl-12 pr-4 py-3 rounded-xl border",
                                            "focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]",
                                            errors.confirmPassword
                                                ? "border-[var(--color-rose)]"
                                                : "border-[var(--color-warm-gray)]"
                                        )}
                                        placeholder="••••••••"
                                    />
                                </div>
                                {errors.confirmPassword && (
                                    <p className="mt-1 text-sm text-[var(--color-rose)]">{errors.confirmPassword}</p>
                                )}
                            </div>
                        )}

                        {/* Forgot Password (Login only) */}
                        {mode === "login" && (
                            <div className="text-right">
                                <Link
                                    href="/quen-mat-khau"
                                    className="text-sm text-[var(--color-sage)] hover:underline"
                                >
                                    Quên mật khẩu?
                                </Link>
                            </div>
                        )}

                        {/* Submit Button */}
                        <motion.button
                            type="submit"
                            disabled={isLoading}
                            whileTap={{ scale: 0.98 }}
                            className={cn(
                                "w-full flex items-center justify-center gap-2",
                                "py-4 rounded-full",
                                "bg-[var(--color-charcoal)] text-white font-semibold",
                                "hover:bg-[var(--color-sage)] transition-colors",
                                "disabled:opacity-50 disabled:cursor-not-allowed"
                            )}
                        >
                            {isLoading ? (
                                "Đang xử lý..."
                            ) : (
                                <>
                                    {mode === "login" ? "Đăng nhập" : "Tạo tài khoản"}
                                    <ArrowRight className="h-5 w-5" />
                                </>
                            )}
                        </motion.button>

                        {/* Divider */}
                        <div className="relative my-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-[var(--color-warm-gray)]" />
                            </div>
                            <div className="relative flex justify-center">
                                <span className="bg-[var(--color-off-white)] px-4 text-sm text-[var(--color-stone)]">
                                    hoặc
                                </span>
                            </div>
                        </div>

                        {/* Social Login */}
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                className="flex items-center justify-center gap-2 py-3 rounded-xl border border-[var(--color-warm-gray)] hover:bg-[var(--color-soft-gray)] transition-colors"
                            >
                                <svg className="h-5 w-5" viewBox="0 0 24 24">
                                    <path
                                        fill="#4285F4"
                                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    />
                                    <path
                                        fill="#34A853"
                                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    />
                                    <path
                                        fill="#FBBC05"
                                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                    />
                                    <path
                                        fill="#EA4335"
                                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                    />
                                </svg>
                                <span className="text-sm font-medium">Google</span>
                            </button>
                            <button
                                type="button"
                                className="flex items-center justify-center gap-2 py-3 rounded-xl border border-[var(--color-warm-gray)] hover:bg-[var(--color-soft-gray)] transition-colors"
                            >
                                <svg className="h-5 w-5" fill="#1877F2" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                                <span className="text-sm font-medium">Facebook</span>
                            </button>
                        </div>
                    </motion.form>

                    {/* Mobile back link */}
                    <div className="lg:hidden mt-8 text-center">
                        <Link
                            href="/"
                            className="text-sm text-[var(--color-stone)] hover:text-[var(--color-charcoal)]"
                        >
                            ← Về trang chủ
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
