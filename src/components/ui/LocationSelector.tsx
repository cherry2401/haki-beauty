"use client";

import { useState, useEffect } from "react";
import { ChevronDown, Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";
import {
    getProvinces,
    getDistricts,
    getWards,
    Province,
    District,
    Ward,
} from "@/lib/addressApi";

/* ================================
   ADDRESS SELECTOR COMPONENT
   Cascading: Province → District → Ward
   ================================ */

export interface LocationValue {
    provinceCode: number | null;
    provinceName: string;
    districtCode: number | null;
    districtName: string;
    wardCode: number | null;
    wardName: string;
}

interface LocationSelectorProps {
    value: LocationValue;
    onChange: (value: LocationValue) => void;
    errors?: {
        province?: string;
        district?: string;
        ward?: string;
    };
    className?: string;
}

/* ================================
   HELPER FUNCTIONS
   ================================ */

/**
 * Remove "Tỉnh " or "Thành phố " prefix from province name
 * Makes keyboard navigation easier (e.g., press Q for Quảng Trị)
 */
function formatProvinceName(name: string): string {
    return name
        .replace(/^Tỉnh\s+/i, "")
        .replace(/^Thành phố\s+/i, "");
}

/**
 * Remove "Quận " / "Huyện " / "Thị xã " / "Thành phố " prefix from district name
 */
function formatDistrictName(name: string): string {
    return name
        .replace(/^Quận\s+/i, "")
        .replace(/^Huyện\s+/i, "")
        .replace(/^Thị xã\s+/i, "")
        .replace(/^Thành phố\s+/i, "");
}

/**
 * Remove "Phường " / "Xã " / "Thị trấn " prefix from ward name
 */
function formatWardName(name: string): string {
    return name
        .replace(/^Phường\s+/i, "")
        .replace(/^Xã\s+/i, "")
        .replace(/^Thị trấn\s+/i, "");
}

export default function LocationSelector({
    value,
    onChange,
    errors,
    className,
}: LocationSelectorProps) {
    const [provinces, setProvinces] = useState<Province[]>([]);
    const [districts, setDistricts] = useState<District[]>([]);
    const [wards, setWards] = useState<Ward[]>([]);

    const [loadingProvinces, setLoadingProvinces] = useState(true);
    const [loadingDistricts, setLoadingDistricts] = useState(false);
    const [loadingWards, setLoadingWards] = useState(false);

    // Load provinces on mount
    useEffect(() => {
        const fetchProvinces = async () => {
            setLoadingProvinces(true);
            const data = await getProvinces();
            setProvinces(data);
            setLoadingProvinces(false);
        };
        fetchProvinces();
    }, []);

    // Load districts when province changes
    useEffect(() => {
        if (value.provinceCode) {
            const fetchDistricts = async () => {
                setLoadingDistricts(true);
                const data = await getDistricts(value.provinceCode!);
                setDistricts(data);
                setLoadingDistricts(false);
            };
            fetchDistricts();
        } else {
            setDistricts([]);
        }
    }, [value.provinceCode]);

    // Load wards when district changes
    useEffect(() => {
        if (value.districtCode) {
            const fetchWards = async () => {
                setLoadingWards(true);
                const data = await getWards(value.districtCode!);
                setWards(data);
                setLoadingWards(false);
            };
            fetchWards();
        } else {
            setWards([]);
        }
    }, [value.districtCode]);

    const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const code = e.target.value ? parseInt(e.target.value) : null;
        const name = code
            ? provinces.find((p) => p.code === code)?.name || ""
            : "";

        onChange({
            provinceCode: code,
            provinceName: name,
            districtCode: null,
            districtName: "",
            wardCode: null,
            wardName: "",
        });
    };

    const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const code = e.target.value ? parseInt(e.target.value) : null;
        const name = code
            ? districts.find((d) => d.code === code)?.name || ""
            : "";

        onChange({
            ...value,
            districtCode: code,
            districtName: name,
            wardCode: null,
            wardName: "",
        });
    };

    const handleWardChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const code = e.target.value ? parseInt(e.target.value) : null;
        const name = code ? wards.find((w) => w.code === code)?.name || "" : "";

        onChange({
            ...value,
            wardCode: code,
            wardName: name,
        });
    };

    const selectBaseClass = cn(
        "w-full px-4 py-3 rounded-xl border appearance-none bg-white",
        "focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]",
        "disabled:bg-gray-100 disabled:cursor-not-allowed"
    );

    return (
        <div className={cn("grid grid-cols-1 sm:grid-cols-3 gap-4", className)}>
            {/* Province Select */}
            <div>
                <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                    Tỉnh/Thành phố <span className="text-[var(--color-rose)]">*</span>
                </label>
                <div className="relative">
                    <select
                        value={value.provinceCode || ""}
                        onChange={handleProvinceChange}
                        disabled={loadingProvinces}
                        className={cn(
                            selectBaseClass,
                            errors?.province
                                ? "border-[var(--color-rose)]"
                                : "border-[var(--color-warm-gray)]"
                        )}
                    >
                        <option value="">
                            {loadingProvinces ? "Đang tải..." : "Chọn tỉnh/thành"}
                        </option>
                        {provinces.map((province) => (
                            <option key={province.code} value={province.code}>
                                {formatProvinceName(province.name)}
                            </option>
                        ))}
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                        {loadingProvinces ? (
                            <Loader2 className="h-5 w-5 text-[var(--color-stone)] animate-spin" />
                        ) : (
                            <ChevronDown className="h-5 w-5 text-[var(--color-stone)]" />
                        )}
                    </div>
                </div>
                {errors?.province && (
                    <p className="mt-1 text-sm text-[var(--color-rose)]">{errors.province}</p>
                )}
            </div>

            {/* District Select */}
            <div>
                <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                    Quận/Huyện <span className="text-[var(--color-rose)]">*</span>
                </label>
                <div className="relative">
                    <select
                        value={value.districtCode || ""}
                        onChange={handleDistrictChange}
                        disabled={!value.provinceCode || loadingDistricts}
                        className={cn(
                            selectBaseClass,
                            errors?.district
                                ? "border-[var(--color-rose)]"
                                : "border-[var(--color-warm-gray)]"
                        )}
                    >
                        <option value="">
                            {loadingDistricts
                                ? "Đang tải..."
                                : !value.provinceCode
                                    ? "Chọn tỉnh/thành trước"
                                    : "Chọn quận/huyện"}
                        </option>
                        {districts.map((district) => (
                            <option key={district.code} value={district.code}>
                                {district.name}
                            </option>
                        ))}
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                        {loadingDistricts ? (
                            <Loader2 className="h-5 w-5 text-[var(--color-stone)] animate-spin" />
                        ) : (
                            <ChevronDown className="h-5 w-5 text-[var(--color-stone)]" />
                        )}
                    </div>
                </div>
                {errors?.district && (
                    <p className="mt-1 text-sm text-[var(--color-rose)]">{errors.district}</p>
                )}
            </div>

            {/* Ward Select */}
            <div>
                <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                    Phường/Xã <span className="text-[var(--color-rose)]">*</span>
                </label>
                <div className="relative">
                    <select
                        value={value.wardCode || ""}
                        onChange={handleWardChange}
                        disabled={!value.districtCode || loadingWards}
                        className={cn(
                            selectBaseClass,
                            errors?.ward
                                ? "border-[var(--color-rose)]"
                                : "border-[var(--color-warm-gray)]"
                        )}
                    >
                        <option value="">
                            {loadingWards
                                ? "Đang tải..."
                                : !value.districtCode
                                    ? "Chọn quận/huyện trước"
                                    : "Chọn phường/xã"}
                        </option>
                        {wards.map((ward) => (
                            <option key={ward.code} value={ward.code}>
                                {ward.name}
                            </option>
                        ))}
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                        {loadingWards ? (
                            <Loader2 className="h-5 w-5 text-[var(--color-stone)] animate-spin" />
                        ) : (
                            <ChevronDown className="h-5 w-5 text-[var(--color-stone)]" />
                        )}
                    </div>
                </div>
                {errors?.ward && (
                    <p className="mt-1 text-sm text-[var(--color-rose)]">{errors.ward}</p>
                )}
            </div>
        </div>
    );
}
