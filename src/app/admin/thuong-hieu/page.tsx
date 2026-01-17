"use client";

import { useState, useEffect, useTransition } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
    Plus,
    Edit,
    Trash2,
    Save,
    X,
    Loader2,
    GripVertical,
    ImageIcon,
} from "lucide-react";
import { getAllBrands, saveBrand, deleteBrand, Brand } from "@/lib/actions/brands";
import ImageUploader from "@/components/admin/ImageUploader";

/* ================================
   BRAND MANAGEMENT PAGE
   ================================ */

export default function BrandManagementPage() {
    const [brands, setBrands] = useState<Brand[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingBrand, setEditingBrand] = useState<Partial<Brand> | null>(null);
    const [isPending, startTransition] = useTransition();
    const router = useRouter();

    // Load brands on mount
    useEffect(() => {
        loadBrands();
    }, []);

    const loadBrands = async () => {
        setLoading(true);
        const data = await getAllBrands();
        setBrands(data);
        setLoading(false);
    };

    const handleSave = async () => {
        if (!editingBrand?.name) return;

        startTransition(async () => {
            const result = await saveBrand({
                id: editingBrand.id,
                name: editingBrand.name || "",
                slug: editingBrand.slug || editingBrand.name?.toLowerCase().replace(/\s+/g, "-") || "",
                logo: editingBrand.logo || "",
                description: editingBrand.description || "",
                isActive: editingBrand.isActive ?? true,
                order: editingBrand.order ?? brands.length + 1,
            });

            if (result.success) {
                await loadBrands();
                setEditingBrand(null);
                router.refresh(); // Instant UI update
            }
        });
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Bạn có chắc muốn xóa thương hiệu này?")) return;

        startTransition(async () => {
            const result = await deleteBrand(id);
            if (result.success) {
                await loadBrands();
                router.refresh(); // Instant UI update
            }
        });
    };

    const startEdit = (brand?: Brand) => {
        setEditingBrand(brand || {
            name: "",
            slug: "",
            logo: "",
            description: "",
            isActive: true,
            order: brands.length + 1,
        });
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="font-serif text-2xl font-semibold text-gray-900">
                        Thương hiệu
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Quản lý {brands.length} thương hiệu
                    </p>
                </div>
                <button
                    onClick={() => startEdit()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--color-sage)] text-white font-medium rounded-xl hover:bg-[var(--color-sage)]/90 transition-colors"
                >
                    <Plus className="w-5 h-5" />
                    Thêm thương hiệu
                </button>
            </div>

            {/* Edit Modal */}
            {editingBrand && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
                    onClick={() => setEditingBrand(null)}
                >
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white rounded-2xl p-6 max-w-md w-full shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2 className="font-serif text-xl font-semibold mb-4">
                            {editingBrand.id ? "Sửa thương hiệu" : "Thêm thương hiệu"}
                        </h2>

                        <div className="space-y-4">
                            {/* Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Tên thương hiệu *
                                </label>
                                <input
                                    type="text"
                                    value={editingBrand.name || ""}
                                    onChange={(e) =>
                                        setEditingBrand({ ...editingBrand, name: e.target.value })
                                    }
                                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--color-sage)] focus:outline-none"
                                    placeholder="VD: The Ordinary"
                                />
                            </div>

                            {/* Logo */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Logo
                                </label>
                                <ImageUploader
                                    value={editingBrand.logo || ""}
                                    onChange={(url) =>
                                        setEditingBrand({ ...editingBrand, logo: url || "" })
                                    }
                                    folder="brands"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Mô tả
                                </label>
                                <textarea
                                    value={editingBrand.description || ""}
                                    onChange={(e) =>
                                        setEditingBrand({ ...editingBrand, description: e.target.value })
                                    }
                                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[var(--color-sage)] focus:outline-none"
                                    rows={2}
                                    placeholder="Mô tả ngắn về thương hiệu"
                                />
                            </div>

                            {/* Active */}
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="isActive"
                                    checked={editingBrand.isActive ?? true}
                                    onChange={(e) =>
                                        setEditingBrand({ ...editingBrand, isActive: e.target.checked })
                                    }
                                    className="w-4 h-4 text-[var(--color-sage)] focus:ring-[var(--color-sage)] rounded"
                                />
                                <label htmlFor="isActive" className="text-sm text-gray-700">
                                    Hiển thị thương hiệu
                                </label>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={() => setEditingBrand(null)}
                                className="flex-1 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                Hủy
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={isPending || !editingBrand.name}
                                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[var(--color-sage)] text-white rounded-lg hover:bg-[var(--color-sage)]/90 disabled:opacity-50 transition-colors"
                            >
                                {isPending ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <Save className="w-4 h-4" />
                                )}
                                Lưu
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}

            {/* Brands List */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-sm overflow-hidden"
            >
                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <Loader2 className="w-8 h-8 animate-spin text-[var(--color-sage)]" />
                    </div>
                ) : brands.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                        <ImageIcon className="w-12 h-12 mx-auto mb-3 opacity-30" />
                        <p>Chưa có thương hiệu nào</p>
                        <button
                            onClick={() => startEdit()}
                            className="mt-4 text-[var(--color-sage)] font-medium hover:underline"
                        >
                            Thêm thương hiệu đầu tiên
                        </button>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100">
                        {brands.map((brand) => (
                            <div
                                key={brand.id}
                                className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors"
                            >
                                {/* Drag Handle */}
                                <GripVertical className="w-5 h-5 text-gray-300 cursor-grab" />

                                {/* Logo/Name */}
                                <div className="flex items-center gap-3 flex-1 min-w-0">
                                    {brand.logo ? (
                                        <div className="w-16 h-10 relative rounded bg-gray-100 flex-shrink-0">
                                            <img
                                                src={brand.logo}
                                                alt={brand.name}
                                                className="w-full h-full object-contain"
                                            />
                                        </div>
                                    ) : (
                                        <div className="w-16 h-10 bg-gray-100 rounded flex items-center justify-center flex-shrink-0">
                                            <ImageIcon className="w-5 h-5 text-gray-300" />
                                        </div>
                                    )}
                                    <div className="min-w-0">
                                        <p className="font-medium text-gray-900 truncate">
                                            {brand.name}
                                        </p>
                                        {brand.description && (
                                            <p className="text-sm text-gray-500 truncate">
                                                {brand.description}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Status */}
                                <span
                                    className={`px-2 py-1 text-xs font-medium rounded-full ${brand.isActive
                                        ? "bg-green-100 text-green-700"
                                        : "bg-gray-100 text-gray-500"
                                        }`}
                                >
                                    {brand.isActive ? "Hiển thị" : "Ẩn"}
                                </span>

                                {/* Actions */}
                                <div className="flex items-center gap-1">
                                    <button
                                        onClick={() => startEdit(brand)}
                                        className="p-2 hover:bg-gray-100 rounded-lg"
                                        title="Sửa"
                                    >
                                        <Edit className="w-4 h-4 text-gray-500" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(brand.id)}
                                        className="p-2 hover:bg-red-50 rounded-lg"
                                        title="Xóa"
                                    >
                                        <Trash2 className="w-4 h-4 text-red-500" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </motion.div>
        </div>
    );
}
