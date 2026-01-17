"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import ProductForm, { ProductFormData } from "@/components/admin/ProductForm";
import { getCategories } from "@/lib/actions/categories";
import { getBrands } from "@/lib/actions/brands";

export default function AddProductPage() {
    const router = useRouter();
    const [categories, setCategories] = useState<string[]>([]);
    const [brands, setBrands] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);

    // Fetch categories and brands on mount
    useEffect(() => {
        async function fetchData() {
            const [catData, brandData] = await Promise.all([
                getCategories(),
                getBrands(),
            ]);
            setCategories(catData.map(c => c.name));
            setBrands(brandData.map(b => b.name));
            setLoading(false);
        }
        fetchData();
    }, []);

    const handleSubmit = async (data: ProductFormData, images: string[]) => {
        console.log("Creating new product:", data);
        console.log("Images:", images);

        // Note: ProductForm already calls createProduct server action
        // This handler is now mostly for logging/additional logic
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[var(--color-sage)]"></div>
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
                        Thêm sản phẩm mới
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Điền đầy đủ thông tin sản phẩm
                    </p>
                </div>
            </div>

            <ProductForm
                onSubmit={handleSubmit}
                categories={categories}
                brands={brands}
            />
        </div>
    );
}
