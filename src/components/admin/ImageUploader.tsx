"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Upload, X, Loader2, ImageIcon } from "lucide-react";
import { cn } from "@/lib/cn";

/* ================================
   IMAGE UPLOADER COMPONENT
   Reusable upload with drag-drop, preview, and progress
   ================================ */

interface ImageUploaderProps {
    value?: string; // Current image URL
    onChange: (url: string | null) => void;
    folder?: string; // Upload subfolder (e.g., "slides", "banners")
    label?: string;
    helperText?: string;
    compact?: boolean; // Compact mode - inline layout
    className?: string;
}

export default function ImageUploader({
    value,
    onChange,
    folder = "general",
    label,
    helperText,
    compact = true,
    className,
}: ImageUploaderProps) {
    const [isUploading, setIsUploading] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    /* ===== UPLOAD HANDLER ===== */
    const handleUpload = useCallback(
        async (file: File) => {
            setError(null);
            setIsUploading(true);

            try {
                const formData = new FormData();
                formData.append("file", file);
                formData.append("folder", folder);

                const response = await fetch("/api/upload", {
                    method: "POST",
                    body: formData,
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || "Upload thất bại");
                }

                onChange(data.url);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Lỗi upload");
            } finally {
                setIsUploading(false);
            }
        },
        [folder, onChange]
    );

    /* ===== FILE INPUT CHANGE ===== */
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            handleUpload(file);
        }
        // Reset input so same file can be selected again
        e.target.value = "";
    };

    /* ===== DRAG & DROP ===== */
    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        const file = e.dataTransfer.files?.[0];
        if (file && file.type.startsWith("image/")) {
            handleUpload(file);
        } else {
            setError("Chỉ chấp nhận file ảnh");
        }
    };

    /* ===== DELETE HANDLER ===== */
    const handleDelete = async () => {
        if (!value) return;

        try {
            // Optional: Delete from server
            await fetch("/api/upload", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ url: value }),
            });
        } catch {
            // Ignore delete errors, just clear the value
        }

        onChange(null);
    };

    const [imageError, setImageError] = useState(false);

    // Reset error state when value changes
    useEffect(() => {
        setImageError(false);
    }, [value]);

    const handleImageLoad = () => setImageError(false);
    const handleImageError = () => setImageError(true);

    /* ===== RENDER ===== */
    return (
        <div className={cn("space-y-1", className)}>
            {label && (
                <label className="block text-sm font-medium text-gray-700">
                    {label}
                </label>
            )}

            {/* Current Image Preview */}
            {value && !imageError ? (
                <div className="relative group inline-flex items-center gap-2">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-gray-100 border border-gray-200 flex-shrink-0">
                        <img
                            src={value}
                            alt="Preview"
                            className="w-full h-full object-cover"
                            onLoad={handleImageLoad}
                            onError={handleImageError}
                        />
                    </div>
                    <div className="flex items-center gap-1">
                        <button
                            type="button"
                            onClick={() => inputRef.current?.click()}
                            className="px-2 py-1 text-xs text-gray-600 hover:text-[var(--color-sage)] transition-colors"
                        >
                            Đổi ảnh
                        </button>
                        <button
                            type="button"
                            onClick={handleDelete}
                            className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            ) : (
                /* Upload Zone - Compact */
                <div
                    onClick={() => inputRef.current?.click()}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={cn(
                        "flex items-center gap-3 border border-dashed rounded-lg px-3 py-2 cursor-pointer transition-all",
                        isDragging
                            ? "border-[var(--color-sage)] bg-[var(--color-sage)]/5"
                            : "border-gray-200 hover:border-[var(--color-sage)] hover:bg-gray-50",
                        isUploading && "pointer-events-none opacity-60"
                    )}
                >
                    {isUploading ? (
                        <>
                            <Loader2 className="w-5 h-5 text-[var(--color-sage)] animate-spin" />
                            <span className="text-sm text-gray-500">Đang upload...</span>
                        </>
                    ) : (
                        <>
                            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                                {isDragging ? (
                                    <ImageIcon className="w-5 h-5 text-[var(--color-sage)]" />
                                ) : (
                                    <Upload className="w-5 h-5 text-gray-400" />
                                )}
                            </div>
                            <div className="text-left">
                                <p className="text-sm text-gray-600">
                                    {isDragging ? (
                                        <span className="text-[var(--color-sage)] font-medium">Thả vào đây</span>
                                    ) : (
                                        <>
                                            Kéo thả hoặc <span className="text-[var(--color-sage)] font-medium">chọn ảnh</span>
                                        </>
                                    )}
                                </p>
                                <p className="text-xs text-gray-400">PNG, JPG, WebP (max 5MB)</p>
                            </div>
                        </>
                    )}
                </div>
            )}

            {/* Helper Text */}
            {helperText && !error && (
                <p className="text-xs text-gray-400">{helperText}</p>
            )}

            {/* Error Message */}
            {error && <p className="text-xs text-red-500">{error}</p>}

            {/* Hidden File Input */}
            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
            />
        </div>
    );
}
