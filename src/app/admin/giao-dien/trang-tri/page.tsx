"use client";

import { useState, useMemo, useEffect, useTransition } from "react";
import {
    DndContext,
    DragEndEvent,
    DragOverlay,
    DragStartEvent,
    closestCenter,
    PointerSensor,
    useSensor,
    useSensors,
} from "@dnd-kit/core";
import {
    SortableContext,
    verticalListSortingStrategy,
    useSortable,
    arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { motion } from "framer-motion";
import {
    Image as ImageIcon,
    Zap,
    Grid3x3,
    ShoppingBag,
    Type,
    Plus,
    Trash2,
    GripVertical,
    Save,
    Eye,
    Smartphone,
    Monitor,
    Settings2,
    ChevronRight,
    ChevronLeft,
    ChevronUp,
    ChevronDown,
    Upload,
    X,
    Loader2,
    Check,
    RotateCcw,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { getPageConfig, savePageConfig, BlockConfig as ServerBlockConfig } from "@/lib/actions/storefront";
import BlockRenderer from "@/components/storefront/BlockRenderer";
import ImageUploader from "@/components/admin/ImageUploader";
import PreviewModal from "@/components/admin/PreviewModal";

/* ================================
   TYPES
   ================================ */

type BlockType =
    | "HERO_BANNER"
    | "FLASH_SALE"
    | "CATEGORY_GRID"
    | "PRODUCT_LIST"
    | "TEXT_BLOCK"
    | "SERVICE_FEATURES"
    | "FEATURED_PRODUCTS"
    | "PROMOTIONAL_PRODUCTS"
    | "BRAND_CAROUSEL"
    | "PROMO_BANNER";

interface BlockConfig {
    id: string;
    type: BlockType;
    props: Record<string, any>;
}

interface BlockDefinition {
    type: BlockType;
    label: string;
    icon: React.ReactNode;
    defaultProps: Record<string, any>;
}

/* ================================
   BLOCK DEFINITIONS
   ================================ */

const blockDefinitions: BlockDefinition[] = [
    {
        type: "HERO_BANNER",
        label: "Banner Carousel",
        icon: <ImageIcon className="w-5 h-5" />,
        defaultProps: {
            slides: [
                {
                    id: "slide-1",
                    title: "Bộ Sưu Tập Mùa Đông",
                    subtitle: "Dưỡng ẩm chuyên sâu",
                    description: "Khám phá các sản phẩm dưỡng ẩm cao cấp, bảo vệ làn da bạn trong thời tiết khô hanh",
                    tag: "Mới",
                    image: "/images/hero/winter-collection.jpg",
                    heroImage: "",
                    bgColor: "from-[#E8DFD6] via-[#F5F0EB] to-[#FDF9F6]",
                    ctaText: "Khám phá ngay",
                    ctaLink: "/bo-suu-tap/mua-dong",
                    secondaryCtaText: "Xem tất cả",
                    secondaryCtaLink: "/cham-soc-da",
                    textColor: "dark",
                },
                {
                    id: "slide-2",
                    title: "Flash Sale Cuối Tuần",
                    subtitle: "Giảm đến 50%",
                    description: "Ưu đãi có giới hạn! Nhanh tay sở hữu các sản phẩm yêu thích với giá cực sốc",
                    tag: "Hot",
                    image: "/images/hero/flash-sale.jpg",
                    heroImage: "",
                    bgColor: "from-[#FFE5E5] via-[#FFF0F0] to-[#FFF8F8]",
                    ctaText: "Mua ngay",
                    ctaLink: "/flash-sale",
                    secondaryCtaText: "",
                    secondaryCtaLink: "",
                    textColor: "dark",
                },
                {
                    id: "slide-3",
                    title: "Skincare Routine",
                    subtitle: "Quy trình hoàn hảo",
                    description: "Tìm hiểu quy trình skincare phù hợp với loại da của bạn từ các chuyên gia",
                    tag: "Trending",
                    image: "/images/hero/skincare-routine.jpg",
                    heroImage: "",
                    bgColor: "from-[#D4E5D9] via-[#E8F0EA] to-[#F5FAF7]",
                    ctaText: "Bắt đầu",
                    ctaLink: "/skincare-routine",
                    secondaryCtaText: "Tư vấn miễn phí",
                    secondaryCtaLink: "/tu-van",
                    textColor: "dark",
                },
            ],
            autoplay: true,
            autoPlayInterval: 5000,
        },
    },
    {
        type: "FLASH_SALE",
        label: "Flash Sale",
        icon: <Zap className="w-5 h-5" />,
        defaultProps: {
            title: "Flash Sale 🔥",
            endTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
            productIds: [],
        },
    },
    {
        type: "CATEGORY_GRID",
        label: "Danh mục nổi bật",
        icon: <Grid3x3 className="w-5 h-5" />,
        defaultProps: {
            title: "Danh mục sản phẩm",
            categories: [],
            columns: 4,
        },
    },
    {
        type: "PRODUCT_LIST",
        label: "Danh sách sản phẩm",
        icon: <ShoppingBag className="w-5 h-5" />,
        defaultProps: {
            title: "Sản phẩm nổi bật",
            layout: "slider",
            limit: 8,
            productIds: [],
        },
    },
    {
        type: "TEXT_BLOCK",
        label: "Văn bản/Thông báo",
        icon: <Type className="w-5 h-5" />,
        defaultProps: {
            content: "Nhập nội dung thông báo...",
            backgroundColor: "#FEF3C7",
            textColor: "#92400E",
        },
    },
];

/* ================================
   SORTABLE BLOCK ITEM
   ================================ */

interface SortableBlockProps {
    block: BlockConfig;
    isActive: boolean;
    onSelect: () => void;
    onDelete: () => void;
}

function SortableBlock({ block, isActive, onSelect, onDelete }: SortableBlockProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: block.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    const definition = blockDefinitions.find((d) => d.type === block.type);

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={cn(
                "relative group bg-white rounded-xl border-2 transition-all",
                isDragging && "opacity-50",
                isActive
                    ? "border-[var(--color-sage)] ring-2 ring-[var(--color-sage)]/20"
                    : "border-gray-200 hover:border-gray-300"
            )}
            onClick={onSelect}
        >
            {/* Drag Handle */}
            <div
                {...attributes}
                {...listeners}
                className="absolute -left-3 top-1/2 -translate-y-1/2 p-1 bg-white border border-gray-200 rounded-lg cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-100 transition-opacity"
            >
                <GripVertical className="w-4 h-4 text-gray-400" />
            </div>

            {/* Delete Button */}
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    onDelete();
                }}
                className="absolute -right-2 -top-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 z-10"
            >
                <X className="w-3 h-3" />
            </button>

            {/* Block Content Preview */}
            <div className="p-4">
                <BlockPreview block={block} />
            </div>

            {/* Block Type Label */}
            <div className="absolute bottom-2 left-2 flex items-center gap-1.5 px-2 py-1 bg-gray-100 rounded-lg text-xs text-gray-600">
                {definition?.icon}
                <span>{definition?.label}</span>
            </div>
        </div>
    );
}

/* ================================
   BLOCK PREVIEW COMPONENTS
   ================================ */

function BlockPreview({ block }: { block: BlockConfig }) {
    switch (block.type) {
        case "HERO_BANNER":
            return (
                <div className="aspect-[16/9] bg-gradient-to-r from-[var(--color-sage)]/20 to-[var(--color-rose)]/20 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                        <ImageIcon className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-500">
                            {block.props.images?.length || 0} ảnh
                        </p>
                    </div>
                </div>
            );

        case "FLASH_SALE":
            return (
                <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-lg p-4 text-white">
                    <div className="flex items-center gap-2 mb-2">
                        <Zap className="w-5 h-5" />
                        <span className="font-bold">{block.props.title}</span>
                    </div>
                    <div className="flex gap-1">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="w-10 h-10 bg-white/20 rounded" />
                        ))}
                    </div>
                </div>
            );

        case "CATEGORY_GRID":
            return (
                <div>
                    <p className="font-medium text-sm mb-2">{block.props.title}</p>
                    <div className="grid grid-cols-4 gap-2">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="aspect-square bg-gray-100 rounded-lg" />
                        ))}
                    </div>
                </div>
            );

        case "PRODUCT_LIST":
            return (
                <div>
                    <p className="font-medium text-sm mb-2">{block.props.title}</p>
                    <div className="flex gap-2 overflow-hidden">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="w-16 flex-shrink-0">
                                <div className="aspect-square bg-gray-100 rounded-lg mb-1" />
                                <div className="h-2 bg-gray-100 rounded w-full" />
                                <div className="h-2 bg-gray-100 rounded w-2/3 mt-1" />
                            </div>
                        ))}
                    </div>
                </div>
            );

        case "TEXT_BLOCK":
            return (
                <div
                    className="p-3 rounded-lg text-sm"
                    style={{
                        backgroundColor: block.props.backgroundColor,
                        color: block.props.textColor,
                    }}
                >
                    {block.props.content}
                </div>
            );

        case "SERVICE_FEATURES":
            return (
                <div className="flex items-center justify-center gap-6 py-3 bg-gray-50 rounded-lg">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="flex flex-col items-center gap-1">
                            <div className="w-6 h-6 bg-gray-200 rounded-full" />
                            <div className="h-2 w-12 bg-gray-200 rounded" />
                        </div>
                    ))}
                </div>
            );

        case "FEATURED_PRODUCTS":
            return (
                <div>
                    <p className="font-medium text-sm mb-2">{block.props.title || "Sản phẩm nổi bật"}</p>
                    <div className="flex gap-2 overflow-hidden">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="w-14 flex-shrink-0">
                                <div className="aspect-square bg-gray-100 rounded-lg mb-1" />
                                <div className="h-2 bg-gray-100 rounded w-full" />
                                <div className="h-2 bg-green-100 rounded w-2/3 mt-1" />
                            </div>
                        ))}
                    </div>
                </div>
            );

        case "PROMOTIONAL_PRODUCTS":
            return (
                <div className="bg-gradient-to-r from-rose-50 to-orange-50 rounded-lg p-3">
                    <p className="font-medium text-sm mb-2 text-rose-700">🏷️ Ưu đãi đặc biệt</p>
                    <div className="flex gap-2 overflow-hidden">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="w-12 flex-shrink-0">
                                <div className="aspect-square bg-white rounded-lg mb-1" />
                                <div className="h-2 bg-rose-100 rounded w-full" />
                            </div>
                        ))}
                    </div>
                </div>
            );

        case "BRAND_CAROUSEL":
            return (
                <div className="py-3">
                    <p className="text-xs text-gray-500 mb-2 text-center">Thương hiệu</p>
                    <div className="flex items-center justify-center gap-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="w-10 h-6 bg-gray-100 rounded" />
                        ))}
                    </div>
                </div>
            );

        case "PROMO_BANNER":
            return (
                <div className="aspect-[4/1] bg-gradient-to-r from-amber-100 to-rose-100 rounded-lg flex items-center justify-center">
                    <p className="text-sm text-gray-600">🎉 Banner khuyến mãi</p>
                </div>
            );

        default:
            return <div className="p-4 bg-gray-100 rounded-lg text-sm text-gray-500">Block: {block.type}</div>;
    }
}

/* ================================
   SETTINGS PANELS
   ================================ */

interface SettingsPanelProps {
    block: BlockConfig;
    onChange: (props: Record<string, any>) => void;
}

function HeroBannerSettings({ block, onChange }: SettingsPanelProps) {
    const [editingIndex, setEditingIndex] = useState<number | null>(null);

    // Initialize slides array if not exists
    const slides = block.props.slides || [];

    // Generate unique ID
    const generateId = () => `slide-${Date.now()}`;

    // Add new slide
    const handleAddSlide = () => {
        const newSlide = {
            id: generateId(),
            title: "Slide mới",
            subtitle: "Tiêu đề phụ",
            description: "",
            tag: "",
            image: "",
            heroImage: "",
            bgColor: "from-[#E8DFD6] via-[#F5F0EB] to-[#FDF9F6]",
            ctaText: "Khám phá ngay",
            ctaLink: "/san-pham",
            secondaryCtaText: "",
            secondaryCtaLink: "",
            textColor: "dark",
        };
        onChange({ ...block.props, slides: [...slides, newSlide] });
        setEditingIndex(slides.length); // Open the new slide for editing
    };

    // Delete slide
    const handleDeleteSlide = (index: number) => {
        const newSlides = slides.filter((_: any, i: number) => i !== index);
        onChange({ ...block.props, slides: newSlides });
        setEditingIndex(null);
    };

    // Update single slide
    const handleUpdateSlide = (index: number, field: string, value: any) => {
        const newSlides = [...slides];
        newSlides[index] = { ...newSlides[index], [field]: value };
        onChange({ ...block.props, slides: newSlides });
    };

    // Move slide up/down
    const handleMoveSlide = (index: number, direction: 'up' | 'down') => {
        const newIndex = direction === 'up' ? index - 1 : index + 1;
        if (newIndex < 0 || newIndex >= slides.length) return;
        const newSlides = [...slides];
        [newSlides[index], newSlides[newIndex]] = [newSlides[newIndex], newSlides[index]];
        onChange({ ...block.props, slides: newSlides });
        setEditingIndex(newIndex);
    };

    // ===== EDITING VIEW =====
    if (editingIndex !== null && slides[editingIndex]) {
        const slide = slides[editingIndex];
        return (
            <div className="space-y-4">
                {/* Back Button */}
                <button
                    onClick={() => setEditingIndex(null)}
                    className="flex items-center gap-2 text-sm text-[var(--color-sage)] hover:underline"
                >
                    <ChevronLeft className="w-4 h-4" />
                    Quay lại danh sách
                </button>

                <div className="flex items-center justify-between pb-2 border-b">
                    <h4 className="font-medium text-gray-900">Slide {editingIndex + 1}</h4>
                    <div className="flex gap-1">
                        <button
                            onClick={() => handleMoveSlide(editingIndex, 'up')}
                            disabled={editingIndex === 0}
                            className="p-1.5 text-gray-400 hover:text-gray-600 disabled:opacity-30"
                            title="Di chuyển lên"
                        >
                            <ChevronUp className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => handleMoveSlide(editingIndex, 'down')}
                            disabled={editingIndex === slides.length - 1}
                            className="p-1.5 text-gray-400 hover:text-gray-600 disabled:opacity-30"
                            title="Di chuyển xuống"
                        >
                            <ChevronDown className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Slide Fields */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tag/Badge</label>
                    <input
                        type="text"
                        value={slide.tag || ""}
                        onChange={(e) => handleUpdateSlide(editingIndex, 'tag', e.target.value)}
                        placeholder="VD: Mới, Hot, Sale"
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[var(--color-sage)] focus:outline-none"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tiêu đề lớn</label>
                    <input
                        type="text"
                        value={slide.title || ""}
                        onChange={(e) => handleUpdateSlide(editingIndex, 'title', e.target.value)}
                        placeholder="Bộ Sưu Tập Mùa Đông"
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[var(--color-sage)] focus:outline-none"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tiêu đề nhỏ</label>
                    <input
                        type="text"
                        value={slide.subtitle || ""}
                        onChange={(e) => handleUpdateSlide(editingIndex, 'subtitle', e.target.value)}
                        placeholder="DƯỠNG ẨM CHUYÊN SÂU"
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[var(--color-sage)] focus:outline-none"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả</label>
                    <textarea
                        value={slide.description || ""}
                        onChange={(e) => handleUpdateSlide(editingIndex, 'description', e.target.value)}
                        placeholder="Mô tả ngắn..."
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[var(--color-sage)] focus:outline-none resize-none"
                    />
                </div>

                {/* Background Image */}
                <ImageUploader
                    value={slide.image || ""}
                    onChange={(url) => handleUpdateSlide(editingIndex, 'image', url || "")}
                    folder="slides"
                    label="Ảnh nền (Mobile)"
                    helperText="Hiển thị trên thiết bị di động"
                />

                {/* Hero Image */}
                <ImageUploader
                    value={slide.heroImage || ""}
                    onChange={(url) => handleUpdateSlide(editingIndex, 'heroImage', url || "")}
                    folder="slides"
                    label="Ảnh sản phẩm nổi (PNG)"
                    helperText="Hiển thị bên phải banner, dùng ảnh PNG tách nền"
                />

                {/* CTA */}
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Chữ nút</label>
                        <input
                            type="text"
                            value={slide.ctaText || ""}
                            onChange={(e) => handleUpdateSlide(editingIndex, 'ctaText', e.target.value)}
                            placeholder="Khám phá ngay"
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[var(--color-sage)] focus:outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Link</label>
                        <input
                            type="text"
                            value={slide.ctaLink || ""}
                            onChange={(e) => handleUpdateSlide(editingIndex, 'ctaLink', e.target.value)}
                            placeholder="/san-pham"
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[var(--color-sage)] focus:outline-none"
                        />
                    </div>
                </div>

                {/* Secondary CTA (Optional) */}
                <div className="pt-2 border-t border-gray-100">
                    <p className="text-xs text-gray-500 mb-2">Nút phụ (tùy chọn)</p>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Chữ nút phụ</label>
                            <input
                                type="text"
                                value={slide.secondaryCtaText || ""}
                                onChange={(e) => handleUpdateSlide(editingIndex, 'secondaryCtaText', e.target.value)}
                                placeholder="Tư vấn miễn phí"
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[var(--color-sage)] focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Link nút phụ</label>
                            <input
                                type="text"
                                value={slide.secondaryCtaLink || ""}
                                onChange={(e) => handleUpdateSlide(editingIndex, 'secondaryCtaLink', e.target.value)}
                                placeholder="/tu-van"
                                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[var(--color-sage)] focus:outline-none"
                            />
                        </div>
                    </div>
                </div>

                {/* Delete */}
                <button
                    onClick={() => handleDeleteSlide(editingIndex)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors text-sm"
                >
                    <Trash2 className="w-4 h-4" />
                    Xóa slide này
                </button>
            </div>
        );
    }

    // ===== LIST VIEW =====
    return (
        <div className="space-y-4">
            {/* Slides List */}
            <div>
                <div className="flex items-center justify-between mb-3">
                    <label className="text-sm font-medium text-gray-700">Danh sách Slides</label>
                    <span className="text-xs text-gray-400">{slides.length} slides</span>
                </div>

                {slides.length === 0 ? (
                    <div className="text-center py-8 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
                        <ImageIcon className="w-8 h-8 mx-auto text-gray-300 mb-2" />
                        <p className="text-sm text-gray-500">Chưa có slide nào</p>
                        <p className="text-xs text-gray-400">Bấm nút bên dưới để thêm</p>
                    </div>
                ) : (
                    <div className="space-y-2">
                        {slides.map((slide: any, index: number) => (
                            <div
                                key={slide.id || index}
                                className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg hover:border-[var(--color-sage)] hover:shadow-sm transition-all cursor-pointer group"
                                onClick={() => setEditingIndex(index)}
                            >
                                {/* Thumbnail */}
                                <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                                    {slide.heroImage ? (
                                        <img src={slide.heroImage} alt="" className="w-full h-full object-cover rounded-lg" />
                                    ) : (
                                        <ImageIcon className="w-5 h-5 text-gray-400" />
                                    )}
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <p className="font-medium text-sm text-gray-900 truncate">
                                        {slide.title || `Slide ${index + 1}`}
                                    </p>
                                    <p className="text-xs text-gray-500 truncate">
                                        {slide.subtitle || "Chưa có tiêu đề phụ"}
                                    </p>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <ChevronRight className="w-4 h-4 text-gray-400" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Add Button */}
            <button
                onClick={handleAddSlide}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[var(--color-sage)]/10 text-[var(--color-sage)] border border-[var(--color-sage)]/20 rounded-xl hover:bg-[var(--color-sage)]/20 transition-colors text-sm font-medium"
            >
                <Plus className="w-4 h-4" />
                Thêm Slide mới
            </button>

            {/* Carousel Settings */}
            <div className="pt-4 border-t space-y-4">
                <h4 className="text-sm font-medium text-gray-700">Cài đặt Carousel</h4>

                <div className="flex items-center justify-between">
                    <label className="text-sm text-gray-600">Tự động chuyển</label>
                    <button
                        onClick={() => onChange({ ...block.props, autoplay: !block.props.autoplay })}
                        className={cn(
                            "relative w-11 h-6 rounded-full transition-colors",
                            block.props.autoplay !== false ? "bg-[var(--color-sage)]" : "bg-gray-200"
                        )}
                    >
                        <span
                            className={cn(
                                "absolute top-1 w-4 h-4 bg-white rounded-full transition-transform",
                                block.props.autoplay !== false ? "left-6" : "left-1"
                            )}
                        />
                    </button>
                </div>

                <div>
                    <label className="block text-sm text-gray-600 mb-1">Thời gian chuyển (ms)</label>
                    <input
                        type="number"
                        value={block.props.autoPlayInterval || 5000}
                        onChange={(e) => onChange({ ...block.props, autoPlayInterval: Number(e.target.value) })}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[var(--color-sage)] focus:outline-none"
                    />
                </div>
            </div>
        </div>
    );
}

function ProductListSettings({ block, onChange }: SettingsPanelProps) {
    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tiêu đề</label>
                <input
                    type="text"
                    value={block.props.title}
                    onChange={(e) => onChange({ ...block.props, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Kiểu hiển thị</label>
                <div className="grid grid-cols-2 gap-2">
                    {["slider", "grid"].map((layout) => (
                        <button
                            key={layout}
                            onClick={() => onChange({ ...block.props, layout })}
                            className={cn(
                                "py-2 px-3 rounded-lg border text-sm font-medium transition-colors",
                                block.props.layout === layout
                                    ? "border-[var(--color-sage)] bg-[var(--color-sage)]/10 text-[var(--color-sage)]"
                                    : "border-gray-200 text-gray-600 hover:bg-gray-50"
                            )}
                        >
                            {layout === "slider" ? "Slider" : "Grid"}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Số sản phẩm hiển thị
                </label>
                <input
                    type="number"
                    value={block.props.limit}
                    onChange={(e) => onChange({ ...block.props, limit: Number(e.target.value) })}
                    min={1}
                    max={20}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                />
            </div>
        </div>
    );
}

function TextBlockSettings({ block, onChange }: SettingsPanelProps) {
    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nội dung</label>
                <textarea
                    value={block.props.content}
                    onChange={(e) => onChange({ ...block.props, content: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] resize-none"
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Màu nền</label>
                    <input
                        type="color"
                        value={block.props.backgroundColor}
                        onChange={(e) => onChange({ ...block.props, backgroundColor: e.target.value })}
                        className="w-full h-10 rounded-lg cursor-pointer"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Màu chữ</label>
                    <input
                        type="color"
                        value={block.props.textColor}
                        onChange={(e) => onChange({ ...block.props, textColor: e.target.value })}
                        className="w-full h-10 rounded-lg cursor-pointer"
                    />
                </div>
            </div>
        </div>
    );
}

function FlashSaleSettings({ block, onChange }: SettingsPanelProps) {
    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tiêu đề</label>
                <input
                    type="text"
                    value={block.props.title}
                    onChange={(e) => onChange({ ...block.props, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Thời gian kết thúc</label>
                <input
                    type="datetime-local"
                    value={block.props.endTime?.slice(0, 16)}
                    onChange={(e) => onChange({ ...block.props, endTime: new Date(e.target.value).toISOString() })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                />
            </div>
        </div>
    );
}

function CategoryGridSettings({ block, onChange }: SettingsPanelProps) {
    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tiêu đề</label>
                <input
                    type="text"
                    value={block.props.title}
                    onChange={(e) => onChange({ ...block.props, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Số cột</label>
                <div className="grid grid-cols-4 gap-2">
                    {[2, 3, 4, 5].map((cols) => (
                        <button
                            key={cols}
                            onClick={() => onChange({ ...block.props, columns: cols })}
                            className={cn(
                                "py-2 rounded-lg border text-sm font-medium transition-colors",
                                block.props.columns === cols
                                    ? "border-[var(--color-sage)] bg-[var(--color-sage)]/10 text-[var(--color-sage)]"
                                    : "border-gray-200 text-gray-600 hover:bg-gray-50"
                            )}
                        >
                            {cols}
                        </button>
                    ))}
                </div>
            </div>

            <div className="pt-2 border-t border-gray-100">
                <p className="text-xs text-gray-500 mb-2">
                    Để thay đổi icon, ảnh hoặc thêm danh mục:
                </p>
                <a
                    href="/admin/danh-muc"
                    className="inline-flex items-center gap-2 px-3 py-2 bg-[var(--color-sage)]/10 text-[var(--color-sage)] rounded-lg text-sm font-medium hover:bg-[var(--color-sage)]/20 transition-colors"
                >
                    <Grid3x3 className="w-4 h-4" />
                    Quản lý danh mục
                </a>
            </div>
        </div>
    );
}

function FeaturedProductsSettings({ block, onChange }: SettingsPanelProps) {
    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tiêu đề phụ</label>
                <input
                    type="text"
                    value={block.props.subtitle || "Sản phẩm"}
                    onChange={(e) => onChange({ ...block.props, subtitle: e.target.value })}
                    placeholder="Sản phẩm"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tiêu đề chính</label>
                <input
                    type="text"
                    value={block.props.title || "Nổi bật nhất"}
                    onChange={(e) => onChange({ ...block.props, title: e.target.value })}
                    placeholder="Nổi bật nhất"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Số sản phẩm</label>
                <input
                    type="number"
                    value={block.props.limit || 8}
                    onChange={(e) => onChange({ ...block.props, limit: Number(e.target.value) })}
                    min={4}
                    max={16}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                />
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Chữ nút xem tất cả</label>
                    <input
                        type="text"
                        value={block.props.viewAllText || "Xem tất cả"}
                        onChange={(e) => onChange({ ...block.props, viewAllText: e.target.value })}
                        placeholder="Xem tất cả"
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[var(--color-sage)] focus:outline-none"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Link</label>
                    <input
                        type="text"
                        value={block.props.viewAllLink || "/san-pham"}
                        onChange={(e) => onChange({ ...block.props, viewAllLink: e.target.value })}
                        placeholder="/san-pham"
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[var(--color-sage)] focus:outline-none"
                    />
                </div>
            </div>
        </div>
    );
}

function PromotionalProductsSettings({ block, onChange }: SettingsPanelProps) {
    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tiêu đề</label>
                <input
                    type="text"
                    value={block.props.title || "Ưu đãi đặc biệt"}
                    onChange={(e) => onChange({ ...block.props, title: e.target.value })}
                    placeholder="Ưu đãi đặc biệt"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Số sản phẩm</label>
                <input
                    type="number"
                    value={block.props.limit || 8}
                    onChange={(e) => onChange({ ...block.props, limit: Number(e.target.value) })}
                    min={4}
                    max={16}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                />
            </div>
        </div>
    );
}

function BrandCarouselSettings({ block, onChange }: SettingsPanelProps) {
    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tiêu đề</label>
                <input
                    type="text"
                    value={block.props.title || "Thương hiệu uy tín"}
                    onChange={(e) => onChange({ ...block.props, title: e.target.value })}
                    placeholder="Thương hiệu uy tín"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả</label>
                <input
                    type="text"
                    value={block.props.subtitle || "Phân phối chính hãng từ các thương hiệu hàng đầu thế giới"}
                    onChange={(e) => onChange({ ...block.props, subtitle: e.target.value })}
                    placeholder="Mô tả ngắn"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                />
            </div>

            <p className="text-xs text-gray-500">
                Để quản lý thương hiệu, vào <a href="/admin/thuong-hieu" className="text-[var(--color-sage)] underline">Quản lý thương hiệu</a>
            </p>
        </div>
    );
}

function PromoBannerSettings({ block, onChange }: SettingsPanelProps) {
    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tiêu đề chính</label>
                <input
                    type="text"
                    value={block.props.title || ""}
                    onChange={(e) => onChange({ ...block.props, title: e.target.value })}
                    placeholder="Ưu đãi tháng này"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả</label>
                <textarea
                    value={block.props.description || ""}
                    onChange={(e) => onChange({ ...block.props, description: e.target.value })}
                    rows={2}
                    placeholder="Mô tả khuyến mãi..."
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] resize-none"
                />
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Chữ nút</label>
                    <input
                        type="text"
                        value={block.props.ctaText || "Xem ngay"}
                        onChange={(e) => onChange({ ...block.props, ctaText: e.target.value })}
                        placeholder="Xem ngay"
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[var(--color-sage)] focus:outline-none"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Link</label>
                    <input
                        type="text"
                        value={block.props.ctaLink || "/khuyen-mai"}
                        onChange={(e) => onChange({ ...block.props, ctaLink: e.target.value })}
                        placeholder="/khuyen-mai"
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[var(--color-sage)] focus:outline-none"
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Màu nền</label>
                <input
                    type="color"
                    value={block.props.bgColor || "#fef3c7"}
                    onChange={(e) => onChange({ ...block.props, bgColor: e.target.value })}
                    className="w-full h-10 rounded-lg cursor-pointer"
                />
            </div>
        </div>
    );
}

function SettingsPanel({ block, onChange }: SettingsPanelProps) {
    const definition = blockDefinitions.find((d) => d.type === block.type);

    const renderSettings = () => {
        switch (block.type) {
            case "HERO_BANNER":
                return <HeroBannerSettings block={block} onChange={onChange} />;
            case "PRODUCT_LIST":
                return <ProductListSettings block={block} onChange={onChange} />;
            case "TEXT_BLOCK":
                return <TextBlockSettings block={block} onChange={onChange} />;
            case "FLASH_SALE":
                return <FlashSaleSettings block={block} onChange={onChange} />;
            case "CATEGORY_GRID":
                return <CategoryGridSettings block={block} onChange={onChange} />;
            case "FEATURED_PRODUCTS":
                return <FeaturedProductsSettings block={block} onChange={onChange} />;
            case "PROMOTIONAL_PRODUCTS":
                return <PromotionalProductsSettings block={block} onChange={onChange} />;
            case "BRAND_CAROUSEL":
                return <BrandCarouselSettings block={block} onChange={onChange} />;
            case "PROMO_BANNER":
                return <PromoBannerSettings block={block} onChange={onChange} />;
            default:
                return <p className="text-gray-500 text-sm">Không có cài đặt</p>;
        }
    };

    return (
        <div>
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-200">
                <div className="w-10 h-10 bg-[var(--color-sage)]/10 rounded-xl flex items-center justify-center text-[var(--color-sage)]">
                    {definition?.icon}
                </div>
                <div>
                    <h3 className="font-semibold text-gray-900">{definition?.label}</h3>
                    <p className="text-xs text-gray-500">ID: {block.id}</p>
                </div>
            </div>
            {renderSettings()}
        </div>
    );
}

/* ================================
   INITIAL BLOCKS (DEMO)
   ================================ */

const initialBlocks: BlockConfig[] = [
    {
        id: "block-1",
        type: "HERO_BANNER",
        props: {
            slides: [
                {
                    id: "slide-1",
                    title: "Bộ Sưu Tập Mùa Đông",
                    subtitle: "Dưỡng ẩm chuyên sâu",
                    description: "Khám phá các sản phẩm dưỡng ẩm cao cấp, bảo vệ làn da bạn trong thời tiết khô hanh",
                    tag: "Mới",
                    image: "/images/hero/winter-collection.jpg",
                    heroImage: "",
                    bgColor: "from-[#E8DFD6] via-[#F5F0EB] to-[#FDF9F6]",
                    ctaText: "Khám phá ngay",
                    ctaLink: "/bo-suu-tap/mua-dong",
                    textColor: "dark",
                },
                {
                    id: "slide-2",
                    title: "Flash Sale Cuối Tuần",
                    subtitle: "Giảm đến 50%",
                    description: "Ưu đãi có giới hạn! Nhanh tay sở hữu các sản phẩm yêu thích với giá cực sốc",
                    tag: "Hot",
                    image: "/images/hero/flash-sale.jpg",
                    heroImage: "",
                    bgColor: "from-[#FFE5E5] via-[#FFF0F0] to-[#FFF8F8]",
                    ctaText: "Mua ngay",
                    ctaLink: "/flash-sale",
                    textColor: "dark",
                },
                {
                    id: "slide-3",
                    title: "Skincare Routine",
                    subtitle: "Quy trình hoàn hảo",
                    description: "Tìm hiểu quy trình skincare phù hợp với loại da của bạn từ các chuyên gia",
                    tag: "Trending",
                    image: "/images/hero/skincare-routine.jpg",
                    heroImage: "",
                    bgColor: "from-[#D4E5D9] via-[#E8F0EA] to-[#F5FAF7]",
                    ctaText: "Bắt đầu",
                    ctaLink: "/skincare-routine",
                    textColor: "dark",
                },
            ],
            autoplay: true,
            autoPlayInterval: 5000,
        },
    },
    {
        id: "block-2",
        type: "FLASH_SALE",
        props: { title: "Flash Sale 🔥", endTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), productIds: [] },
    },
    {
        id: "block-3",
        type: "PRODUCT_LIST",
        props: { title: "Sản phẩm nổi bật", layout: "slider", limit: 8, productIds: [] },
    },
];

/* ================================
   PAGE BUILDER COMPONENT
   ================================ */

export default function PageBuilderPage() {
    const [blocks, setBlocks] = useState<BlockConfig[]>([]);
    const [activeBlockId, setActiveBlockId] = useState<string | null>(null);
    const [draggedBlockId, setDraggedBlockId] = useState<string | null>(null);
    const [viewMode, setViewMode] = useState<"desktop" | "mobile" | "live">("desktop");
    const [isLoading, setIsLoading] = useState(true);
    const [isPending, startTransition] = useTransition();
    const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">("idle");
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);

    // Load blocks from server on mount
    useEffect(() => {
        async function loadBlocks() {
            try {
                const savedBlocks = await getPageConfig();
                // Convert to local BlockConfig type
                setBlocks(savedBlocks.map(b => ({
                    id: b.id,
                    type: b.type as BlockType,
                    props: b.props || {},
                })));
                if (savedBlocks.length > 0) {
                    setActiveBlockId(savedBlocks[0].id);
                }
            } catch (error) {
                console.error("Failed to load blocks:", error);
            } finally {
                setIsLoading(false);
            }
        }
        loadBlocks();
    }, []);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        })
    );

    const activeBlock = useMemo(
        () => blocks.find((b) => b.id === activeBlockId) || null,
        [blocks, activeBlockId]
    );

    const handleDragStart = (event: DragStartEvent) => {
        setDraggedBlockId(event.active.id as string);
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        setDraggedBlockId(null);

        if (over && active.id !== over.id) {
            setBlocks((items) => {
                const oldIndex = items.findIndex((i) => i.id === active.id);
                const newIndex = items.findIndex((i) => i.id === over.id);
                return arrayMove(items, oldIndex, newIndex);
            });
        }
    };

    const addBlock = (type: BlockType) => {
        const definition = blockDefinitions.find((d) => d.type === type);
        if (!definition) return;

        const newBlock: BlockConfig = {
            id: `block-${Date.now()}`,
            type,
            props: { ...definition.defaultProps },
        };

        setBlocks((prev) => [...prev, newBlock]);
        setActiveBlockId(newBlock.id);
    };

    const deleteBlock = (id: string) => {
        setBlocks((prev) => prev.filter((b) => b.id !== id));
        if (activeBlockId === id) {
            setActiveBlockId(blocks[0]?.id || null);
        }
    };

    const updateBlockProps = (id: string, props: Record<string, any>) => {
        setBlocks((prev) =>
            prev.map((b) => (b.id === id ? { ...b, props } : b))
        );
    };

    const handleSave = () => {
        setSaveStatus("idle");
        startTransition(async () => {
            try {
                const result = await savePageConfig(blocks as ServerBlockConfig[]);
                if (result.success) {
                    setSaveStatus("success");
                    setTimeout(() => setSaveStatus("idle"), 2000);
                } else {
                    setSaveStatus("error");
                }
            } catch (error) {
                console.error("Failed to save:", error);
                setSaveStatus("error");
            }
        });
    };

    return (
        <>
            <div className="h-[calc(100vh-7rem)] flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                    <div>
                        <h1 className="font-serif text-xl font-semibold text-gray-900">
                            Trang trí Shop
                        </h1>
                        <p className="text-sm text-gray-500 mt-0.5">
                            Kéo thả để tùy biến giao diện trang chủ
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setIsPreviewOpen(true)}
                            className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                        >
                            <Eye className="w-4 h-4" />
                            Xem trước
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={isPending}
                            className={cn(
                                "flex items-center gap-2 px-4 py-2 rounded-xl transition-all min-w-[140px] justify-center",
                                saveStatus === "success"
                                    ? "bg-green-500 text-white"
                                    : saveStatus === "error"
                                        ? "bg-red-500 text-white"
                                        : "bg-[var(--color-sage)] text-white hover:bg-[var(--color-sage)]/90",
                                isPending && "opacity-70 cursor-not-allowed"
                            )}
                        >
                            {isPending ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Đang lưu...
                                </>
                            ) : saveStatus === "success" ? (
                                <>
                                    <Check className="w-4 h-4" />
                                    Đã lưu!
                                </>
                            ) : saveStatus === "error" ? (
                                <>
                                    <X className="w-4 h-4" />
                                    Lỗi!
                                </>
                            ) : (
                                <>
                                    <Save className="w-4 h-4" />
                                    Lưu thay đổi
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {/* Main Builder Area */}
                <div className="flex-1 grid grid-cols-12 gap-4 pt-4 overflow-hidden">
                    {/* LEFT SIDEBAR - Component Library */}
                    <div className="col-span-3 bg-white rounded-2xl p-4 overflow-y-auto">
                        <h2 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                            <Grid3x3 className="w-4 h-4" />
                            Khối giao diện
                        </h2>
                        <div className="space-y-2">
                            {blockDefinitions.map((def) => (
                                <button
                                    key={def.type}
                                    onClick={() => addBlock(def.type)}
                                    className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:border-[var(--color-sage)] hover:bg-[var(--color-sage)]/5 transition-all group"
                                >
                                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-[var(--color-sage)]/10 group-hover:text-[var(--color-sage)] transition-colors">
                                        {def.icon}
                                    </div>
                                    <span className="flex-1 text-left text-sm font-medium text-gray-700">
                                        {def.label}
                                    </span>
                                    <Plus className="w-4 h-4 text-gray-400 group-hover:text-[var(--color-sage)]" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* CENTER - Responsive Canvas */}
                    <div className="col-span-5 bg-slate-100 rounded-2xl overflow-y-auto">
                        {/* View Mode Toolbar */}
                        <div className="sticky top-0 z-30 bg-slate-100 px-4 py-3 border-b border-slate-200">
                            <div className="flex items-center justify-center gap-2">
                                <button
                                    onClick={() => setViewMode("desktop")}
                                    className={cn(
                                        "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                                        viewMode === "desktop"
                                            ? "bg-white text-gray-900 shadow-sm"
                                            : "text-gray-500 hover:text-gray-700 hover:bg-white/50"
                                    )}
                                >
                                    <Monitor className="w-4 h-4" />
                                    Desktop
                                </button>
                                <button
                                    onClick={() => setViewMode("mobile")}
                                    className={cn(
                                        "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                                        viewMode === "mobile"
                                            ? "bg-white text-gray-900 shadow-sm"
                                            : "text-gray-500 hover:text-gray-700 hover:bg-white/50"
                                    )}
                                >
                                    <Smartphone className="w-4 h-4" />
                                    Mobile
                                </button>
                                <button
                                    onClick={() => setViewMode("live")}
                                    className={cn(
                                        "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                                        viewMode === "live"
                                            ? "bg-green-500 text-white shadow-sm"
                                            : "text-gray-500 hover:text-gray-700 hover:bg-white/50"
                                    )}
                                >
                                    <Eye className="w-4 h-4" />
                                    Live Preview
                                </button>
                            </div>
                        </div>

                        {/* Canvas Container */}
                        <div className="p-6">
                            {/* Live Preview Mode - Shows real BlockRenderer */}
                            {viewMode === "live" ? (
                                <div className="w-full h-full overflow-auto bg-gray-200 rounded-2xl p-4 flex justify-center items-start">
                                    <div
                                        className="origin-top scale-[0.45] bg-white shadow-2xl pointer-events-none select-none min-h-screen"
                                        style={{ width: '1440px' }}
                                    >
                                        {isLoading ? (
                                            <div className="flex items-center justify-center h-96">
                                                <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
                                            </div>
                                        ) : (
                                            <BlockRenderer blocks={blocks as any} />
                                        )}
                                    </div>
                                </div>
                            ) : (
                                /* Drag-Drop Canvas - Desktop/Mobile */
                                <div
                                    className={cn(
                                        "mx-auto bg-white shadow-xl rounded-2xl overflow-hidden transition-all duration-300",
                                        viewMode === "desktop" ? "w-full max-w-4xl" : "w-[375px]"
                                    )}
                                >
                                    {/* Status Bar - Only show in Mobile mode */}
                                    {viewMode === "mobile" && (
                                        <div className="bg-white border-b border-gray-100">
                                            <div className="flex items-center justify-between px-4 py-2 text-xs text-gray-500">
                                                <span>9:41</span>
                                                <div className="flex items-center gap-1">
                                                    <div className="w-4 h-2 border border-gray-400 rounded-sm">
                                                        <div className="w-3 h-full bg-gray-400 rounded-sm" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Loading State */}
                                    {isLoading ? (
                                        <div className="flex items-center justify-center py-20">
                                            <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
                                        </div>
                                    ) : (
                                        /* Blocks Area */
                                        <div className="p-6 space-y-4">
                                            <DndContext
                                                sensors={sensors}
                                                collisionDetection={closestCenter}
                                                onDragStart={handleDragStart}
                                                onDragEnd={handleDragEnd}
                                            >
                                                <SortableContext
                                                    items={blocks.map((b) => b.id)}
                                                    strategy={verticalListSortingStrategy}
                                                >
                                                    {blocks.map((block) => (
                                                        <SortableBlock
                                                            key={block.id}
                                                            block={block}
                                                            isActive={activeBlockId === block.id}
                                                            onSelect={() => setActiveBlockId(block.id)}
                                                            onDelete={() => deleteBlock(block.id)}
                                                        />
                                                    ))}
                                                </SortableContext>

                                                <DragOverlay>
                                                    {draggedBlockId ? (
                                                        <div className={cn(
                                                            "bg-white rounded-xl border-2 border-[var(--color-sage)] p-4 opacity-80 shadow-lg",
                                                            viewMode === "mobile" ? "w-[343px]" : "w-full max-w-3xl"
                                                        )}>
                                                            <BlockPreview
                                                                block={blocks.find((b) => b.id === draggedBlockId)!}
                                                            />
                                                        </div>
                                                    ) : null}
                                                </DragOverlay>
                                            </DndContext>

                                            {blocks.length === 0 && (
                                                <div className="py-20 text-center">
                                                    <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-2xl flex items-center justify-center">
                                                        <Grid3x3 className="w-8 h-8 text-gray-400" />
                                                    </div>
                                                    <p className="text-gray-500 font-medium mb-1">Chưa có khối nào</p>
                                                    <p className="text-gray-400 text-sm">
                                                        Thêm khối từ menu bên trái để bắt đầu
                                                    </p>
                                                </div>
                                            )}

                                            {/* Add Block Placeholder */}
                                            {blocks.length > 0 && (
                                                <button
                                                    onClick={() => addBlock("PRODUCT_LIST")}
                                                    className="w-full py-8 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 hover:border-[var(--color-sage)] hover:text-[var(--color-sage)] hover:bg-[var(--color-sage)]/5 transition-all flex flex-col items-center gap-2"
                                                >
                                                    <Plus className="w-6 h-6" />
                                                    <span className="text-sm">Thêm khối mới</span>
                                                </button>
                                            )}
                                        </div>
                                    )}

                                    {/* Bottom Padding */}
                                    <div className="h-6" />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* RIGHT SIDEBAR - Settings Panel */}
                    <div className="col-span-4 bg-white rounded-2xl p-4 overflow-y-auto">
                        <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <Settings2 className="w-4 h-4" />
                            Cài đặt
                        </h2>

                        {activeBlock ? (
                            <SettingsPanel
                                block={activeBlock}
                                onChange={(props) => updateBlockProps(activeBlock.id, props)}
                            />
                        ) : (
                            <div className="text-center py-12">
                                <Settings2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                                <p className="text-gray-400 text-sm">
                                    Chọn một khối để<br />chỉnh sửa cài đặt
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Preview Modal */}
            <PreviewModal
                isOpen={isPreviewOpen}
                onClose={() => setIsPreviewOpen(false)}
                blocks={blocks}
            />
        </>
    );
}
