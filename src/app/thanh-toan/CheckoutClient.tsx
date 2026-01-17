"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
    ChevronRight,
    CreditCard,
    Wallet,
    Building2,
    Truck,
    ShieldCheck,
    ChevronDown,
    Check,
    MapPin,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { useCartStore } from "@/store/cartStore";
import { toast } from "sonner";
import AddressSelector, { AddressValue } from "@/components/checkout/AddressSelector";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

/* ================================
   SAVED ADDRESS TYPE
   ================================ */

interface SavedAddress {
    id: string;
    fullName: string;
    phone: string;
    province: string;
    district: string;
    ward: string;
    specificAddress: string;
    isDefault: boolean;
}

interface CheckoutClientProps {
    savedAddresses: SavedAddress[];
    isLoggedIn: boolean;
}

/* ================================
   TYPES
   ================================ */

interface CustomerInfo {
    fullName: string;
    phone: string;
    email: string;
    address: string;
    note: string;
}

type PaymentMethod = "cod" | "bank" | "momo" | "vnpay";

const paymentMethods = [
    { id: "cod" as const, name: "Thanh toán khi nhận hàng (COD)", icon: Truck },
    { id: "bank" as const, name: "Chuyển khoản ngân hàng", icon: Building2 },
    { id: "momo" as const, name: "Ví MoMo", icon: Wallet },
    { id: "vnpay" as const, name: "VNPay", icon: CreditCard },
];

/* ================================
   CHECKOUT PAGE
   ================================ */

export default function CheckoutClient({ savedAddresses, isLoggedIn }: CheckoutClientProps) {
    const router = useRouter();
    const { items, getTotalPrice, clearCart } = useCartStore();
    const [isMounted, setIsMounted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);

    // Saved address selection
    const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
    const [useNewAddress, setUseNewAddress] = useState(savedAddresses.length === 0);

    const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
        fullName: "",
        phone: "",
        email: "",
        address: "",
        note: "",
    });

    const [addressValue, setAddressValue] = useState<AddressValue>({
        provinceCode: null,
        provinceName: "",
        districtCode: null,
        districtName: "",
        wardCode: null,
        wardName: "",
    });

    const [addressErrors, setAddressErrors] = useState<{
        province?: string;
        district?: string;
        ward?: string;
    }>({});

    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
    const [errors, setErrors] = useState<Partial<CustomerInfo>>({});

    // Discount code states
    const [discountCode, setDiscountCode] = useState("");
    const [discountAmount, setDiscountAmount] = useState(0);
    const [discountError, setDiscountError] = useState("");
    const [appliedCode, setAppliedCode] = useState<string | null>(null);

    // Address modal state
    const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
    const [tempSelectedAddressId, setTempSelectedAddressId] = useState<string | null>(null);

    useEffect(() => {
        setIsMounted(true);

        // Auto-select default address on mount
        if (savedAddresses.length > 0) {
            const defaultAddress = savedAddresses.find((a) => a.isDefault) || savedAddresses[0];
            if (defaultAddress) {
                handleSelectSavedAddress(defaultAddress);
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Handle selecting a saved address - fill form with data
    const handleSelectSavedAddress = (address: SavedAddress) => {
        setSelectedAddressId(address.id);
        setUseNewAddress(false);

        // Fill customer info
        setCustomerInfo((prev) => ({
            ...prev,
            fullName: address.fullName,
            phone: address.phone,
            address: address.specificAddress,
        }));

        // For location, we only have names saved (not codes)
        // So we set the names and let user know location is pre-filled
        setAddressValue({
            provinceCode: null, // We don't have codes stored
            provinceName: address.province,
            districtCode: null,
            districtName: address.district,
            wardCode: null,
            wardName: address.ward,
        });

        // Clear any existing errors
        setErrors({});
        setAddressErrors({});
    };

    // Handle choosing to enter new address
    const handleUseNewAddress = () => {
        setSelectedAddressId(null);
        setUseNewAddress(true);

        // Reset form
        setCustomerInfo({
            fullName: "",
            phone: "",
            email: "",
            address: "",
            note: "",
        });
        setAddressValue({
            provinceCode: null,
            provinceName: "",
            districtCode: null,
            districtName: "",
            wardCode: null,
            wardName: "",
        });
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
        }).format(price);
    };

    const validateForm = (): boolean => {
        const newErrors: Partial<CustomerInfo> = {};
        const newAddressErrors: typeof addressErrors = {};

        if (!customerInfo.fullName.trim()) {
            newErrors.fullName = "Vui lòng nhập họ tên";
        }
        if (!customerInfo.phone.trim()) {
            newErrors.phone = "Vui lòng nhập số điện thoại";
        } else if (!/^(0[3-9])[0-9]{8}$/.test(customerInfo.phone)) {
            newErrors.phone = "Số điện thoại không hợp lệ";
        }
        // Email is optional - only validate format if provided
        if (customerInfo.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerInfo.email)) {
            newErrors.email = "Email không hợp lệ";
        }

        // If using saved address, skip code validation (we have names)
        // If using new address, validate codes
        if (useNewAddress) {
            if (!addressValue.provinceCode) {
                newAddressErrors.province = "Vui lòng chọn tỉnh/thành";
            }
            if (!addressValue.districtCode) {
                newAddressErrors.district = "Vui lòng chọn quận/huyện";
            }
            if (!addressValue.wardCode) {
                newAddressErrors.ward = "Vui lòng chọn phường/xã";
            }
        } else {
            // Using saved address - validate names instead
            if (!addressValue.provinceName) {
                newAddressErrors.province = "Vui lòng chọn địa chỉ";
            }
            if (!addressValue.districtName) {
                newAddressErrors.district = "Vui lòng chọn địa chỉ";
            }
            if (!addressValue.wardName) {
                newAddressErrors.ward = "Vui lòng chọn địa chỉ";
            }
        }

        if (!customerInfo.address.trim()) {
            newErrors.address = "Vui lòng nhập địa chỉ cụ thể";
        }

        setErrors(newErrors);
        setAddressErrors(newAddressErrors);
        return Object.keys(newErrors).length === 0 && Object.keys(newAddressErrors).length === 0;
    };

    const handleInputChange = (field: keyof CustomerInfo, value: string) => {
        setCustomerInfo((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: undefined }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsSubmitting(true);

        try {
            // Prepare order data
            const orderData = {
                customer: {
                    fullName: customerInfo.fullName,
                    phone: customerInfo.phone,
                    email: customerInfo.email,
                    address: customerInfo.address,
                    province: addressValue.provinceName,
                    district: addressValue.districtName,
                    ward: addressValue.wardName,
                    note: customerInfo.note,
                },
                items: items.map((item) => ({
                    name: item.product.name,
                    brand: item.product.brand,
                    price: item.product.price,
                    quantity: item.quantity,
                })),
                subtotal: getTotalPrice(),
                shippingFee,
                discount: discountAmount,
                total: totalAmount,
                paymentMethod,
                discountCode: appliedCode || undefined,
            };

            // Send order to API (which sends Telegram notification)
            const response = await fetch("/api/order", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(orderData),
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.error || "Failed to submit order");
            }

            // Success - Clear cart first
            clearCart();

            // Redirect to payment page (handles both COD and BANK)
            router.push(`/thanh-toan/payment/${result.orderId}`);

        } catch (error) {
            console.error("Order submission error:", error);
            toast.error("Có lỗi xảy ra khi đặt hàng", {
                description: "Vui lòng thử lại hoặc liên hệ hotline để được hỗ trợ.",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    // Handle coupon code application
    const handleApplyCoupon = () => {
        const code = discountCode.trim().toUpperCase();
        setDiscountError("");

        if (!code) {
            setDiscountError("Vui lòng nhập mã giảm giá");
            return;
        }

        // Mock coupon codes
        if (code === "WELCOME") {
            setDiscountAmount(50000);
            setAppliedCode(code);
            setDiscountCode("");
        } else if (code === "SALE10") {
            const discount = Math.round(getTotalPrice() * 0.1);
            setDiscountAmount(discount);
            setAppliedCode(code);
            setDiscountCode("");
        } else {
            setDiscountError("Mã giảm giá không tồn tại");
            setDiscountAmount(0);
            setAppliedCode(null);
        }
    };

    // Remove applied coupon
    const handleRemoveCoupon = () => {
        setAppliedCode(null);
        setDiscountAmount(0);
        setDiscountCode("");
    };

    const shippingFee = getTotalPrice() >= 500000 ? 0 : 30000;
    const totalAmount = getTotalPrice() + shippingFee - discountAmount;

    if (!isMounted) return null;

    // Order success view
    if (orderPlaced) {
        return (
            <div className="min-h-screen bg-[var(--color-off-white)] flex items-center justify-center px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-md w-full bg-white rounded-2xl p-8 text-center shadow-lg"
                >
                    <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-6">
                        <Check className="h-8 w-8 text-green-600" />
                    </div>
                    <h1 className="font-serif text-2xl font-semibold text-[var(--color-charcoal)] mb-2">
                        Đặt hàng thành công!
                    </h1>
                    <p className="text-[var(--color-stone)] mb-6">
                        Cảm ơn bạn đã mua hàng tại HaKi Beauty. Chúng tôi sẽ liên hệ xác nhận đơn hàng trong thời gian sớm nhất.
                    </p>
                    <Link
                        href="/"
                        className="inline-block px-8 py-3 rounded-full bg-[var(--color-charcoal)] text-white font-medium hover:bg-[var(--color-sage)] transition-colors"
                    >
                        Tiếp tục mua sắm
                    </Link>
                </motion.div>
            </div>
        );
    }

    // Empty cart
    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-[var(--color-off-white)] flex items-center justify-center px-4">
                <div className="text-center">
                    <h1 className="font-serif text-2xl font-semibold text-[var(--color-charcoal)] mb-4">
                        Giỏ hàng trống
                    </h1>
                    <p className="text-[var(--color-stone)] mb-6">
                        Bạn chưa có sản phẩm nào trong giỏ hàng
                    </p>
                    <Link
                        href="/san-pham"
                        className="inline-block px-8 py-3 rounded-full bg-[var(--color-charcoal)] text-white font-medium hover:bg-[var(--color-sage)] transition-colors"
                    >
                        Khám phá sản phẩm
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[var(--color-off-white)]">
            {/* Breadcrumb */}
            <nav className="bg-white border-b border-[var(--color-warm-gray)]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
                    <ol className="flex items-center gap-2 text-sm">
                        <li>
                            <Link href="/" className="text-[var(--color-stone)] hover:text-[var(--color-charcoal)]">
                                Trang chủ
                            </Link>
                        </li>
                        <ChevronRight className="h-4 w-4 text-[var(--color-stone)]" />
                        <li className="text-[var(--color-charcoal)] font-medium">
                            Thanh toán
                        </li>
                    </ol>
                </div>
            </nav>

            <form onSubmit={handleSubmit}>
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* ===== CUSTOMER INFO & PAYMENT ===== */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* ===== COMPACT ADDRESS CARD (Shopee style) ===== */}
                            {isLoggedIn && savedAddresses.length > 0 && (
                                <div className="bg-white rounded-2xl p-5 shadow-sm">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex gap-3">
                                            <div className="w-10 h-10 rounded-full bg-[var(--color-sage)]/10 flex items-center justify-center flex-shrink-0">
                                                <MapPin className="w-5 h-5 text-[var(--color-sage)]" />
                                            </div>
                                            {!useNewAddress && selectedAddressId ? (
                                                <div>
                                                    <div className="flex items-center gap-2 flex-wrap">
                                                        <span className="font-semibold text-[var(--color-charcoal)]">
                                                            {customerInfo.fullName}
                                                        </span>
                                                        <span className="text-[var(--color-stone)]">|</span>
                                                        <span className="text-[var(--color-stone)]">
                                                            {customerInfo.phone}
                                                        </span>
                                                        {savedAddresses.find(a => a.id === selectedAddressId)?.isDefault && (
                                                            <span className="px-2 py-0.5 rounded-full bg-[var(--color-sage)] text-white text-xs font-medium">
                                                                Mặc định
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="text-sm text-[var(--color-stone)] mt-1">
                                                        {customerInfo.address}, {addressValue.wardName}, {addressValue.districtName}, {addressValue.provinceName}
                                                    </p>
                                                </div>
                                            ) : (
                                                <div>
                                                    <span className="font-semibold text-[var(--color-charcoal)]">
                                                        Địa chỉ mới
                                                    </span>
                                                    <p className="text-sm text-[var(--color-stone)] mt-1">
                                                        Nhập thông tin giao hàng bên dưới
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setTempSelectedAddressId(selectedAddressId);
                                                setIsAddressModalOpen(true);
                                            }}
                                            className="text-sm font-medium text-[var(--color-sage)] hover:text-[var(--color-charcoal)] transition-colors whitespace-nowrap"
                                        >
                                            Thay đổi
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* ===== ADDRESS SELECTION MODAL ===== */}
                            <Dialog open={isAddressModalOpen} onOpenChange={setIsAddressModalOpen}>
                                <DialogContent className="sm:max-w-[500px] max-h-[80vh] overflow-y-auto">
                                    <DialogHeader>
                                        <DialogTitle>Địa chỉ của tôi</DialogTitle>
                                    </DialogHeader>
                                    <div className="space-y-3 py-4">
                                        {savedAddresses.map((addr) => (
                                            <label
                                                key={addr.id}
                                                className={cn(
                                                    "flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all",
                                                    tempSelectedAddressId === addr.id
                                                        ? "border-[var(--color-sage)] bg-[var(--color-sage)]/5"
                                                        : "border-gray-200 hover:border-[var(--color-sage)]/50"
                                                )}
                                            >
                                                <input
                                                    type="radio"
                                                    name="modalAddress"
                                                    value={addr.id}
                                                    checked={tempSelectedAddressId === addr.id}
                                                    onChange={() => setTempSelectedAddressId(addr.id)}
                                                    className="sr-only"
                                                />
                                                <div className={cn(
                                                    "w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5",
                                                    tempSelectedAddressId === addr.id
                                                        ? "border-[var(--color-sage)] bg-[var(--color-sage)]"
                                                        : "border-gray-300"
                                                )}>
                                                    {tempSelectedAddressId === addr.id && (
                                                        <Check className="w-3 h-3 text-white" />
                                                    )}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 flex-wrap">
                                                        <span className="font-medium text-[var(--color-charcoal)]">
                                                            {addr.fullName}
                                                        </span>
                                                        <span className="text-[var(--color-stone)]">{addr.phone}</span>
                                                        {addr.isDefault && (
                                                            <span className="px-2 py-0.5 rounded-full bg-[var(--color-sage)] text-white text-xs font-medium">
                                                                Mặc định
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="text-sm text-[var(--color-stone)] mt-1">
                                                        {addr.specificAddress}, {addr.ward}, {addr.district}, {addr.province}
                                                    </p>
                                                </div>
                                            </label>
                                        ))}

                                        {/* Add new address option */}
                                        <label
                                            className={cn(
                                                "flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all",
                                                tempSelectedAddressId === "new"
                                                    ? "border-[var(--color-sage)] bg-[var(--color-sage)]/5"
                                                    : "border-gray-200 hover:border-[var(--color-sage)]/50"
                                            )}
                                        >
                                            <input
                                                type="radio"
                                                name="modalAddress"
                                                value="new"
                                                checked={tempSelectedAddressId === "new"}
                                                onChange={() => setTempSelectedAddressId("new")}
                                                className="sr-only"
                                            />
                                            <div className={cn(
                                                "w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0",
                                                tempSelectedAddressId === "new"
                                                    ? "border-[var(--color-sage)] bg-[var(--color-sage)]"
                                                    : "border-gray-300"
                                            )}>
                                                {tempSelectedAddressId === "new" && (
                                                    <Check className="w-3 h-3 text-white" />
                                                )}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-lg">+</span>
                                                <span className="font-medium text-[var(--color-charcoal)]">
                                                    Thêm địa chỉ mới
                                                </span>
                                            </div>
                                        </label>
                                    </div>

                                    {/* Confirm button */}
                                    <div className="pt-4 border-t">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                if (tempSelectedAddressId === "new") {
                                                    handleUseNewAddress();
                                                } else if (tempSelectedAddressId) {
                                                    const selected = savedAddresses.find(a => a.id === tempSelectedAddressId);
                                                    if (selected) handleSelectSavedAddress(selected);
                                                }
                                                setIsAddressModalOpen(false);
                                            }}
                                            className="w-full py-3 bg-[var(--color-charcoal)] text-white font-medium rounded-xl hover:bg-[var(--color-sage)] transition-colors"
                                        >
                                            Xác nhận
                                        </button>
                                    </div>
                                </DialogContent>
                            </Dialog>

                            {/* Customer Information Form - HIDE when using saved address */}
                            <div className={cn(
                                "bg-white rounded-2xl p-6 shadow-sm",
                                isLoggedIn && savedAddresses.length > 0 && !useNewAddress && "hidden"
                            )}>
                                <h2 className="font-serif text-xl font-semibold text-[var(--color-charcoal)] mb-6">
                                    Thông tin giao hàng
                                </h2>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {/* Full Name */}
                                    <div className="sm:col-span-2">
                                        <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                                            Họ và tên <span className="text-[var(--color-rose)]">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={customerInfo.fullName}
                                            onChange={(e) => handleInputChange("fullName", e.target.value)}
                                            className={cn(
                                                "w-full px-4 py-3 rounded-xl border",
                                                "focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]",
                                                errors.fullName
                                                    ? "border-[var(--color-rose)]"
                                                    : "border-[var(--color-warm-gray)]"
                                            )}
                                            placeholder="Nguyễn Văn A"
                                        />
                                        {errors.fullName && (
                                            <p className="mt-1 text-sm text-[var(--color-rose)]">{errors.fullName}</p>
                                        )}
                                    </div>

                                    {/* Phone */}
                                    <div>
                                        <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                                            Số điện thoại <span className="text-[var(--color-rose)]">*</span>
                                        </label>
                                        <input
                                            type="tel"
                                            value={customerInfo.phone}
                                            onChange={(e) => handleInputChange("phone", e.target.value)}
                                            className={cn(
                                                "w-full px-4 py-3 rounded-xl border",
                                                "focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]",
                                                errors.phone
                                                    ? "border-[var(--color-rose)]"
                                                    : "border-[var(--color-warm-gray)]"
                                            )}
                                            placeholder="0901234567"
                                        />
                                        {errors.phone && (
                                            <p className="mt-1 text-sm text-[var(--color-rose)]">{errors.phone}</p>
                                        )}
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                                            Email <span className="text-[var(--color-stone)] font-normal">(tuỳ chọn)</span>
                                        </label>
                                        <input
                                            type="email"
                                            value={customerInfo.email}
                                            onChange={(e) => handleInputChange("email", e.target.value)}
                                            className={cn(
                                                "w-full px-4 py-3 rounded-xl border",
                                                "focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]",
                                                errors.email
                                                    ? "border-[var(--color-rose)]"
                                                    : "border-[var(--color-warm-gray)]"
                                            )}
                                            placeholder="email@example.com"
                                        />
                                        {errors.email && (
                                            <p className="mt-1 text-sm text-[var(--color-rose)]">{errors.email}</p>
                                        )}
                                    </div>

                                    {/* Address Selector (Province/District/Ward) */}
                                    <div className="sm:col-span-2">
                                        <AddressSelector
                                            value={addressValue}
                                            onChange={(val) => {
                                                setAddressValue(val);
                                                setAddressErrors({});
                                            }}
                                            errors={addressErrors}
                                        />
                                    </div>

                                    {/* Address */}
                                    <div className="sm:col-span-2">
                                        <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                                            Địa chỉ cụ thể <span className="text-[var(--color-rose)]">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={customerInfo.address}
                                            onChange={(e) => handleInputChange("address", e.target.value)}
                                            className={cn(
                                                "w-full px-4 py-3 rounded-xl border",
                                                "focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]",
                                                errors.address
                                                    ? "border-[var(--color-rose)]"
                                                    : "border-[var(--color-warm-gray)]"
                                            )}
                                            placeholder="Số nhà, tên đường, phường/xã"
                                        />
                                        {errors.address && (
                                            <p className="mt-1 text-sm text-[var(--color-rose)]">{errors.address}</p>
                                        )}
                                    </div>

                                    {/* Note */}
                                    <div className="sm:col-span-2">
                                        <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                                            Ghi chú
                                        </label>
                                        <textarea
                                            value={customerInfo.note}
                                            onChange={(e) => handleInputChange("note", e.target.value)}
                                            rows={3}
                                            className="w-full px-4 py-3 rounded-xl border border-[var(--color-warm-gray)] focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] resize-none"
                                            placeholder="Ghi chú cho đơn hàng (nếu có)"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Payment Methods */}
                            <div className="bg-white rounded-2xl p-6 shadow-sm">
                                <h2 className="font-serif text-xl font-semibold text-[var(--color-charcoal)] mb-6">
                                    Phương thức thanh toán
                                </h2>

                                <div className="space-y-3">
                                    {paymentMethods.map((method) => (
                                        <label
                                            key={method.id}
                                            className={cn(
                                                "flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all",
                                                paymentMethod === method.id
                                                    ? "border-[var(--color-sage)] bg-[var(--color-sage)]/5"
                                                    : "border-[var(--color-warm-gray)] hover:border-[var(--color-sage)]/50"
                                            )}
                                        >
                                            <input
                                                type="radio"
                                                name="paymentMethod"
                                                value={method.id}
                                                checked={paymentMethod === method.id}
                                                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                                                className="sr-only"
                                            />
                                            <div
                                                className={cn(
                                                    "w-10 h-10 rounded-full flex items-center justify-center",
                                                    paymentMethod === method.id
                                                        ? "bg-[var(--color-sage)] text-white"
                                                        : "bg-[var(--color-soft-gray)] text-[var(--color-stone)]"
                                                )}
                                            >
                                                <method.icon className="h-5 w-5" />
                                            </div>
                                            <span className="font-medium text-[var(--color-charcoal)]">
                                                {method.name}
                                            </span>
                                            {paymentMethod === method.id && (
                                                <Check className="ml-auto h-5 w-5 text-[var(--color-sage)]" />
                                            )}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* ===== ORDER SUMMARY ===== */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-24 bg-white rounded-2xl p-6 shadow-sm">
                                <h2 className="font-serif text-xl font-semibold text-[var(--color-charcoal)] mb-3">
                                    Đơn hàng của bạn
                                </h2>

                                {/* Cart Items - pt-2 pr-2 gives space for badge overflow */}
                                <div className="space-y-4 max-h-64 overflow-y-auto mb-6 pt-2 pr-2">
                                    {items.map((item) => (
                                        <div key={item.product.id} className="flex gap-3">
                                            {/* Wrapper: ONLY relative + overflow-visible, NO border/rounded */}
                                            <div className="relative overflow-visible w-16 h-20 flex-shrink-0">
                                                {/* Image container: has border + rounded + overflow-hidden */}
                                                <div className="absolute inset-0 rounded-md border border-gray-200 overflow-hidden">
                                                    <Image
                                                        src={item.product.image}
                                                        alt={item.product.name}
                                                        fill
                                                        className="object-cover"
                                                        sizes="64px"
                                                    />
                                                </div>
                                                {/* Badge: floats outside with z-10 */}
                                                <span className="absolute -top-2 -right-2 z-10 w-5 h-5 rounded-full bg-gray-600 text-white text-xs font-medium flex items-center justify-center shadow-sm">
                                                    {item.quantity}
                                                </span>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs text-[var(--color-stone)]">{item.product.brand}</p>
                                                <p className="text-sm font-medium text-[var(--color-charcoal)] line-clamp-2">
                                                    {item.product.name}
                                                </p>
                                                <p className="text-sm font-bold text-[var(--color-rose)] mt-1">
                                                    {formatPrice(item.product.price * item.quantity)}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Discount Code Input */}
                                <div className="border-t border-[var(--color-warm-gray)] pt-4">
                                    {appliedCode ? (
                                        <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
                                            <div className="flex items-center gap-2">
                                                <Check className="h-4 w-4 text-green-600" />
                                                <span className="text-sm font-medium text-green-700">
                                                    Mã {appliedCode} đã áp dụng
                                                </span>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={handleRemoveCoupon}
                                                className="text-xs text-[var(--color-stone)] hover:text-[var(--color-rose)] underline"
                                            >
                                                Xóa
                                            </button>
                                        </div>
                                    ) : (
                                        <div>
                                            <div className="flex gap-2">
                                                <input
                                                    type="text"
                                                    value={discountCode}
                                                    onChange={(e) => {
                                                        setDiscountCode(e.target.value);
                                                        setDiscountError("");
                                                    }}
                                                    placeholder="Nhập mã giảm giá"
                                                    className="flex-1 px-3 py-2 text-sm rounded-lg border border-[var(--color-warm-gray)] focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={handleApplyCoupon}
                                                    className="px-4 py-2 text-sm font-medium rounded-lg bg-[var(--color-charcoal)] text-white hover:bg-[var(--color-sage)] transition-colors"
                                                >
                                                    Áp dụng
                                                </button>
                                            </div>
                                            {discountError && (
                                                <p className="mt-1 text-xs text-[var(--color-rose)]">{discountError}</p>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {/* Summary */}
                                <div className="border-t border-[var(--color-warm-gray)] pt-4 space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-[var(--color-stone)]">Tạm tính</span>
                                        <span className="font-medium">{formatPrice(getTotalPrice())}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-[var(--color-stone)]">Phí vận chuyển</span>
                                        <span className="font-medium">
                                            {shippingFee === 0 ? (
                                                <span className="text-green-600">Miễn phí</span>
                                            ) : (
                                                formatPrice(shippingFee)
                                            )}
                                        </span>
                                    </div>
                                    {discountAmount > 0 && (
                                        <div className="flex justify-between text-sm">
                                            <span className="text-green-600">Giảm giá</span>
                                            <span className="font-medium text-green-600">- {formatPrice(discountAmount)}</span>
                                        </div>
                                    )}
                                    {shippingFee > 0 && (
                                        <p className="text-xs text-[var(--color-stone)]">
                                            Miễn phí ship cho đơn từ {formatPrice(500000)}
                                        </p>
                                    )}
                                    <div className="flex justify-between text-lg font-bold pt-3 border-t border-[var(--color-warm-gray)]">
                                        <span>Tổng cộng</span>
                                        <span className="text-[var(--color-rose)]">{formatPrice(totalAmount)}</span>
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <motion.button
                                    type="submit"
                                    disabled={isSubmitting}
                                    whileTap={{ scale: 0.98 }}
                                    className={cn(
                                        "w-full py-4 rounded-full mt-6",
                                        "bg-[var(--color-charcoal)] text-white font-semibold",
                                        "hover:bg-[var(--color-sage)] transition-colors",
                                        "disabled:opacity-50 disabled:cursor-not-allowed"
                                    )}
                                >
                                    {isSubmitting ? "Đang xử lý..." : "Đặt hàng"}
                                </motion.button>

                                {/* Trust badges */}
                                <div className="flex items-center justify-center gap-4 mt-4 text-[var(--color-stone)]">
                                    <div className="flex items-center gap-1 text-xs">
                                        <ShieldCheck className="h-4 w-4" />
                                        <span>Bảo mật</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-xs">
                                        <Truck className="h-4 w-4" />
                                        <span>Giao nhanh</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
