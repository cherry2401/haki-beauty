"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/cn";
import { toggleWishlist } from "@/actions/wishlist";
import { useSession } from "next-auth/react";

interface WishlistButtonProps {
    productId: string;
    initialIsLiked?: boolean;
    className?: string;
}

export default function WishlistButton({
    productId,
    initialIsLiked = false,
    className,
}: WishlistButtonProps) {
    const [isLiked, setIsLiked] = useState(initialIsLiked);
    const [isLoading, setIsLoading] = useState(false);
    const { data: session } = useSession();

    const handleClick = async (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent navigating if inside a Link
        e.stopPropagation();

        if (!session) {
            toast.error("Vui lòng đăng nhập để thêm vào yêu thích!");
            return;
        }

        if (isLoading) return;

        // Optimistic update
        const previousState = isLiked;
        setIsLiked(!isLiked);
        setIsLoading(true);

        try {
            const result = await toggleWishlist(productId);
            if (result.error) {
                // Revert
                setIsLiked(previousState);
                toast.error(result.error);
            } else {
                // Success
                toast.success(result.isLiked ? "Đã thêm vào yêu thích ❤️" : "Đã xóa khỏi yêu thích 💔");
            }
        } catch (error) {
            setIsLiked(previousState);
            toast.error("Có lỗi xảy ra");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <button
            onClick={handleClick}
            className={cn(
                "p-2 rounded-full transition-all duration-200",
                "bg-white/80 backdrop-blur-sm hover:bg-white shadow-sm",
                "group",
                className
            )}
            title={isLiked ? "Bỏ yêu thích" : "Thêm vào yêu thích"}
        >
            <Heart
                className={cn(
                    "w-5 h-5 transition-colors duration-200",
                    isLiked
                        ? "fill-[var(--color-rose)] text-[var(--color-rose)]"
                        : "text-[var(--color-charcoal)] group-hover:text-[var(--color-rose)]"
                )}
            />
        </button>
    );
}
