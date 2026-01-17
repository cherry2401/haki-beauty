import { toast } from "sonner";
import { Check } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

/**
 * Show compact minimalist add-to-cart toast with check icon
 */
export function showAddToCartToast(product: {
    name: string;
    image?: string;
}, quantity: number = 1) {
    const { openCart } = useCartStore.getState();

    toast.custom(
        (t) => (
            <div className="flex items-center gap-3 bg-white border border-gray-100 shadow-xl p-3 rounded-lg w-[320px] max-w-[90vw] animate-in slide-in-from-top-2">
                {/* Green Check Icon */}
                <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-green-50 text-green-500 rounded-full">
                    <Check size={16} strokeWidth={3} />
                </div>

                {/* Compact Text */}
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900">
                        Đã thêm vào giỏ hàng
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                        {quantity > 1 && `${quantity}x `}{product.name}
                    </p>
                </div>

                {/* Compact View Cart Button */}
                <button
                    onClick={() => {
                        toast.dismiss(t);
                        openCart();
                    }}
                    className="flex-shrink-0 text-xs font-bold text-red-500 hover:underline whitespace-nowrap"
                >
                    Xem giỏ
                </button>
            </div>
        ),
        {
            duration: 2500,
        }
    );
}
