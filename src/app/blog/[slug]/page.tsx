"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowLeft, Facebook, Twitter, Share2, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

/* ================================
   MOCK DATA
   ================================ */

const blogPosts: Record<string, {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    image: string;
    category: string;
    author: { name: string; avatar: string; bio: string };
    publishedAt: string;
    readTime: number;
    tags: string[];
}> = {
    "10-buoc-skincare-co-ban": {
        id: "1",
        slug: "10-buoc-skincare-co-ban",
        title: "10 Bước Skincare Cơ Bản Cho Làn Da Hoàn Hảo",
        excerpt: "Khám phá quy trình skincare 10 bước nổi tiếng từ Hàn Quốc giúp bạn có làn da căng mịn, rạng rỡ mỗi ngày.",
        content: `
## Giới thiệu

Quy trình skincare 10 bước của Hàn Quốc đã trở thành một trong những phương pháp chăm sóc da phổ biến nhất trên thế giới. Bài viết này sẽ hướng dẫn bạn từng bước để có làn da hoàn hảo.

## Bước 1: Tẩy trang dầu (Oil Cleanser)

Bước đầu tiên và quan trọng nhất là tẩy trang. Sử dụng dầu tẩy trang để loại bỏ makeup, kem chống nắng và bụi bẩn tích tụ trong ngày.

**Lưu ý:** Massage nhẹ nhàng 1-2 phút để dầu hòa tan hết makeup.

## Bước 2: Sữa rửa mặt (Water-based Cleanser)

Sau khi tẩy trang bằng dầu, sử dụng sữa rửa mặt để làm sạch sâu. Đây là phương pháp "double cleansing" giúp da sạch hoàn toàn.

## Bước 3: Tẩy tế bào chết (Exfoliator)

Tẩy da chết 2-3 lần/tuần để loại bỏ tế bào chết và kích thích tái tạo da. Có thể dùng AHA/BHA hoặc scrub vật lý tùy loại da.

## Bước 4: Toner

Toner giúp cân bằng pH da và chuẩn bị cho các bước dưỡng tiếp theo. Chọn toner không cồn để tránh làm khô da.

## Bước 5: Essence

Essence là sản phẩm đặc trưng của Korean skincare, giúp cấp ẩm và làm mềm da. Vỗ nhẹ để essence thẩm thấu.

## Bước 6: Serum/Ampoule

Đây là bước tập trung điều trị các vấn đề da như: nám, mụn, lão hóa. Chọn serum phù hợp với mục tiêu của bạn.

## Bước 7: Sheet Mask

Đắp mặt nạ giấy 2-3 lần/tuần để cấp ẩm chuyên sâu. Thời gian đắp từ 15-20 phút.

## Bước 8: Eye Cream

Vùng da quanh mắt mỏng và nhạy cảm, cần dưỡng riêng với kem mắt chuyên dụng.

## Bước 9: Moisturizer

Kem dưỡng ẩm giúp khóa tất cả dưỡng chất và bảo vệ da. Chọn loại phù hợp: gel cho da dầu, cream cho da khô.

## Bước 10: Kem chống nắng

Bước cuối cùng và cực kỳ quan trọng! Luôn dùng kem chống nắng SPF 30+ vào ban ngày để bảo vệ da khỏi tia UV.

## Kết luận

Không cần áp dụng đủ 10 bước mỗi ngày. Hãy lắng nghe làn da và điều chỉnh quy trình phù hợp. Quan trọng nhất là sự kiên trì!
        `,
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=1200&h=600&fit=crop",
        category: "Skincare",
        author: {
            name: "Minh Anh",
            avatar: "https://i.pravatar.cc/100?img=1",
            bio: "Beauty Editor với 5 năm kinh nghiệm trong ngành mỹ phẩm",
        },
        publishedAt: "2026-01-10",
        readTime: 8,
        tags: ["skincare", "korean beauty", "routine"],
    },
};

const relatedPosts = [
    { slug: "cach-chon-kem-chong-nang", title: "Cách Chọn Kem Chống Nắng Phù Hợp", image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=300&fit=crop" },
    { slug: "retinol-cho-nguoi-moi-bat-dau", title: "Retinol Cho Người Mới Bắt Đầu", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=300&fit=crop" },
    { slug: "5-sai-lam-khi-tay-trang", title: "5 Sai Lầm Phổ Biến Khi Tẩy Trang", image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&h=300&fit=crop" },
];

/* ================================
   BLOG DETAIL PAGE
   ================================ */

export default function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const post = blogPosts[slug] || blogPosts["10-buoc-skincare-co-ban"];

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("vi-VN", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    return (
        <div className="min-h-screen bg-[var(--color-off-white)]">
            {/* Breadcrumb */}
            <nav className="bg-white border-b border-[var(--color-warm-gray)]">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-3">
                    <ol className="flex items-center gap-2 text-sm">
                        <li><Link href="/" className="text-[var(--color-stone)] hover:text-[var(--color-charcoal)]">Trang chủ</Link></li>
                        <ChevronRight className="h-4 w-4 text-[var(--color-stone)]" />
                        <li><Link href="/blog" className="text-[var(--color-stone)] hover:text-[var(--color-charcoal)]">Blog</Link></li>
                        <ChevronRight className="h-4 w-4 text-[var(--color-stone)]" />
                        <li className="text-[var(--color-charcoal)] font-medium line-clamp-1">{post.title}</li>
                    </ol>
                </div>
            </nav>

            <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
                {/* Back Link */}
                <Link href="/blog" className="inline-flex items-center gap-2 text-[var(--color-sage)] hover:underline mb-6">
                    <ArrowLeft className="h-4 w-4" />
                    Quay lại Blog
                </Link>

                {/* Header */}
                <motion.header
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-sage)]/10 text-[var(--color-sage)] text-sm font-medium mb-4">
                        {post.category}
                    </span>
                    <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--color-charcoal)] leading-tight">
                        {post.title}
                    </h1>
                    <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-[var(--color-stone)]">
                        <div className="flex items-center gap-2">
                            <Image
                                src={post.author.avatar}
                                alt={post.author.name}
                                width={32}
                                height={32}
                                className="rounded-full"
                            />
                            <span>{post.author.name}</span>
                        </div>
                        <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {formatDate(post.publishedAt)}
                        </span>
                        <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {post.readTime} phút đọc
                        </span>
                    </div>
                </motion.header>

                {/* Featured Image */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="relative aspect-[2/1] rounded-2xl overflow-hidden mb-8"
                >
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 800px"
                        priority
                    />
                </motion.div>

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-[var(--color-charcoal)] prose-p:text-[var(--color-stone)] prose-strong:text-[var(--color-charcoal)] prose-a:text-[var(--color-sage)]"
                    dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, "<br>").replace(/## /g, "<h2>").replace(/<h2>/g, "</p><h2>").replace(/<\/h2>/g, "</h2><p>").replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") }}
                />

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-[var(--color-warm-gray)]">
                    {post.tags.map((tag) => (
                        <Link
                            key={tag}
                            href={`/blog/tag/${tag}`}
                            className="px-3 py-1 rounded-full bg-[var(--color-soft-gray)] text-sm text-[var(--color-stone)] hover:bg-[var(--color-sage)] hover:text-white transition-colors"
                        >
                            #{tag}
                        </Link>
                    ))}
                </div>

                {/* Share */}
                <div className="flex items-center gap-4 mt-8 p-4 bg-white rounded-xl">
                    <span className="text-sm font-medium text-[var(--color-charcoal)]">Chia sẻ:</span>
                    <button className="p-2 rounded-full hover:bg-[var(--color-soft-gray)] text-[#1877F2] transition-colors">
                        <Facebook className="h-5 w-5" />
                    </button>
                    <button className="p-2 rounded-full hover:bg-[var(--color-soft-gray)] text-[#1DA1F2] transition-colors">
                        <Twitter className="h-5 w-5" />
                    </button>
                    <button className="p-2 rounded-full hover:bg-[var(--color-soft-gray)] text-[var(--color-stone)] transition-colors">
                        <Share2 className="h-5 w-5" />
                    </button>
                </div>

                {/* Author Box */}
                <div className="mt-8 p-6 bg-white rounded-2xl flex gap-4">
                    <Image
                        src={post.author.avatar}
                        alt={post.author.name}
                        width={64}
                        height={64}
                        className="rounded-full"
                    />
                    <div>
                        <p className="font-semibold text-[var(--color-charcoal)]">{post.author.name}</p>
                        <p className="text-sm text-[var(--color-stone)] mt-1">{post.author.bio}</p>
                    </div>
                </div>
            </article>

            {/* Related Posts */}
            <section className="bg-white py-12 mt-8">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <h2 className="font-serif text-2xl font-semibold text-[var(--color-charcoal)] mb-6">
                        Bài viết liên quan
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {relatedPosts.map((related) => (
                            <Link
                                key={related.slug}
                                href={`/blog/${related.slug}`}
                                className="group rounded-xl overflow-hidden bg-[var(--color-soft-gray)]"
                            >
                                <div className="relative aspect-video">
                                    <Image
                                        src={related.image}
                                        alt={related.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform"
                                        sizes="(max-width: 640px) 100vw, 33vw"
                                    />
                                </div>
                                <p className="p-3 font-medium text-sm text-[var(--color-charcoal)] line-clamp-2 group-hover:text-[var(--color-sage)] transition-colors">
                                    {related.title}
                                </p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
