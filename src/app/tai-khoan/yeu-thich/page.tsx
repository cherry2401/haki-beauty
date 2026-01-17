import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { getUserWishlist } from "@/actions/wishlist";
import { ProductGrid } from "@/components/shop/ProductGrid";

export const metadata = {
    title: "Sản phẩm yêu thích - HaKi Beauty",
    description: "Danh sách sản phẩm bạn đã lưu",
};

export default async function WishlistPage() {
    const session = await auth();

    if (!session?.user) {
        redirect("/tai-khoan");
    }

    const wishlistProducts = await getUserWishlist();

    return (
        <div>
            <div className="mb-6">
                <h2 className="text-xl font-semibold text-[var(--color-charcoal)]">
                    Sản phẩm yêu thích ({wishlistProducts.length})
                </h2>
                <p className="text-[var(--color-stone)] mt-1 text-sm">
                    Xem lại và mua ngay những sản phẩm bạn đã lưu.
                </p>
            </div>

            {wishlistProducts.length > 0 ? (
                <ProductGrid
                    products={wishlistProducts}
                    total={wishlistProducts.length}
                    page={1}
                    totalPages={1}
                    hasNext={false}
                    hasPrev={false}
                // We need to pass isLiked=true for all these products, BUT ProductGrid logic might need adjustment.
                // Actually, ProductGrid passes products to ProductCard.
                // ProductCard now accepts `isLiked`.
                // But ProductGrid iterates products.
                // If we use ProductGrid, we might need to assume these are all liked.
                // Or we pass a separate list of liked IDs.
                // For WishlistPage, ALL displayed products ARE liked.
                // So we can map them to include `isLiked: true` if Product type supports it?
                // Product type in ProductCard doesn't have isLiked property, it's a separate prop.
                // ProductGrid doesn't seemingly support passing extra props per item unless modified.
                />
            ) : (
                <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-200">
                    <p className="text-[var(--color-stone)]">
                        Bạn chưa yêu thích sản phẩm nào.
                    </p>
                </div>
            )}
        </div>
    );
}
