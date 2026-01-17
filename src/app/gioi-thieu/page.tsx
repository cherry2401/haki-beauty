"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Heart, Shield, Truck, Award, Users, Star } from "lucide-react";
import { cn } from "@/lib/cn";

/* ================================
   ABOUT PAGE
   ================================ */

const values = [
    {
        icon: Heart,
        title: "Chất lượng hàng đầu",
        description: "Cam kết 100% sản phẩm chính hãng từ các thương hiệu uy tín hàng đầu thế giới.",
    },
    {
        icon: Shield,
        title: "An toàn tuyệt đối",
        description: "Tất cả sản phẩm đều được kiểm định chất lượng và có nguồn gốc rõ ràng.",
    },
    {
        icon: Truck,
        title: "Giao hàng nhanh chóng",
        description: "Vận chuyển toàn quốc với thời gian giao hàng nhanh nhất có thể.",
    },
    {
        icon: Award,
        title: "Đổi trả dễ dàng",
        description: "Chính sách đổi trả linh hoạt trong vòng 7 ngày nếu sản phẩm có vấn đề.",
    },
];

const stats = [
    { number: "50K+", label: "Khách hàng hài lòng" },
    { number: "200+", label: "Thương hiệu đối tác" },
    { number: "10K+", label: "Sản phẩm đa dạng" },
    { number: "99%", label: "Phản hồi tích cực" },
];

const team = [
    { name: "Nguyễn Minh Anh", role: "Founder & CEO", image: "https://i.pravatar.cc/300?img=1" },
    { name: "Trần Thu Hà", role: "Beauty Director", image: "https://i.pravatar.cc/300?img=5" },
    { name: "Lê Hoàng Nam", role: "Marketing Manager", image: "https://i.pravatar.cc/300?img=12" },
];

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-[var(--color-off-white)]">
            {/* Breadcrumb */}
            <nav className="bg-white border-b border-[var(--color-warm-gray)]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
                    <ol className="flex items-center gap-2 text-sm">
                        <li><Link href="/" className="text-[var(--color-stone)] hover:text-[var(--color-charcoal)]">Trang chủ</Link></li>
                        <ChevronRight className="h-4 w-4 text-[var(--color-stone)]" />
                        <li className="text-[var(--color-charcoal)] font-medium">Giới thiệu</li>
                    </ol>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative py-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-sage)]/5 via-transparent to-[var(--color-blush)]/10" />
                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-sage)]/10 text-[var(--color-sage)] text-sm font-medium mb-4">
                                <Star className="h-4 w-4" />
                                Về chúng tôi
                            </span>
                            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[var(--color-charcoal)] leading-tight">
                                HaKi Beauty - Nâng tầm vẻ đẹp Việt
                            </h1>
                            <p className="mt-6 text-lg text-[var(--color-stone)] leading-relaxed">
                                Được thành lập với sứ mệnh mang đến những sản phẩm làm đẹp chất lượng cao, HaKi Beauty tự hào là cầu nối giữa các thương hiệu mỹ phẩm hàng đầu thế giới và người tiêu dùng Việt Nam.
                            </p>
                            <p className="mt-4 text-lg text-[var(--color-stone)] leading-relaxed">
                                Chúng tôi tin rằng mỗi người đều xứng đáng được chăm sóc với những sản phẩm tốt nhất. Đó là lý do chúng tôi cam kết mang đến trải nghiệm mua sắm an toàn, tiện lợi và đáng tin cậy.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="relative"
                        >
                            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[var(--color-sage)]/20 to-[var(--color-blush)]/20 blur-2xl" />
                            <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
                                <Image
                                    src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&h=600&fit=crop"
                                    alt="HaKi Beauty Team"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-12 bg-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center"
                            >
                                <p className="text-3xl sm:text-4xl font-bold text-[var(--color-sage)]">{stat.number}</p>
                                <p className="mt-2 text-[var(--color-stone)]">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="font-serif text-3xl font-bold text-[var(--color-charcoal)]">
                            Giá trị cốt lõi
                        </h2>
                        <p className="mt-4 text-[var(--color-stone)] max-w-2xl mx-auto">
                            Những giá trị mà chúng tôi luôn theo đuổi và cam kết mang đến cho khách hàng
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow"
                            >
                                <div className="w-12 h-12 rounded-full bg-[var(--color-sage)]/10 flex items-center justify-center mb-4">
                                    <value.icon className="h-6 w-6 text-[var(--color-sage)]" />
                                </div>
                                <h3 className="font-serif text-lg font-semibold text-[var(--color-charcoal)]">
                                    {value.title}
                                </h3>
                                <p className="mt-2 text-sm text-[var(--color-stone)]">
                                    {value.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-16 bg-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="font-serif text-3xl font-bold text-[var(--color-charcoal)]">
                            Đội ngũ của chúng tôi
                        </h2>
                        <p className="mt-4 text-[var(--color-stone)]">
                            Những người tận tâm đứng sau HaKi Beauty
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        {team.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center group"
                            >
                                <div className="relative w-40 h-40 mx-auto rounded-full overflow-hidden mb-4">
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform"
                                        sizes="160px"
                                    />
                                </div>
                                <h3 className="font-semibold text-[var(--color-charcoal)]">{member.name}</h3>
                                <p className="text-sm text-[var(--color-stone)]">{member.role}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-gradient-to-br from-[var(--color-sage)] to-[var(--color-charcoal)]">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <Users className="h-12 w-12 text-white/80 mx-auto mb-4" />
                        <h2 className="font-serif text-3xl font-bold text-white mb-4">
                            Tham gia cùng chúng tôi
                        </h2>
                        <p className="text-white/80 mb-8">
                            Khám phá bộ sưu tập mỹ phẩm đa dạng và bắt đầu hành trình làm đẹp của bạn ngay hôm nay!
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link
                                href="/san-pham"
                                className="px-8 py-3 rounded-full bg-white text-[var(--color-charcoal)] font-semibold hover:bg-[var(--color-cream)] transition-colors"
                            >
                                Khám phá sản phẩm
                            </Link>
                            <Link
                                href="/lien-he"
                                className="px-8 py-3 rounded-full border-2 border-white text-white font-semibold hover:bg-white/10 transition-colors"
                            >
                                Liên hệ với chúng tôi
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
