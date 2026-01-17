"use server";

import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

/* ================================
   TOGGLE WISHLIST
   ================================ */

export async function toggleWishlist(productId: string) {
    try {
        const session = await auth();

        if (!session?.user?.id) {
            return { isLiked: false, error: "Unauthorized" };
        }

        const userId = session.user.id;

        // Check if exists
        const existing = await prisma.wishlist.findUnique({
            where: {
                userId_productId: {
                    userId,
                    productId,
                },
            },
        });

        if (existing) {
            // Unlike
            await prisma.wishlist.delete({
                where: {
                    id: existing.id,
                },
            });
            revalidatePath("/tai-khoan/yeu-thich");
            return { isLiked: false };
        } else {
            // Like
            await prisma.wishlist.create({
                data: {
                    userId,
                    productId,
                },
            });
            revalidatePath("/tai-khoan/yeu-thich");
            return { isLiked: true };
        }
    } catch (error) {
        console.error("Error toggling wishlist:", error);
        return { isLiked: false, error: "Internal Server Error" };
    }
}

/* ================================
   GET USER WISHLIST IDS
   ================================ */

export async function getWishlistIds() {
    try {
        const session = await auth();
        if (!session?.user?.id) return [];

        const wishlist = await prisma.wishlist.findMany({
            where: {
                userId: session.user.id,
            },
            select: {
                productId: true,
            },
        });

        return wishlist.map((item) => item.productId);
    } catch (error) {
        console.error("Error getting wishlist IDs:", error);
        return [];
    }
}

/* ================================
   GET USER WISHLIST ITEMS
   ================================ */

import { getProductByIds } from "@/lib/actions/products";

export async function getUserWishlist() {
    try {
        const session = await auth();
        if (!session?.user?.id) return [];

        const wishlistItems = await prisma.wishlist.findMany({
            where: {
                userId: session.user.id,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });

        if (wishlistItems.length === 0) return [];

        const productIds = wishlistItems.map((item) => item.productId);
        const products = await getProductByIds(productIds);

        // Map items to preserve order or add addedAt date if needed
        // For now just return the products
        return products;
    } catch (error) {
        console.error("Error getting wishlist:", error);
        return [];
    }
}
