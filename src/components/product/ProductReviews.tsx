"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ThumbsUp, ChevronDown, Camera, X } from "lucide-react";
import { cn } from "@/lib/cn";

/* ================================
   TYPES
   ================================ */

interface Review {
    id: string;
    author: {
        name: string;
        avatar: string;
        verified: boolean;
    };
    rating: number;
    date: string;
    title: string;
    content: string;
    images?: string[];
    helpful: number;
    variant?: string;
}

interface ProductReviewsProps {
    productId: string;
    productName: string;
}

/* ================================
   MOCK DATA
   ================================ */

const mockReviews: Review[] = [
    {
        id: "1",
        author: { name: "Minh Anh", avatar: "https://i.pravatar.cc/100?img=1", verified: true },
        rating: 5,
        date: "2026-01-08",
        title: "Sản phẩm tuyệt vời!",
        content: "Mình đã dùng được 2 tuần và thấy da sáng hơn rõ rệt. Texture nhẹ, thấm nhanh, không gây bết dính. Rất phù hợp với da dầu của mình.",
        images: ["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&h=200&fit=crop"],
        helpful: 24,
        variant: "30ml",
    },
    {
        id: "2",
        author: { name: "Thu Hà", avatar: "https://i.pravatar.cc/100?img=5", verified: true },
        rating: 4,
        date: "2026-01-05",
        title: "Khá tốt nhưng hơi đắt",
        content: "Chất lượng sản phẩm rất ổn, thấy hiệu quả sau 1 tuần sử dụng. Chỉ có điều giá hơi cao so với thu nhập của mình.",
        helpful: 12,
        variant: "15ml",
    },
    {
        id: "3",
        author: { name: "Hoàng Nam", avatar: "https://i.pravatar.cc/100?img=12", verified: false },
        rating: 5,
        date: "2025-12-28",
        title: "Mua lại lần 3",
        content: "Đây là lần thứ 3 mình repurchase sản phẩm này. Không có gì để chê cả, da mình cải thiện rõ rệt từ khi dùng.",
        helpful: 8,
    },
];

const ratingDistribution = [
    { stars: 5, count: 156, percentage: 72 },
    { stars: 4, count: 42, percentage: 19 },
    { stars: 3, count: 12, percentage: 6 },
    { stars: 2, count: 4, percentage: 2 },
    { stars: 1, count: 2, percentage: 1 },
];

/* ================================
   STAR RATING COMPONENT
   ================================ */

function StarRating({ rating, size = "sm", interactive = false, onChange }: {
    rating: number;
    size?: "sm" | "md" | "lg";
    interactive?: boolean;
    onChange?: (rating: number) => void;
}) {
    const [hoverRating, setHoverRating] = useState(0);
    const sizes = { sm: "h-4 w-4", md: "h-5 w-5", lg: "h-6 w-6" };

    return (
        <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                    key={star}
                    type="button"
                    disabled={!interactive}
                    onClick={() => onChange?.(star)}
                    onMouseEnter={() => interactive && setHoverRating(star)}
                    onMouseLeave={() => interactive && setHoverRating(0)}
                    className={cn("transition-colors", interactive && "cursor-pointer")}
                >
                    <Star
                        className={cn(
                            sizes[size],
                            (hoverRating || rating) >= star
                                ? "fill-amber-400 text-amber-400"
                                : "fill-transparent text-gray-300"
                        )}
                    />
                </button>
            ))}
        </div>
    );
}

/* ================================
   REVIEW FORM
   ================================ */

function ReviewForm({ productName, onClose }: { productName: string; onClose: () => void }) {
    const [rating, setRating] = useState(0);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (rating === 0) return;

        setIsSubmitting(true);
        await new Promise((r) => setTimeout(r, 1000));
        alert("Cảm ơn bạn đã đánh giá sản phẩm!");
        onClose();
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={onClose}
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center justify-between p-4 border-b border-[var(--color-warm-gray)]">
                    <h3 className="font-serif text-xl font-semibold text-[var(--color-charcoal)]">
                        Đánh giá sản phẩm
                    </h3>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-[var(--color-soft-gray)]">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-4 space-y-4">
                    <p className="text-sm text-[var(--color-stone)]">{productName}</p>

                    {/* Rating */}
                    <div>
                        <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-2">
                            Đánh giá của bạn <span className="text-[var(--color-rose)]">*</span>
                        </label>
                        <StarRating rating={rating} size="lg" interactive onChange={setRating} />
                        {rating === 0 && (
                            <p className="mt-1 text-xs text-[var(--color-rose)]">Vui lòng chọn số sao</p>
                        )}
                    </div>

                    {/* Title */}
                    <div>
                        <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                            Tiêu đề
                        </label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Tóm tắt đánh giá..."
                            className="w-full px-4 py-2 rounded-xl border border-[var(--color-warm-gray)] focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                        />
                    </div>

                    {/* Content */}
                    <div>
                        <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                            Nội dung đánh giá <span className="text-[var(--color-rose)]">*</span>
                        </label>
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="Chia sẻ trải nghiệm của bạn về sản phẩm..."
                            rows={4}
                            required
                            className="w-full px-4 py-2 rounded-xl border border-[var(--color-warm-gray)] resize-none focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                        />
                    </div>

                    {/* Image upload placeholder */}
                    <div>
                        <label className="block text-sm font-medium text-[var(--color-charcoal)] mb-1">
                            Thêm hình ảnh (tùy chọn)
                        </label>
                        <button
                            type="button"
                            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-dashed border-[var(--color-warm-gray)] text-[var(--color-stone)] hover:bg-[var(--color-soft-gray)] transition-colors"
                        >
                            <Camera className="h-4 w-4" />
                            Tải ảnh lên
                        </button>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={rating === 0 || !content || isSubmitting}
                        className="w-full py-3 rounded-full bg-[var(--color-charcoal)] text-white font-semibold hover:bg-[var(--color-sage)] transition-colors disabled:opacity-50"
                    >
                        {isSubmitting ? "Đang gửi..." : "Gửi đánh giá"}
                    </button>
                </form>
            </motion.div>
        </motion.div>
    );
}

/* ================================
   MAIN COMPONENT
   ================================ */

export default function ProductReviews({ productId, productName }: ProductReviewsProps) {
    const [showForm, setShowForm] = useState(false);
    const [sortBy, setSortBy] = useState<"newest" | "helpful">("newest");
    const [currentPage, setCurrentPage] = useState(1);
    const reviewsPerPage = 3;

    const averageRating = 4.6;
    const totalReviews = 216;
    const totalPages = Math.ceil(mockReviews.length / reviewsPerPage);

    // Paginated reviews
    const startIndex = (currentPage - 1) * reviewsPerPage;
    const displayedReviews = mockReviews.slice(startIndex, startIndex + reviewsPerPage);

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("vi-VN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    return (
        <section className="py-8 bg-[var(--color-off-white)]">
            <div className="mx-auto max-w-4xl px-4">
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[var(--color-charcoal)] mb-6">
                    Đánh giá từ khách hàng
                </h2>

                {/* Summary - Compact on mobile */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 mb-6 p-4 sm:p-6 bg-[var(--color-soft-gray)] rounded-xl sm:rounded-2xl">
                    {/* Average Rating */}
                    <div className="flex items-center gap-3 sm:gap-4">
                        <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--color-charcoal)]">{averageRating}</span>
                        <div>
                            <StarRating rating={Math.round(averageRating)} size="sm" />
                            <p className="text-xs sm:text-sm text-[var(--color-stone)] mt-0.5">{totalReviews} đánh giá</p>
                        </div>
                    </div>

                    {/* Distribution - Hidden on mobile, visible on sm+ */}
                    <div className="hidden sm:block flex-1 space-y-1.5">
                        {ratingDistribution.map((item) => (
                            <div key={item.stars} className="flex items-center gap-2 text-xs">
                                <span className="w-6">{item.stars}★</span>
                                <div className="flex-1 h-1.5 bg-[var(--color-warm-gray)] rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-amber-400 rounded-full"
                                        style={{ width: `${item.percentage}%` }}
                                    />
                                </div>
                                <span className="w-6 text-right text-[var(--color-stone)]">{item.count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4 sm:mb-6">
                    <button
                        onClick={() => setShowForm(true)}
                        className="px-3 sm:px-5 py-1 sm:py-1.5 text-xs sm:text-sm rounded-full bg-[var(--color-charcoal)] text-white font-medium hover:bg-[var(--color-sage)] transition-colors"
                    >
                        Viết đánh giá
                    </button>

                    <div className="flex items-center gap-2">
                        <span className="text-xs sm:text-sm text-[var(--color-stone)]">Sắp xếp:</span>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value as "newest" | "helpful")}
                            className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg border border-[var(--color-warm-gray)] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                        >
                            <option value="newest">Mới nhất</option>
                            <option value="helpful">Hữu ích nhất</option>
                        </select>
                    </div>
                </div>

                {/* Reviews List */}
                <div className="space-y-6">
                    {displayedReviews.map((review) => (
                        <motion.article
                            key={review.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-5 bg-[var(--color-off-white)] rounded-2xl"
                        >
                            <div className="flex items-start gap-4">
                                <Image
                                    src={review.author.avatar}
                                    alt={review.author.name}
                                    width={40}
                                    height={40}
                                    className="rounded-full"
                                />
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium text-[var(--color-charcoal)]">
                                            {review.author.name}
                                        </span>
                                        {review.author.verified && (
                                            <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                                                Đã mua hàng
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-2 mt-1">
                                        <StarRating rating={review.rating} size="sm" />
                                        <span className="text-xs text-[var(--color-stone)]">
                                            {formatDate(review.date)}
                                        </span>
                                        {review.variant && (
                                            <span className="text-xs text-[var(--color-stone)]">
                                                • Phân loại: {review.variant}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {review.title && (
                                <h4 className="font-medium text-[var(--color-charcoal)] mt-3">{review.title}</h4>
                            )}
                            <p className="text-[var(--color-stone)] mt-2">{review.content}</p>

                            {/* Images */}
                            {review.images && review.images.length > 0 && (
                                <div className="flex gap-2 mt-3">
                                    {review.images.map((img, idx) => (
                                        <div key={idx} className="relative w-16 h-16 rounded-lg overflow-hidden">
                                            <Image src={img} alt="" fill className="object-cover" sizes="64px" />
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Helpful */}
                            <div className="flex items-center gap-4 mt-4 pt-3 border-t border-[var(--color-warm-gray)]">
                                <button className="flex items-center gap-1.5 text-sm text-[var(--color-stone)] hover:text-[var(--color-sage)]">
                                    <ThumbsUp className="h-4 w-4" />
                                    Hữu ích ({review.helpful})
                                </button>
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="mt-8 flex items-center justify-center gap-2">
                        {/* Previous Button */}
                        <button
                            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                            disabled={currentPage === 1}
                            className="px-3 py-2 rounded-lg border border-[var(--color-warm-gray)] text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--color-soft-gray)] transition-colors"
                        >
                            ←
                        </button>

                        {/* Page Numbers */}
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={cn(
                                    "w-10 h-10 rounded-lg text-sm font-medium transition-colors",
                                    currentPage === page
                                        ? "bg-[var(--color-charcoal)] text-white"
                                        : "border border-[var(--color-warm-gray)] text-[var(--color-charcoal)] hover:bg-[var(--color-soft-gray)]"
                                )}
                            >
                                {page}
                            </button>
                        ))}

                        {/* Next Button */}
                        <button
                            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                            disabled={currentPage === totalPages}
                            className="px-3 py-2 rounded-lg border border-[var(--color-warm-gray)] text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--color-soft-gray)] transition-colors"
                        >
                            →
                        </button>
                    </div>
                )}
            </div>

            {/* Review Form Modal */}
            <AnimatePresence>
                {showForm && <ReviewForm productName={productName} onClose={() => setShowForm(false)} />}
            </AnimatePresence>
        </section>
    );
}
