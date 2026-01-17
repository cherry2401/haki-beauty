"use client";

/* ================================
   SERVICE FEATURES BAR
   Displays 4 feature cards (Free Shipping, Returns, Membership, Authentic)
   ================================ */

interface ServiceFeature {
    icon: React.ReactNode;
    title: string;
    description: string;
}

interface ServiceFeaturesBarProps {
    features?: ServiceFeature[];
}

const defaultFeatures: ServiceFeature[] = [
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-8 md:w-8 text-[var(--color-sage)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0-4-4m4 4-4 4m-8 6H4m0 0 4 4m-4-4 4-4" />
            </svg>
        ),
        title: "Giao hàng nhanh, miễn phí",
        description: "Đơn hàng từ 500K được giao hàng miễn phí",
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-8 md:w-8 text-[var(--color-sage)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
        title: "Trả hàng, Bảo hành",
        description: "Liên hệ hotline để được hỗ trợ sớm nhất",
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-8 md:w-8 text-[var(--color-sage)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
        title: "Thành viên",
        description: "Giảm 10% cho đơn hàng đầu tiên",
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-8 md:w-8 text-[var(--color-sage)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        title: "Chính hãng",
        description: "Sản phẩm chính hãng 100%",
    },
];

export default function ServiceFeaturesBar({ features = defaultFeatures }: ServiceFeaturesBarProps) {
    return (
        <section className="py-2 md:py-6 bg-white">
            <div className="mx-auto max-w-7xl px-0 md:px-4 lg:px-8">
                {/* Mobile: Horizontal Scroll | Desktop: Grid */}
                <div className="
                    flex overflow-x-auto gap-3 px-4 pb-2 snap-x snap-mandatory scrollbar-hide
                    md:grid md:grid-cols-4 md:gap-8 md:overflow-visible md:px-0 md:pb-0
                ">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="flex-shrink-0 w-[70%] md:w-auto snap-start flex flex-col items-center text-center bg-[var(--color-cream)]/30 md:bg-transparent rounded-2xl p-5 md:p-0"
                        >
                            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[var(--color-blush)]/40 flex items-center justify-center mb-3">
                                {feature.icon}
                            </div>
                            <h3 className="font-semibold text-[var(--color-charcoal)] text-sm md:text-base">
                                {feature.title}
                            </h3>
                            <p className="text-xs text-[var(--color-stone)] mt-1 line-clamp-2">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
