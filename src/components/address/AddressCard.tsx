"use client";

import { useTransition } from "react";
import { Loader2, MapPin, MoreVertical, Trash, Edit, CheckCircle2 } from "lucide-react";
import { deleteAddress, setDefaultAddress } from "@/actions/address";
import { toast } from "sonner";
import { cn } from "@/lib/cn";
import { useState } from "react";

interface Address {
    id: string;
    fullName: string;
    phone: string;
    province: string;
    district: string;
    ward: string;
    specificAddress: string;
    isDefault: boolean;
}

interface AddressCardProps {
    address: Address;
    onEdit: (address: Address) => void;
}

export default function AddressCard({ address, onEdit }: AddressCardProps) {
    const [isPending, startTransition] = useTransition();
    const [viewMode, setViewMode] = useState(false); // Can be used for mobile toggle if needed

    const handleSetDefault = () => {
        startTransition(async () => {
            const result = await setDefaultAddress(address.id);
            if (result.error) toast.error(result.error);
            else toast.success("Đã đặt làm địa chỉ mặc định");
        });
    };

    const handleDelete = () => {
        if (!confirm("Bạn có chắc chắn muốn xóa địa chỉ này?")) return;
        startTransition(async () => {
            const result = await deleteAddress(address.id);
            if (result.error) toast.error(result.error);
            else toast.success("Đã xóa địa chỉ");
        });
    };

    return (
        <div className={cn(
            "p-5 rounded-2xl border transition-all",
            address.isDefault
                ? "border-[var(--color-sage)] bg-[var(--color-sage)]/5 shadow-sm"
                : "border-gray-200 hover:border-gray-300"
        )}>
            <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                    <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-900">{address.fullName}</span>
                        <span className="block w-px h-3 bg-gray-300 mx-1" />
                        <span className="text-gray-600 font-medium">{address.phone}</span>
                    </div>

                    <p className="text-sm text-gray-600 leading-relaxed max-w-lg">
                        {address.specificAddress}, {address.ward}, {address.district}, {address.province}
                    </p>

                    {address.isDefault && (
                        <div className="pt-2">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-sage)] text-white text-xs font-medium">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Mặc định
                            </span>
                        </div>
                    )}
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                    {!address.isDefault && (
                        <button
                            onClick={handleSetDefault}
                            disabled={isPending}
                            className="px-3 py-1.5 text-xs font-medium text-[var(--color-sage)] hover:bg-[var(--color-sage)]/10 rounded-lg transition-colors border border-transparent hover:border-[var(--color-sage)]/20"
                        >
                            Thiết lập mặc định
                        </button>
                    )}

                    <div className="flex gap-2">
                        <button
                            onClick={() => onEdit(address)}
                            disabled={isPending}
                            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Sửa"
                        >
                            <Edit className="w-4 h-4" />
                        </button>
                        <button
                            onClick={handleDelete}
                            disabled={isPending}
                            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Xóa"
                        >
                            <Trash className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {isPending && (
                <div className="absolute inset-0 bg-white/50 flex items-center justify-center rounded-2xl">
                    <Loader2 className="w-5 h-5 animate-spin text-[var(--color-charcoal)]" />
                </div>
            )}
        </div>
    );
}
