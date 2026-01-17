"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, Search, Tag } from "lucide-react";
import { cn } from "@/lib/cn";

/* ================================
   MOCK DATA
   ================================ */

interface BlogPost {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    content?: string;
    image: string;
    category: string;
    author: {
        name: string;
        avatar: string;
    };
    publishedAt: string;
    readTime: number;
    tags: string[];
    featured?: boolean;
}

const categories = [
    { name: "Tất cả", slug: "all" },
    { name: "Skincare", slug: "skincare" },
    { name: "Makeup", slug: "makeup" },
    { name: "Haircare", slug: "haircare" },
    { name: "Tips & Tricks", slug: "tips" },
];

const blogPosts: BlogPost[] = [
    {
        id: "1",
        slug: "10-buoc-skincare-co-ban",
        title: "10 Bước Skincare Cơ Bản Cho Làn Da Hoàn Hảo",
        excerpt: "Khám phá quy trình skincare 10 bước nổi tiếng từ Hàn Quốc giúp bạn có làn da căng mịn, rạng rỡ mỗi ngày.",
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&h=600&fit=crop",
        category: "Skincare",
        author: { name: "Minh Anh", avatar: "https://i.pravatar.cc/100?img=1" },
        publishedAt: "2026-01-10",
        readTime: 8,
        tags: ["skincare", "korean beauty", "routine"],
        featured: true,
    },
    {
        id: "2",
        slug: "cach-chon-kem-chong-nang",
        title: "Cách Chọn Kem Chống Nắng Phù Hợp Với Từng Loại Da",
        excerpt: "Hướng dẫn chi tiết cách chọn kem chống nắng theo loại da: da dầu, da khô, da hỗn hợp và da nhạy cảm.",
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&h=600&fit=crop",
        category: "Skincare",
        author: { name: "Thu Hà", avatar: "https://i.pravatar.cc/100?img=5" },
        publishedAt: "2026-01-08",
        readTime: 6,
        tags: ["sunscreen", "skincare", "tips"],
    },
    {
        id: "3",
        slug: "xu-huong-makeup-2026",
        title: "Xu Hướng Makeup 2026: Những Điều Bạn Cần Biết",
        excerpt: "Cập nhật những xu hướng trang điểm hot nhất năm 2026 từ các sàn runway và beauty influencers.",
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&h=600&fit=crop",
        category: "Makeup",
        author: { name: "Linh Chi", avatar: "https://i.pravatar.cc/100?img=9" },
        publishedAt: "2026-01-05",
        readTime: 5,
        tags: ["makeup", "trends", "2026"],
        featured: true,
    },
    {
        id: "4",
        slug: "bi-quyet-duong-toc-mua-dong",
        title: "Bí Quyết Dưỡng Tóc Mùa Đông Không Lo Khô Xơ",
        excerpt: "Mùa đông là thời điểm tóc dễ bị khô xơ nhất. Tìm hiểu cách chăm sóc tóc đúng cách trong thời tiết lạnh.",
        image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=800&h=600&fit=crop",
        category: "Haircare",
        author: { name: "Ngọc Trâm", avatar: "https://i.pravatar.cc/100?img=20" },
        publishedAt: "2026-01-03",
        readTime: 7,
        tags: ["haircare", "winter", "tips"],
    },
    {
        id: "5",
        slug: "retinol-cho-nguoi-moi-bat-dau",
        title: "Retinol Cho Người Mới Bắt Đầu: Hướng Dẫn Toàn Diện",
        excerpt: "Tất tần tật về Retinol - thành phần chống lão hóa hàng đầu. Cách sử dụng đúng để tránh kích ứng.",
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&h=600&fit=crop",
        category: "Skincare",
        author: { name: "Minh Anh", avatar: "https://i.pravatar.cc/100?img=1" },
        publishedAt: "2025-12-28",
        readTime: 10,
        tags: ["retinol", "anti-aging", "skincare"],
    },
    {
        id: "6",
        slug: "5-sai-lam-khi-tay-trang",
        title: "5 Sai Lầm Phổ Biến Khi Tẩy Trang Mà Bạn Nên Tránh",
        excerpt: "Tẩy trang đúng cách là bước đầu tiên quan trọng trong skincare routine. Đừng mắc những sai lầm này!",
        image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&h=600&fit=crop",
        category: "Tips & Tricks",
        author: { name: "Thu Hà", avatar: "https://i.pravatar.cc/100?img=5" },
        publishedAt: "2025-12-25",
        readTime: 4,
        tags: ["cleansing", "tips", "skincare"],
    },
];

/* ================================
   BLOG PAGE
   ================================ */

export default function BlogPage() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredPosts = blogPosts.filter((post) => {
        const matchesCategory = activeCategory === "all" || post.category.toLowerCase() === activeCategory;
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const featuredPosts = blogPosts.filter((post) => post.featured);

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("vi-VN", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    return (
        <div className="min-h-screen bg-[var(--color-off-white)]">
            {/* Hero Header */}
            <div className="bg-gradient-to-br from-[var(--color-sage)]/10 via-[var(--color-blush)]/10 to-[var(--color-cream)] py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-serif text-4xl sm:text-5xl font-bold text-[var(--color-charcoal)]"
                    >
                        Blog Làm Đẹp
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mt-4 text-lg text-[var(--color-stone)] max-w-xl mx-auto"
                    >
                        Khám phá những bí quyết làm đẹp, xu hướng mới nhất và tips chăm sóc da từ các chuyên gia
                    </motion.p>

                    {/* Search */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-8 max-w-md mx-auto"
                    >
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--color-stone)]" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Tìm kiếm bài viết..."
                                className="w-full pl-12 pr-4 py-3 rounded-full border border-[var(--color-warm-gray)] bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)]"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                {/* Categories */}
                <div className="flex flex-wrap gap-2 mb-10 justify-center">
                    {categories.map((cat) => (
                        <button
                            key={cat.slug}
                            onClick={() => setActiveCategory(cat.slug)}
                            className={cn(
                                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                                activeCategory === cat.slug
                                    ? "bg-[var(--color-sage)] text-white"
                                    : "bg-white text-[var(--color-stone)] hover:bg-[var(--color-soft-gray)]"
                            )}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>

                {/* Featured Posts (only show if no filter/search) */}
                {activeCategory === "all" && !searchQuery && featuredPosts.length > 0 && (
                    <section className="mb-16">
                        <h2 className="font-serif text-2xl font-semibold text-[var(--color-charcoal)] mb-6">
                            Bài viết nổi bật
                        </h2>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {featuredPosts.map((post, index) => (
                                <motion.article
                                    key={post.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="group relative rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-shadow"
                                >
                                    <Link href={`/blog/${post.slug}`} className="block">
                                        <div className="relative aspect-[16/9]">
                                            <Image
                                                src={post.image}
                                                alt={post.title}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                sizes="(max-width: 1024px) 100vw, 50vw"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                            <div className="absolute bottom-4 left-4 right-4 text-white">
                                                <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-sage)] text-xs font-medium mb-2">
                                                    {post.category}
                                                </span>
                                                <h3 className="font-serif text-xl font-semibold line-clamp-2">
                                                    {post.title}
                                                </h3>
                                                <div className="flex items-center gap-4 mt-2 text-sm text-white/80">
                                                    <span className="flex items-center gap-1">
                                                        <Calendar className="h-4 w-4" />
                                                        {formatDate(post.publishedAt)}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="h-4 w-4" />
                                                        {post.readTime} phút đọc
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.article>
                            ))}
                        </div>
                    </section>
                )}

                {/* All Posts */}
                <section>
                    <h2 className="font-serif text-2xl font-semibold text-[var(--color-charcoal)] mb-6">
                        {activeCategory === "all" ? "Tất cả bài viết" : `Danh mục: ${categories.find(c => c.slug === activeCategory)?.name}`}
                    </h2>

                    {filteredPosts.length === 0 ? (
                        <div className="text-center py-16">
                            <p className="text-[var(--color-stone)]">Không tìm thấy bài viết nào.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredPosts.map((post, index) => (
                                <motion.article
                                    key={post.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all"
                                >
                                    <Link href={`/blog/${post.slug}`} className="block">
                                        <div className="relative aspect-[4/3]">
                                            <Image
                                                src={post.image}
                                                alt={post.title}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                            />
                                        </div>
                                        <div className="p-5">
                                            <div className="flex items-center gap-2 mb-3">
                                                <span className="px-2 py-0.5 rounded-full bg-[var(--color-sage)]/10 text-[var(--color-sage)] text-xs font-medium">
                                                    {post.category}
                                                </span>
                                                <span className="text-xs text-[var(--color-stone)]">
                                                    {post.readTime} phút đọc
                                                </span>
                                            </div>
                                            <h3 className="font-serif text-lg font-semibold text-[var(--color-charcoal)] line-clamp-2 group-hover:text-[var(--color-sage)] transition-colors">
                                                {post.title}
                                            </h3>
                                            <p className="mt-2 text-sm text-[var(--color-stone)] line-clamp-2">
                                                {post.excerpt}
                                            </p>
                                            <div className="flex items-center justify-between mt-4">
                                                <div className="flex items-center gap-2">
                                                    <Image
                                                        src={post.author.avatar}
                                                        alt={post.author.name}
                                                        width={24}
                                                        height={24}
                                                        className="rounded-full"
                                                    />
                                                    <span className="text-xs text-[var(--color-stone)]">
                                                        {post.author.name}
                                                    </span>
                                                </div>
                                                <span className="text-xs text-[var(--color-stone)]">
                                                    {formatDate(post.publishedAt)}
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.article>
                            ))}
                        </div>
                    )}
                </section>

                {/* Tags Section */}
                <section className="mt-16 p-6 bg-white rounded-2xl">
                    <h3 className="font-serif text-lg font-semibold text-[var(--color-charcoal)] mb-4 flex items-center gap-2">
                        <Tag className="h-5 w-5" />
                        Tags phổ biến
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {["skincare", "makeup", "tips", "sunscreen", "retinol", "korean beauty", "haircare", "anti-aging"].map((tag) => (
                            <Link
                                key={tag}
                                href={`/blog/tag/${tag}`}
                                className="px-3 py-1.5 rounded-full bg-[var(--color-soft-gray)] text-sm text-[var(--color-stone)] hover:bg-[var(--color-sage)] hover:text-white transition-colors"
                            >
                                #{tag}
                            </Link>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
