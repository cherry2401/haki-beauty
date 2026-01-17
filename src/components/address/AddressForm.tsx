"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { addAddress, updateAddress } from "@/actions/address";
import LocationSelector, { LocationValue } from "@/components/ui/LocationSelector";
import { cn } from "@/lib/cn";
import { Loader2 } from "lucide-react";

/* ================================
   SCHEMA
   ================================ */

const addressSchema = z.object({
    fullName: z.string().min(2, "Vui lòng nhập họ tên"),
    phone: z.string().regex(/^[0-9]{10,11}$/, "Số điện thoại không hợp lệ"),
    specificAddress: z.string().min(5, "Vui lòng nhập địa chỉ cụ thể"),
    isDefault: z.boolean().optional(),
});

type AddressFormData = z.infer<typeof addressSchema>;

/* ================================
   PROPS
   ================================ */

interface AddressFormProps {
    initialData?: {
        id: string;
        fullName: string;
        phone: string;
        province: string;
        district: string;
        ward: string;
        specificAddress: string;
        isDefault: boolean;
    };
    onSuccess?: () => void;
    onCancel?: () => void;
}

/* ================================
   COMPONENT
   ================================ */

export default function AddressForm({
    initialData,
    onSuccess,
    onCancel,
}: AddressFormProps) {
    const [loading, setLoading] = useState(false);

    // Manage location state separately due to custom component
    // In edit mode, we'd need to pre-fill codes if we had them.
    // However, schema only stores names (String).
    // Mapping back from Name to Code is tricky without storing codes.
    // For now, if editing, we might need user to re-select location OR store codes in DB.
    // Prompt said: province: String.
    // So simple solution: Force re-select or implement basic name matching if possible, or just accept re-selection.
    // Better UX: Show current values as text, allow "Change location"?
    // Or just start empty location if no codes.
    // Let's rely on user selecting location for new addresses. 
    // For edit, it's problematic without codes. 
    // Let's assume for this iteration user must re-select location if editing, OR we try to match names.
    // Given complexity, let's start with empty/default location state.

    const [location, setLocation] = useState<LocationValue>({
        provinceCode: null,
        provinceName: initialData?.province || "",
        districtCode: null,
        districtName: initialData?.district || "",
        wardCode: null,
        wardName: initialData?.ward || "",
    });

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<AddressFormData>({
        resolver: zodResolver(addressSchema),
        defaultValues: {
            fullName: initialData?.fullName || "",
            phone: initialData?.phone || "",
            specificAddress: initialData?.specificAddress || "",
            isDefault: initialData?.isDefault || false,
        },
    });

    const onSubmit = async (data: AddressFormData) => {
        if (!location.provinceName || !location.districtName || !location.wardName) {
            toast.error("Vui lòng chọn đầy đủ địa chỉ hành chính");
            return;
        }

        setLoading(true);
        try {
            const payload = {
                ...data,
                province: location.provinceName,
                district: location.districtName,
                ward: location.wardName,
            };

            let result;
            if (initialData) {
                result = await updateAddress(initialData.id, payload);
            } else {
                result = await addAddress(payload);
            }

            if (result.error) {
                toast.error(result.error);
            } else {
                toast.success(initialData ? "Đã cập nhật địa chỉ" : "Đã thêm địa chỉ mới");
                onSuccess?.();
            }
        } catch (error) {
            toast.error("Có lỗi xảy ra");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
                {/* Full Name & Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium">Họ và tên</label>
                        <input
                            {...register("fullName")}
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                            placeholder="Nguyễn Văn A"
                        />
                        {errors.fullName && (
                            <p className="text-xs text-red-500">{errors.fullName.message}</p>
                        )}
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium">Số điện thoại</label>
                        <input
                            {...register("phone")}
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                            placeholder="0912345678"
                        />
                        {errors.phone && (
                            <p className="text-xs text-red-500">{errors.phone.message}</p>
                        )}
                    </div>
                </div>

                {/* Location Selector */}
                <LocationSelector
                    value={location}
                    onChange={setLocation}
                    errors={{
                        province: !location.provinceName ? "Vui lòng chọn" : undefined,
                        district: !location.districtName && location.provinceName ? "Vui lòng chọn" : undefined,
                        ward: !location.wardName && location.districtName ? "Vui lòng chọn" : undefined,
                    }}
                />

                {/* Specific Address */}
                <div className="space-y-1.5">
                    <label className="text-sm font-medium">Địa chỉ cụ thể</label>
                    <textarea
                        {...register("specificAddress")}
                        rows={2}
                        className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                        placeholder="Số nhà, tên đường, tòa nhà..."
                    />
                    {errors.specificAddress && (
                        <p className="text-xs text-red-500">{errors.specificAddress.message}</p>
                    )}
                </div>

                {/* Default Checkbox */}
                <label className="flex items-center gap-2 cursor-pointer">
                    <input
                        type="checkbox"
                        {...register("isDefault")}
                        className="w-4 h-4 rounded border-gray-300 text-[var(--color-sage)] focus:ring-[var(--color-sage)]"
                    />
                    <span className="text-sm text-gray-700">Đặt làm địa chỉ mặc định</span>
                </label>
            </div>

            {/* Actions */}
            <div className="flex gap-3 justify-end pt-4 border-t border-gray-100">
                {onCancel && (
                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={loading}
                        className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                        Hủy
                    </button>
                )}
                <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center gap-2 px-6 py-2 bg-[var(--color-charcoal)] text-white text-sm font-medium rounded-lg hover:bg-black/90 transition-colors disabled:opacity-50"
                >
                    {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                    {initialData ? "Lưu thay đổi" : "Thêm mới"}
                </button>
            </div>
        </form>
    );
}
