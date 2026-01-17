"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation"; // Added router
import { useForm, useFieldArray } from "react-hook-form";
import { toast } from "sonner"; // Added toast
import { createProduct } from "@/actions/product"; // Server action
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { motion } from "framer-motion";
import {
    Upload,
    X,
    Save,
    Eye,
    Bold,
    Italic,
    List,
    ListOrdered,
    FileText,
    Info,
    Plus,
    Trash2,
    GripVertical,
    AlertCircle,
    Link as LinkIcon, // Added link icon
    Plus as PlusIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";

/* ================================
   FORM SCHEMA (Zod)
   ================================ */

export const productSchema = z.object({
    name: z.string().min(1, "Tên sản phẩm là bắt buộc"),
    sku: z.string().min(1, "Mã SKU là bắt buộc"),
    brand: z.string().min(1, "Thương hiệu là bắt buộc"),
    category: z.string().min(1, "Danh mục là bắt buộc"),
    description: z.string().optional(),

    // Structured ingredients data
    ingredients: z.array(z.object({
        name: z.string().min(1, "Tên thành phần là bắt buộc"),
        benefit: z.string().optional(),
    })).default([]),

    // Structured usage steps
    usageSteps: z.array(z.object({
        title: z.string().min(1, "Tiêu đề bước là bắt buộc"),
        description: z.string().min(1, "Mô tả là bắt buộc"),
    })).default([]),

    // Usage note (shown in yellow box)
    usageNote: z.string().optional(),

    price: z.number().min(1000, "Giá phải lớn hơn 1.000đ"),
    salePrice: z.number().optional().nullable(),
    stock: z.number().min(0, "Tồn kho không được âm"),
    status: z.enum(["active", "draft"]),
}).refine((data) => {
    if (data.salePrice && data.salePrice >= data.price) {
        return false;
    }
    return true;
}, {
    message: "Giá sale phải nhỏ hơn giá gốc",
    path: ["salePrice"],
});

export type ProductFormData = z.infer<typeof productSchema>;

/* ================================
   DATA (FALLBACK - SHOULD BE PASSED AS PROPS)
   ================================ */

const DEFAULT_CATEGORIES = [
    "Chăm sóc da",
    "Trang điểm",
    "Chống nắng",
    "Nước hoa",
    "Chăm sóc tóc",
    "Chăm sóc cơ thể",
];

const DEFAULT_BRANDS = [
    "The Ordinary",
    "CeraVe",
    "La Roche-Posay",
    "Anessa",
    "3CE",
    "Bioderma",
    "Innisfree",
    "Paula's Choice",
];

/* ================================
   TIPTAP MENU BAR
   ================================ */

function MenuBar({ editor }: { editor: any }) {
    if (!editor) return null;

    return (
        <div className="flex items-center gap-1 p-2 border-b border-gray-200 bg-gray-50 rounded-t-xl">
            <button
                type="button"
                onClick={() => editor.chain().focus().toggleBold().run()}
                className={cn(
                    "p-2 rounded-lg hover:bg-gray-200 transition-colors",
                    editor.isActive("bold") && "bg-gray-200"
                )}
            >
                <Bold className="w-4 h-4" />
            </button>
            <button
                type="button"
                onClick={() => editor.chain().focus().toggleItalic().run()}
                className={cn(
                    "p-2 rounded-lg hover:bg-gray-200 transition-colors",
                    editor.isActive("italic") && "bg-gray-200"
                )}
            >
                <Italic className="w-4 h-4" />
            </button>
            <div className="w-px h-5 bg-gray-300 mx-1" />
            <button
                type="button"
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                className={cn(
                    "p-2 rounded-lg hover:bg-gray-200 transition-colors",
                    editor.isActive("bulletList") && "bg-gray-200"
                )}
            >
                <List className="w-4 h-4" />
            </button>
            <button
                type="button"
                onClick={() => editor.chain().focus().toggleOrderedList().run()}
                className={cn(
                    "p-2 rounded-lg hover:bg-gray-200 transition-colors",
                    editor.isActive("orderedList") && "bg-gray-200"
                )}
            >
                <ListOrdered className="w-4 h-4" />
            </button>
        </div>
    );
}

/* ================================
   PRODUCT FORM COMPONENT
   ================================ */

interface ProductFormProps {
    defaultValues?: Partial<ProductFormData>;
    initialImages?: string[];
    onSubmit: (data: ProductFormData, images: string[]) => Promise<void>;
    isEditing?: boolean;
    categories?: string[]; // Dynamic from server
    brands?: string[]; // Dynamic from server
}

export default function ProductForm({
    defaultValues,
    initialImages = [],
    onSubmit,
    isEditing = false,
    categories: propCategories,
    brands: propBrands,
}: ProductFormProps) {
    const categories = propCategories?.length ? propCategories : DEFAULT_CATEGORIES;
    const brands = propBrands?.length ? propBrands : DEFAULT_BRANDS;
    const [activeTab, setActiveTab] = useState<"general" | "content">("general");

    // Unified Image State
    type ImageItem = {
        id: string; // Unique ID
        url: string; // Preview URL or Remote URL
        file?: File; // Only for new local files
        isRemote: boolean; // True if pasted URL or initial image
    };

    const [imageItems, setImageItems] = useState<ImageItem[]>(() =>
        initialImages.map((url, idx) => ({
            id: `initial-${idx}`,
            url,
            isRemote: true
        }))
    );

    const [dragActive, setDragActive] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [pasteUrl, setPasteUrl] = useState(""); // Input for pasting URL
    const fileInputRef = useRef<HTMLInputElement>(null); // Ref for file input

    const router = useRouter();

    const {
        register,
        control,
        handleSubmit,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<ProductFormData>({
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        resolver: zodResolver(productSchema) as any,
        defaultValues: {
            name: "",
            sku: "",
            brand: "",
            category: "",
            description: "",
            ingredients: [],
            usageSteps: [],
            usageNote: "",
            price: 0,
            salePrice: null,
            stock: 0,
            status: "draft",
            ...defaultValues,
        },
    });

    // useFieldArray for ingredients
    const {
        fields: ingredientFields,
        append: appendIngredient,
        remove: removeIngredient,
    } = useFieldArray({
        control,
        name: "ingredients",
    });

    // useFieldArray for usage steps
    const {
        fields: usageStepFields,
        append: appendUsageStep,
        remove: removeUsageStep,
    } = useFieldArray({
        control,
        name: "usageSteps",
    });

    // Rich Text Editor for Description
    const descriptionEditor = useEditor({
        immediatelyRender: false,
        extensions: [
            StarterKit,
            Placeholder.configure({
                placeholder: "Mô tả chi tiết về sản phẩm, công dụng, đặc điểm nổi bật...",
            }),
        ],
        content: defaultValues?.description || "",
        onUpdate: ({ editor }) => {
            setValue("description", editor.getHTML());
        },
        editorProps: {
            attributes: {
                class: "prose prose-sm max-w-none focus:outline-none min-h-[150px] p-4",
            },
        },
    });

    // Handle image upload
    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        const files = Array.from(e.dataTransfer.files);
        handleFiles(files);
    };

    // Handle image upload from filesystem
    const handleFiles = (files: File[]) => {
        files.forEach((file) => {
            if (file.type.startsWith("image/")) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const previewUrl = e.target?.result as string;
                    setImageItems((prev) => [
                        ...prev,
                        {
                            id: `file-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                            url: previewUrl,
                            file: file,
                            isRemote: false
                        }
                    ]);
                };
                reader.readAsDataURL(file);
            }
        });
    };

    // Handle Paste URL
    const handlePasteUrl = () => {
        if (!pasteUrl.trim()) return;

        // Simple validation or accept blindly (Cloudinary might not accept invalid URLs if passed directly, but here we just store it)
        setImageItems((prev) => [
            ...prev,
            {
                id: `url-${Date.now()}`,
                url: pasteUrl.trim(),
                isRemote: true
            }
        ]);
        setPasteUrl("");
        toast.success("Đã thêm ảnh từ liên kết");
    };

    const removeImage = (id: string) => {
        setImageItems((prev) => prev.filter((item) => item.id !== id));
    };

    const uploadImageToCloudinary = async (file: File) => {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "HakiBeauty");
        formData.append("cloud_name", process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "db3pzcby0");

        try {
            const res = await fetch(
                `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
                { method: "POST", body: formData }
            );
            const data = await res.json();
            return data.secure_url as string;
        } catch (error) {
            console.error("Upload error:", error);
            throw new Error("Failed to upload image");
        }
    };

    const handleFormSubmit = async (data: ProductFormData) => {
        setIsUploading(true);
        try {
            if (imageItems.length === 0) {
                toast.error("Vui lòng tải lên hoặc dán link ít nhất 1 ảnh sản phẩm");
                setIsUploading(false);
                return;
            }

            // Upload only local files
            const finalImageUrls: string[] = [];

            // Process sequentially to maintain order
            for (const item of imageItems) {
                if (item.file) {
                    const url = await uploadImageToCloudinary(item.file);
                    finalImageUrls.push(url);
                } else {
                    finalImageUrls.push(item.url);
                }
            }

            // 3. Submit to server
            const payload = {
                ...data,
                description: data.description || "",
                images: finalImageUrls,
            };

            const result = await createProduct(payload);

            if (result.success) {
                toast.success("Thêm sản phẩm thành công! 🎉");
                router.push("/admin/san-pham"); // Redirect to list
                router.refresh();
            } else {
                toast.error(result.error || "Có lỗi xảy ra");
            }

        } catch (error) {
            console.error(error);
            toast.error("Lỗi khi tải ảnh hoặc lưu dữ liệu");
        } finally {
            setIsUploading(false);
        }
    };

    const tabs = [
        { id: "general", label: "Thông tin chung", icon: Info },
        { id: "content", label: "Nội dung chi tiết", icon: FileText },
    ] as const;

    return (
        <form onSubmit={handleSubmit(handleFormSubmit)}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* ===== LEFT COLUMN (2/3) ===== */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Tab Navigation */}
                    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                        <div className="flex border-b border-gray-200">
                            {tabs.map((tab) => {
                                const Icon = tab.icon;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => setActiveTab(tab.id)}
                                        className={cn(
                                            "flex-1 flex items-center justify-center gap-2 py-4 px-6 text-sm font-medium transition-all",
                                            activeTab === tab.id
                                                ? "text-[var(--color-sage)] border-b-2 border-[var(--color-sage)] bg-[var(--color-sage)]/5"
                                                : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                                        )}
                                    >
                                        <Icon className="w-4 h-4" />
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Tab Content */}
                        <div className="p-6">
                            {/* ===== TAB 1: GENERAL ===== */}
                            {activeTab === "general" && (
                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="space-y-6"
                                >
                                    {/* Product Name */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Tên sản phẩm <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            {...register("name")}
                                            className={cn(
                                                "w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]",
                                                errors.name ? "border-red-500" : "border-gray-200"
                                            )}
                                            placeholder="VD: Serum Vitamin C 20% Pure Brightening"
                                        />
                                        {errors.name && (
                                            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                                        )}
                                    </div>

                                    {/* SKU & Brand */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Mã SKU <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                {...register("sku")}
                                                className={cn(
                                                    "w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]",
                                                    errors.sku ? "border-red-500" : "border-gray-200"
                                                )}
                                                placeholder="VD: SVC-001"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Thương hiệu <span className="text-red-500">*</span>
                                            </label>
                                            <select
                                                {...register("brand")}
                                                className={cn(
                                                    "w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] bg-white",
                                                    errors.brand ? "border-red-500" : "border-gray-200"
                                                )}
                                            >
                                                <option value="">Chọn thương hiệu</option>
                                                {brands.map((brand) => (
                                                    <option key={brand} value={brand}>{brand}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    {/* Category */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Danh mục <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            {...register("category")}
                                            className={cn(
                                                "w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] bg-white",
                                                errors.category ? "border-red-500" : "border-gray-200"
                                            )}
                                        >
                                            <option value="">Chọn danh mục</option>
                                            {categories.map((cat) => (
                                                <option key={cat} value={cat}>{cat}</option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Image Upload Area */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Hình ảnh sản phẩm
                                        </label>

                                        {/* Drop Zone */}
                                        <div
                                            onClick={() => fileInputRef.current?.click()} // Click anywhere triggers input
                                            onDragEnter={handleDrag}
                                            onDragLeave={handleDrag}
                                            onDragOver={handleDrag}
                                            onDrop={handleDrop}
                                            className={cn(
                                                "border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer",
                                                dragActive
                                                    ? "border-[var(--color-sage)] bg-[var(--color-sage)]/5 ring-2 ring-[var(--color-sage)] ring-opacity-20"
                                                    : "border-gray-200 hover:border-[var(--color-sage)] hover:bg-gray-50"
                                            )}
                                        >
                                            <Upload className="w-10 h-10 mx-auto text-gray-400 mb-3" />
                                            <p className="text-gray-600 mb-2">
                                                Kéo thả ảnh vào đây hoặc{" "}
                                                <span className="text-[var(--color-sage)] font-medium hover:underline">
                                                    chọn file
                                                </span>
                                            </p>
                                            <p className="text-sm text-gray-400">PNG, JPG tối đa 5MB</p>

                                            {/* Hidden Input */}
                                            <input
                                                ref={fileInputRef}
                                                type="file"
                                                multiple
                                                accept="image/*"
                                                className="hidden"
                                                onChange={(e) => handleFiles(Array.from(e.target.files || []))}
                                            />
                                        </div>

                                        {/* Paste URL Input */}
                                        <div className="flex gap-2 mt-4">
                                            <div className="flex-1 flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-xl focus-within:ring-2 focus-within:ring-[var(--color-sage)]">
                                                <LinkIcon className="w-4 h-4 text-gray-400" />
                                                <input
                                                    type="url"
                                                    value={pasteUrl}
                                                    onChange={(e) => setPasteUrl(e.target.value)}
                                                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handlePasteUrl())}
                                                    placeholder="Hoặc dán liên kết ảnh tại đây..."
                                                    className="flex-1 border-none focus:outline-none text-sm"
                                                />
                                            </div>
                                            <button
                                                type="button"
                                                onClick={handlePasteUrl}
                                                className="px-4 py-2 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-colors"
                                            >
                                                Thêm link
                                            </button>
                                        </div>

                                        {/* Image List */}
                                        {imageItems.length > 0 && (
                                            <div className="grid grid-cols-4 gap-4 mt-4">
                                                {imageItems.map((item, idx) => (
                                                    <div key={item.id} className="relative group aspect-square">
                                                        <img
                                                            src={item.url}
                                                            alt={`Product ${idx + 1}`}
                                                            className="w-full h-full object-cover rounded-xl border border-gray-100"
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={(e) => {
                                                                e.stopPropagation(); // Prevent triggering file upload click
                                                                removeImage(item.id);
                                                            }}
                                                            className="absolute top-2 right-2 p-1 bg-red-500/80 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                                                        >
                                                            <X className="w-4 h-4" />
                                                        </button>
                                                        {idx === 0 && (
                                                            <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/60 text-white text-xs rounded font-medium">
                                                                Ảnh chính
                                                            </span>
                                                        )}
                                                        {item.isRemote && !item.file && (
                                                            <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-blue-500/80 text-white text-[10px] rounded uppercase font-bold tracking-wider">
                                                                LINK
                                                            </span>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            )}

                            {/* ===== TAB 2: CONTENT ===== */}
                            {activeTab === "content" && (
                                <motion.div
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="space-y-8"
                                >
                                    {/* Description - Rich Text */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Mô tả sản phẩm
                                        </label>
                                        <div className="border border-gray-200 rounded-xl overflow-hidden">
                                            <MenuBar editor={descriptionEditor} />
                                            <EditorContent editor={descriptionEditor} />
                                        </div>
                                    </div>

                                    {/* ===== INGREDIENTS - Dynamic List ===== */}
                                    <div>
                                        <div className="flex items-center justify-between mb-3">
                                            <label className="block text-sm font-medium text-gray-700">
                                                Thành phần (Ingredients)
                                            </label>
                                            <span className="text-xs text-gray-500">
                                                {ingredientFields.length} thành phần
                                            </span>
                                        </div>

                                        <div className="space-y-3">
                                            {ingredientFields.map((field, index) => (
                                                <div
                                                    key={field.id}
                                                    className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl group"
                                                >
                                                    <div className="pt-2 text-gray-400">
                                                        <GripVertical className="w-4 h-4" />
                                                    </div>
                                                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3">
                                                        <input
                                                            {...register(`ingredients.${index}.name`)}
                                                            placeholder="Tên thành phần (VD: Vitamin C)"
                                                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] text-sm"
                                                        />
                                                        <input
                                                            {...register(`ingredients.${index}.benefit`)}
                                                            placeholder="Công dụng (VD: Làm sáng da)"
                                                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] text-sm"
                                                        />
                                                    </div>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeIngredient(index)}
                                                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            ))}

                                            {ingredientFields.length === 0 && (
                                                <div className="text-center py-6 text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
                                                    Chưa có thành phần nào
                                                </div>
                                            )}

                                            <button
                                                type="button"
                                                onClick={() => appendIngredient({ name: "", benefit: "" })}
                                                className="w-full flex items-center justify-center gap-2 py-2.5 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 hover:border-[var(--color-sage)] hover:text-[var(--color-sage)] transition-colors"
                                            >
                                                <Plus className="w-4 h-4" />
                                                Thêm thành phần
                                            </button>
                                        </div>
                                    </div>

                                    {/* ===== USAGE STEPS - Dynamic List ===== */}
                                    <div>
                                        <div className="flex items-center justify-between mb-3">
                                            <label className="block text-sm font-medium text-gray-700">
                                                Hướng dẫn sử dụng (Steps)
                                            </label>
                                            <span className="text-xs text-gray-500">
                                                {usageStepFields.length} bước
                                            </span>
                                        </div>

                                        <div className="space-y-4">
                                            {usageStepFields.map((field, index) => (
                                                <div
                                                    key={field.id}
                                                    className="relative p-4 bg-gray-50 rounded-xl border border-gray-100"
                                                >
                                                    <div className="absolute -left-2 top-4 w-6 h-6 bg-[var(--color-sage)] text-white text-xs font-bold rounded-full flex items-center justify-center">
                                                        {index + 1}
                                                    </div>
                                                    <div className="ml-4 space-y-3">
                                                        <div className="flex items-start gap-3">
                                                            <input
                                                                {...register(`usageSteps.${index}.title`)}
                                                                placeholder={`Bước ${index + 1}: Tiêu đề (VD: Làm sạch da)`}
                                                                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] text-sm font-medium"
                                                            />
                                                            <button
                                                                type="button"
                                                                onClick={() => removeUsageStep(index)}
                                                                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                        <textarea
                                                            {...register(`usageSteps.${index}.description`)}
                                                            rows={2}
                                                            placeholder="Mô tả chi tiết cách thực hiện bước này..."
                                                            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] text-sm resize-none"
                                                        />
                                                    </div>
                                                </div>
                                            ))}

                                            {usageStepFields.length === 0 && (
                                                <div className="text-center py-6 text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
                                                    Chưa có bước hướng dẫn nào
                                                </div>
                                            )}

                                            <button
                                                type="button"
                                                onClick={() => appendUsageStep({ title: "", description: "" })}
                                                className="w-full flex items-center justify-center gap-2 py-2.5 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 hover:border-[var(--color-sage)] hover:text-[var(--color-sage)] transition-colors"
                                            >
                                                <Plus className="w-4 h-4" />
                                                Thêm bước
                                            </button>
                                        </div>
                                    </div>

                                    {/* ===== USAGE NOTE ===== */}
                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                                            <AlertCircle className="w-4 h-4 text-amber-500" />
                                            Lưu ý quan trọng
                                            <span className="text-xs text-gray-400 font-normal">(Hiển thị trong hộp vàng)</span>
                                        </label>
                                        <textarea
                                            {...register("usageNote")}
                                            rows={3}
                                            className="w-full px-4 py-3 border border-amber-200 bg-amber-50/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none text-sm"
                                            placeholder="VD: Không sử dụng vào ban ngày nếu không bôi kem chống nắng. Tránh vùng mắt..."
                                        />
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    </div>
                </div>

                {/* ===== RIGHT COLUMN (1/3) ===== */}
                <div className="space-y-6">
                    {/* Pricing */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white rounded-2xl p-6 shadow-sm"
                    >
                        <h2 className="font-semibold text-gray-900 mb-4">Giá bán</h2>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Giá gốc <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type="number"
                                        {...register("price", { valueAsNumber: true })}
                                        className={cn(
                                            "w-full px-4 py-3 pr-12 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]",
                                            errors.price ? "border-red-500" : "border-gray-200"
                                        )}
                                        placeholder="0"
                                    />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">đ</span>
                                </div>
                                {errors.price && (
                                    <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Giá khuyến mãi
                                </label>
                                <div className="relative">
                                    <input
                                        type="number"
                                        {...register("salePrice", { valueAsNumber: true })}
                                        className={cn(
                                            "w-full px-4 py-3 pr-12 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]",
                                            errors.salePrice ? "border-red-500" : "border-gray-200"
                                        )}
                                        placeholder="0"
                                    />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">đ</span>
                                </div>
                                {errors.salePrice && (
                                    <p className="text-red-500 text-sm mt-1">{errors.salePrice.message}</p>
                                )}
                            </div>
                        </div>
                    </motion.div>

                    {/* Stock */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white rounded-2xl p-6 shadow-sm"
                    >
                        <h2 className="font-semibold text-gray-900 mb-4">Kho hàng</h2>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Số lượng tồn kho
                            </label>
                            <input
                                type="number"
                                {...register("stock", { valueAsNumber: true })}
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                                placeholder="0"
                            />
                        </div>
                    </motion.div>

                    {/* Status */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white rounded-2xl p-6 shadow-sm"
                    >
                        <h2 className="font-semibold text-gray-900 mb-4">Trạng thái</h2>

                        <div className="space-y-3">
                            <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                                <input
                                    type="radio"
                                    value="active"
                                    {...register("status")}
                                    className="w-4 h-4 text-[var(--color-sage)] focus:ring-[var(--color-sage)]"
                                />
                                <div className="flex-1">
                                    <p className="font-medium text-gray-900">Đang bán</p>
                                    <p className="text-sm text-gray-500">Hiển thị trên Shop</p>
                                </div>
                                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                            </label>
                            <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                                <input
                                    type="radio"
                                    value="draft"
                                    {...register("status")}
                                    className="w-4 h-4 text-[var(--color-sage)] focus:ring-[var(--color-sage)]"
                                />
                                <div className="flex-1">
                                    <p className="font-medium text-gray-900">Bản nháp</p>
                                    <p className="text-sm text-gray-500">Không hiển thị</p>
                                </div>
                                <span className="w-3 h-3 rounded-full bg-gray-400"></span>
                            </label>
                        </div>
                    </motion.div>

                    {/* Actions - Sticky */}
                    <div className="sticky top-24 space-y-3">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[var(--color-sage)] text-white font-medium rounded-xl hover:bg-[var(--color-sage)]/90 disabled:opacity-50 transition-colors"
                        >
                            <Save className="w-5 h-5" />
                            {isSubmitting || isUploading
                                ? (isEditing ? "Đang cập nhật..." : "Đang xử lý...")
                                : (isEditing ? "Cập nhật sản phẩm" : "Lưu sản phẩm")
                            }
                        </button>
                        <button
                            type="button"
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                        >
                            <Eye className="w-5 h-5" />
                            Xem trước
                        </button>
                    </div>
                </div>
            </div>
        </form>
    );
}
