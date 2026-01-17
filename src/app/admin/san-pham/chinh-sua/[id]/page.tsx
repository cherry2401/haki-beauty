"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2 } from "lucide-react";
import ProductForm, { ProductFormData } from "@/components/admin/ProductForm";

/* ================================
   MOCK DATA - Simulates API call
   ================================ */

const mockProducts: Record<string, ProductFormData & { images: string[] }> = {
    "SVC-001": {
        name: "Serum Vitamin C 20% Pure Brightening",
        sku: "SVC-001",
        brand: "The Ordinary",
        category: "Chăm sóc da",
        description: "<p>Serum Vitamin C 20% giúp <strong>làm sáng da</strong>, mờ thâm nám và chống oxy hóa hiệu quả.</p>",
        ingredients: [
            { name: "Vitamin C (Ascorbic Acid) 20%", benefit: "Làm sáng da, mờ thâm" },
            { name: "Hyaluronic Acid", benefit: "Cấp ẩm sâu" },
            { name: "Vitamin E", benefit: "Chống oxy hóa" },
            { name: "Ferulic Acid", benefit: "Tăng hiệu quả Vitamin C" },
        ],
        usageSteps: [
            { title: "Làm sạch da", description: "Rửa mặt sạch với sữa rửa mặt dịu nhẹ, sau đó lau khô." },
            { title: "Dùng toner", description: "Thoa toner để cân bằng độ pH cho da." },
            { title: "Thoa serum", description: "Lấy 3-4 giọt serum, chấm đều lên mặt và massage nhẹ nhàng." },
            { title: "Dưỡng ẩm", description: "Đợi serum thẩm thấu 1-2 phút, sau đó thoa kem dưỡng ẩm." },
        ],
        usageNote: "Chỉ sử dụng vào buổi tối. Nếu dùng ban ngày, BẮT BUỘC phải bôi kem chống nắng SPF50+. Tránh vùng da bị tổn thương.",
        price: 420000,
        salePrice: 350000,
        stock: 45,
        status: "active",
        images: [],
    },
    "KCN-002": {
        name: "Kem Chống Nắng Light Airy SPF50+",
        sku: "KCN-002",
        brand: "Anessa",
        category: "Chống nắng",
        description: "<p>Kem chống nắng <strong>siêu nhẹ</strong>, không gây bết dính, bảo vệ da khỏi tia UVA/UVB.</p>",
        ingredients: [
            { name: "Zinc Oxide", benefit: "Chống nắng vật lý" },
            { name: "Titanium Dioxide", benefit: "Phản xạ tia UV" },
            { name: "Hyaluronic Acid", benefit: "Dưỡng ẩm" },
        ],
        usageSteps: [
            { title: "Chuẩn bị da", description: "Làm sạch và dưỡng ẩm da trước khi thoa chống nắng." },
            { title: "Lấy lượng vừa đủ", description: "Lấy khoảng 2 đốt ngón tay cho toàn bộ khuôn mặt." },
            { title: "Thoa đều", description: "Chấm 5 điểm trên mặt rồi tán đều theo hướng từ trong ra ngoài." },
        ],
        usageNote: "Thoa lại sau mỗi 2-3 giờ khi ra ngoài. Thoa trước khi ra nắng 15-20 phút.",
        price: 650000,
        salePrice: null,
        stock: 23,
        status: "active",
        images: [],
    },
};

async function getProductById(id: string): Promise<(ProductFormData & { images: string[] }) | null> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockProducts[id] || null;
}

/* ================================
   EDIT PRODUCT PAGE
   ================================ */

export default function EditProductPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = use(params);
    const router = useRouter();

    // In a real app, use SWR or React Query for data fetching
    const [product, setProduct] = useState<(ProductFormData & { images: string[] }) | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadProduct() {
            try {
                const data = await getProductById(id);
                if (!data) {
                    setError("Không tìm thấy sản phẩm");
                } else {
                    setProduct(data);
                }
            } catch {
                setError("Lỗi khi tải thông tin sản phẩm");
            } finally {
                setLoading(false);
            }
        }
        loadProduct();
    }, [id]);

    const handleSubmit = async (data: ProductFormData, images: string[]) => {
        console.log("Updating product:", id, data);
        console.log("Images:", images);

        // TODO: Call API to update product
        await new Promise((resolve) => setTimeout(resolve, 1500));

        alert("Sản phẩm đã được cập nhật thành công!");
        router.push("/admin/san-pham");
    };

    // Loading state
    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                    <Loader2 className="w-8 h-8 animate-spin text-[var(--color-sage)] mx-auto mb-3" />
                    <p className="text-gray-500">Đang tải thông tin sản phẩm...</p>
                </div>
            </div>
        );
    }

    // Error state
    if (error || !product) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                    <p className="text-red-500 mb-4">{error || "Không tìm thấy sản phẩm"}</p>
                    <Link
                        href="/admin/san-pham"
                        className="text-[var(--color-sage)] hover:underline"
                    >
                        ← Quay lại danh sách
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 max-w-6xl">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link href="/admin/san-pham" className="p-2 hover:bg-gray-100 rounded-lg">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div className="flex-1">
                    <h1 className="font-serif text-2xl font-semibold text-gray-900">
                        Chỉnh sửa sản phẩm
                    </h1>
                    <p className="text-gray-500 mt-1">
                        {product.name} • <span className="text-xs font-mono">{product.sku}</span>
                    </p>
                </div>
            </div>

            <ProductForm
                defaultValues={product}
                initialImages={product.images}
                onSubmit={handleSubmit}
                isEditing={true}
            />
        </div>
    );
}
