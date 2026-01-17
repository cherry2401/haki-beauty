"use client";

import { toast } from "sonner";
import ProductCard, { Product } from "@/components/product/ProductCard";
import { useCartStore } from "@/store/cartStore";

/* ================================
   FEATURED PRODUCTS CLIENT COMPONENT
   Handles client-side interactions (cart, wishlist)
   Can be used standalone or with data from Server Component
   ================================ */

// Default products data - can be overridden via props
const defaultProducts: Product[] = [
    {
        id: "1",
        name: "Serum Vitamin C 20% Pure Brightening",
        slug: "serum-vitamin-c-20-pure-brightening",
        brand: "The Ordinary",
        price: 420000,
        originalPrice: 520000,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=533&fit=crop",
        hoverImage: "https://images.unsplash.com/photo-1617897903246-719242758050?w=400&h=533&fit=crop",
        rating: 4.8,
        reviewCount: 1247,
        badges: ["best-seller"],
        inStock: true,
    },
    {
        id: "2",
        name: "Kem Chống Nắng Light Airy SPF50+ PA++++",
        slug: "kem-chong-nang-light-airy-spf50",
        brand: "Anessa",
        price: 650000,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=533&fit=crop",
        rating: 4.9,
        reviewCount: 892,
        badges: ["new"],
        inStock: true,
    },
    {
        id: "3",
        name: "Son Kem Lì Velvet Lip Tint #503 Đỏ Nâu",
        slug: "son-kem-li-velvet-lip-tint-503",
        brand: "3CE",
        price: 280000,
        originalPrice: 350000,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=533&fit=crop",
        rating: 4.6,
        reviewCount: 2103,
        badges: ["sale"],
        discountPercent: 20,
        inStock: true,
    },
    {
        id: "4",
        name: "Nước Tẩy Trang Micellar Water",
        slug: "nuoc-tay-trang-micellar-water",
        brand: "Bioderma",
        price: 380000,
        image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&h=533&fit=crop",
        rating: 4.7,
        reviewCount: 1567,
        inStock: true,
    },
    {
        id: "5",
        name: "Kem Dưỡng Ẩm Ceramide Barrier Repair",
        slug: "kem-duong-am-ceramide-barrier",
        brand: "CeraVe",
        price: 490000,
        originalPrice: 580000,
        image: "https://images.unsplash.com/photo-1570194065650-d99fb4b38b8f?w=400&h=533&fit=crop",
        rating: 4.8,
        reviewCount: 734,
        badges: ["best-seller", "sale"],
        inStock: true,
    },
    {
        id: "6",
        name: "Retinol 0.5% in Squalane Anti-Aging Serum",
        slug: "retinol-0-5-in-squalane",
        brand: "The Ordinary",
        price: 320000,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=533&fit=crop",
        rating: 4.5,
        reviewCount: 456,
        badges: ["limited"],
        inStock: false,
    },
    {
        id: "7",
        name: "Nước Hoa Hồng Cấp Ẩm Hyaluronic Acid",
        slug: "nuoc-hoa-hong-hyaluronic-acid",
        brand: "Hada Labo",
        price: 195000,
        image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=400&h=533&fit=crop",
        rating: 4.9,
        reviewCount: 2891,
        badges: ["best-seller"],
        inStock: true,
    },
    {
        id: "8",
        name: "Mascara Volume Express Waterproof",
        slug: "mascara-volume-express-waterproof",
        brand: "Maybelline",
        price: 165000,
        originalPrice: 210000,
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=533&fit=crop",
        rating: 4.4,
        reviewCount: 1023,
        inStock: true,
    },
];

interface FeaturedProductsClientProps {
    title?: string;
    subtitle?: string;
    products?: Product[];
    viewAllLink?: string;
    viewAllText?: string;
}

export default function FeaturedProductsClient({
    title = "Nổi bật nhất",
    subtitle = "Sản phẩm",
    products,
    viewAllLink = "/san-pham",
    viewAllText = "Xem tất cả",
}: FeaturedProductsClientProps) {
    // Use passed products or fallback to default
    const displayProducts = products && products.length > 0 ? products : defaultProducts;

    const { addItem, openCart } = useCartStore();

    const handleQuickAdd = (product: Product) => {
        addItem(product, 1);
        toast.success("Đã thêm vào giỏ hàng!", {
            description: product.name,
            action: {
                label: "Xem giỏ",
                onClick: () => openCart(),
            },
        });
    };

    const handleWishlistToggle = (product: Product, isWishlisted: boolean) => {
        console.log("Wishlist toggle:", product.name, isWishlisted);
    };

    return (
        <section className="pt-2 pb-8 sm:pt-6 sm:pb-16 lg:pt-8 lg:pb-20 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="mx-auto max-w-7xl">
                {/* Section Header */}
                <div className="flex items-end justify-between mb-6 sm:mb-10">
                    <div>
                        <p className="text-sm font-medium uppercase tracking-widest text-[var(--color-sage)] mb-2">
                            {subtitle}
                        </p>
                        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--color-charcoal)]">
                            {title}
                        </h2>
                    </div>
                    <a
                        href={viewAllLink}
                        className="hidden sm:flex items-center gap-2 text-[var(--color-sage)] font-medium hover:underline underline-offset-4"
                    >
                        {viewAllText}
                        <span aria-hidden="true">→</span>
                    </a>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                    {displayProducts.map((product, index) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            priority={index < 4}
                            onQuickAdd={handleQuickAdd}
                            onWishlistToggle={handleWishlistToggle}
                        />
                    ))}
                </div>

                {/* Mobile View All Link */}
                <div className="mt-10 text-center sm:hidden">
                    <a
                        href={viewAllLink}
                        className="inline-flex items-center gap-2 text-[var(--color-sage)] font-medium"
                    >
                        {viewAllText} sản phẩm
                        <span aria-hidden="true">→</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
