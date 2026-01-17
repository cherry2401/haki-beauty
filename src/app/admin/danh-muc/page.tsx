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
    Grid3x3,
} from "lucide-react";
import { getAllCategories, saveCategory, deleteCategory, Category } from "@/lib/actions/categories";
import ImageUploader from "@/components/admin/ImageUploader";

/* ================================
   EMOJI ICON PICKER
   ================================ */

const CATEGORY_ICONS = [
    "🧴", "💄", "💇‍♀️", "🌸", "☀️", "🛁",
    "✨", "💅", "👁️", "💋", "🌺", "🍃",
    "💎", "🧖‍♀️", "🪷", "🫧", "🧿", "🎀"
];

/* ================================
   CATEGORY MANAGEMENT PAGE
   ================================ */

export default function CategoryManagementPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingCategory, setEditingCategory] = useState<Partial<Category> | null>(null);
    const [isPending, startTransition] = useTransition();
    const router = useRouter();

    // Load categories on mount
    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        setLoading(true);
        const data = await getAllCategories();
        setCategories(data);
        setLoading(false);
    };

    const handleSave = async () => {
        if (!editingCategory?.name) return;

        startTransition(async () => {
            const result = await saveCategory({
                id: editingCategory.id,
                name: editingCategory.name || "",
                slug: editingCategory.slug || editingCategory.name?.toLowerCase().replace(/\s+/g, "-").replace(/đ/g, "d") || "",
                icon: editingCategory.icon || "📦",
                image: editingCategory.image || "",
                description: editingCategory.description || "",
                isActive: editingCategory.isActive ?? true,
                order: editingCategory.order ?? categories.length + 1,
            });

            if (result.success) {
                await loadCategories();
                setEditingCategory(null);
                router.refresh(); // Instant UI update
            }
        });
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Bạn có chắc muốn xóa danh mục này?")) return;

        startTransition(async () => {
            const result = await deleteCategory(id);
            if (result.success) {
                await loadCategories();
                router.refresh(); // Instant UI update
            }
        });
    };

    const startEdit = (category?: Category) => {
        setEditingCategory(category || {
            name: "",
            slug: "",
            icon: "📦",
            image: "",
            description: "",
            isActive: true,
            order: categories.length + 1,
        });
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="font-serif text-2xl font-semibold text-gray-900">
                        Danh mục sản phẩm
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Quản lý {categories.length} danh mục
                    </p>
                </div>
                <button
                    onClick={() => startEdit()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--color-sage)] text-white font-medium rounded-xl hover:bg-[var(--color-sage)]/90 transition-colors"
                >
                    <Plus className="w-5 h-5" />
                    Thêm danh mục
                </button>
            </div>

            {/* Category List */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {loading ? (
                    <div className="flex items-center justify-center py-16">
                        <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
                    </div>
                ) : categories.length === 0 ? (
                    <div className="text-center py-16">
                        <Grid3x3 className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                        <p className="text-gray-500">Chưa có danh mục nào</p>
                        <button
                            onClick={() => startEdit()}
                            className="mt-4 text-[var(--color-sage)] font-medium hover:underline"
                        >
                            Thêm danh mục đầu tiên
                        </button>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100">
                        {categories.map((cat, index) => (
                            <motion.div
                                key={cat.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors"
                            >
                                {/* Icon */}
                                <div className="w-12 h-12 rounded-xl bg-[var(--color-soft-gray)] flex items-center justify-center text-2xl">
                                    {cat.icon || "📦"}
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-medium text-gray-900">{cat.name}</h3>
                                    <p className="text-sm text-gray-500 truncate">
                                        /{cat.slug}
                                    </p>
                                </div>

                                {/* Status Badge */}
                                <span
                                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${cat.isActive
                                        ? "bg-green-100 text-green-700"
                                        : "bg-gray-100 text-gray-600"
                                        }`}
                                >
                                    {cat.isActive ? "Hiện" : "Ẩn"}
                                </span>

                                {/* Actions */}
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => startEdit(cat)}
                                        className="p-2 text-gray-500 hover:text-[var(--color-sage)] hover:bg-[var(--color-sage)]/10 rounded-lg transition-colors"
                                    >
                                        <Edit className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(cat.id)}
                                        disabled={isPending}
                                        className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>

            {/* ===== EDIT MODAL ===== */}
            {editingCategory && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Overlay */}
                    <div
                        className="absolute inset-0 bg-black/50"
                        onClick={() => setEditingCategory(null)}
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="font-serif text-xl font-semibold">
                                {editingCategory.id ? "Sửa danh mục" : "Thêm danh mục"}
                            </h2>
                            <button
                                onClick={() => setEditingCategory(null)}
                                className="p-2 hover:bg-gray-100 rounded-lg"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            {/* Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Tên danh mục *
                                </label>
                                <input
                                    type="text"
                                    value={editingCategory.name || ""}
                                    onChange={(e) =>
                                        setEditingCategory({ ...editingCategory, name: e.target.value })
                                    }
                                    placeholder="VD: Chăm sóc da"
                                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                                />
                            </div>

                            {/* Slug */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Đường dẫn (slug)
                                </label>
                                <input
                                    type="text"
                                    value={editingCategory.slug || ""}
                                    onChange={(e) =>
                                        setEditingCategory({ ...editingCategory, slug: e.target.value })
                                    }
                                    placeholder="cham-soc-da"
                                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                                />
                            </div>

                            {/* Icon Picker */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Icon
                                </label>
                                <div className="grid grid-cols-6 gap-2">
                                    {CATEGORY_ICONS.map((icon) => (
                                        <button
                                            key={icon}
                                            type="button"
                                            onClick={() =>
                                                setEditingCategory({ ...editingCategory, icon })
                                            }
                                            className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center text-xl transition-all ${editingCategory.icon === icon
                                                ? "border-[var(--color-sage)] bg-[var(--color-sage)]/10"
                                                : "border-gray-200 hover:border-gray-300"
                                                }`}
                                        >
                                            {icon}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Image Upload */}
                            <div>
                                <ImageUploader
                                    value={editingCategory.image || ""}
                                    onChange={(url) =>
                                        setEditingCategory({ ...editingCategory, image: url || "" })
                                    }
                                    folder="categories"
                                    label="Ảnh đại diện (tùy chọn)"
                                    helperText="Ảnh nền cho category"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Mô tả
                                </label>
                                <textarea
                                    value={editingCategory.description || ""}
                                    onChange={(e) =>
                                        setEditingCategory({ ...editingCategory, description: e.target.value })
                                    }
                                    rows={2}
                                    placeholder="Mô tả ngắn về danh mục..."
                                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] resize-none"
                                />
                            </div>

                            {/* Is Active Toggle */}
                            <div className="flex items-center justify-between py-2">
                                <span className="text-sm font-medium text-gray-700">
                                    Hiển thị trên website
                                </span>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setEditingCategory({
                                            ...editingCategory,
                                            isActive: !editingCategory.isActive,
                                        })
                                    }
                                    className={`relative w-12 h-6 rounded-full transition-colors ${editingCategory.isActive
                                        ? "bg-[var(--color-sage)]"
                                        : "bg-gray-300"
                                        }`}
                                >
                                    <span
                                        className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${editingCategory.isActive ? "left-7" : "left-1"
                                            }`}
                                    />
                                </button>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3 mt-6 pt-4 border-t">
                            <button
                                onClick={() => setEditingCategory(null)}
                                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                            >
                                Hủy
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={isPending || !editingCategory.name}
                                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[var(--color-sage)] text-white rounded-xl font-medium hover:bg-[var(--color-sage)]/90 transition-colors disabled:opacity-50"
                            >
                                {isPending ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <Save className="w-5 h-5" />
                                )}
                                Lưu
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
