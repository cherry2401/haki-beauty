"use server";

import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

/* ================================
   GET ADDRESSES
   ================================ */

export async function getAddresses() {
    try {
        const session = await auth();
        if (!session?.user?.id) return [];

        return await prisma.address.findMany({
            where: {
                userId: session.user.id,
            },
            orderBy: [
                { isDefault: "desc" }, // Default address first
                { createdAt: "desc" },
            ],
        });
    } catch (error) {
        console.error("Error getting addresses:", error);
        return [];
    }
}

/* ================================
   ADD ADDRESS
   ================================ */

export async function addAddress(data: {
    fullName: string;
    phone: string;
    province: string;
    district: string;
    ward: string;
    specificAddress: string;
    isDefault?: boolean;
}) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return { error: "Unauthorized" };
        }

        const userId = session.user.id;

        // Check if user has any address
        const count = await prisma.address.count({
            where: { userId },
        });

        const isFirstAddress = count === 0;
        const shouldBeDefault = isFirstAddress || data.isDefault;

        if (shouldBeDefault) {
            // Transaction: Unset other defaults -> Create new default
            await prisma.$transaction([
                prisma.address.updateMany({
                    where: { userId, isDefault: true },
                    data: { isDefault: false },
                }),
                prisma.address.create({
                    data: {
                        ...data,
                        userId,
                        isDefault: true,
                    },
                }),
            ]);
        } else {
            // Create normal address
            await prisma.address.create({
                data: {
                    ...data,
                    userId,
                    isDefault: false,
                },
            });
        }

        revalidatePath("/tai-khoan/dia-chi");
        return { success: true };
    } catch (error) {
        console.error("Error adding address:", error);
        return { error: "Internal Server Error" };
    }
}

/* ================================
   UPDATE ADDRESS
   ================================ */

export async function updateAddress(
    id: string,
    data: {
        fullName: string;
        phone: string;
        province: string;
        district: string;
        ward: string;
        specificAddress: string;
        isDefault?: boolean;
    }
) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return { error: "Unauthorized" };
        }

        const userId = session.user.id;

        if (data.isDefault) {
            await prisma.$transaction([
                prisma.address.updateMany({
                    where: { userId, isDefault: true },
                    data: { isDefault: false },
                }),
                prisma.address.update({
                    where: { id, userId },
                    data: {
                        ...data,
                        isDefault: true,
                    },
                }),
            ]);
        } else {
            // Basic update
            // Ensure we don't unset the only default address inadvertently 
            // (though UI typically handles this by forcing at least one default or disabling checkbox)
            // For now, allow simple update.
            await prisma.address.update({
                where: { id, userId },
                data: {
                    ...data,
                    isDefault: false,
                },
            });
        }

        revalidatePath("/tai-khoan/dia-chi");
        return { success: true };
    } catch (error) {
        console.error("Error updating address:", error);
        return { error: "Internal Server Error" };
    }
}

/* ================================
   DELETE ADDRESS
   ================================ */

export async function deleteAddress(id: string) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return { error: "Unauthorized" };
        }

        const userId = session.user.id;

        await prisma.address.delete({
            where: { id, userId },
        });

        revalidatePath("/tai-khoan/dia-chi");
        return { success: true };
    } catch (error) {
        console.error("Error deleting address:", error);
        return { error: "Internal Server Error" };
    }
}

/* ================================
   SET DEFAULT ADDRESS
   ================================ */

export async function setDefaultAddress(id: string) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return { error: "Unauthorized" };
        }

        const userId = session.user.id;

        await prisma.$transaction([
            prisma.address.updateMany({
                where: { userId, isDefault: true },
                data: { isDefault: false },
            }),
            prisma.address.update({
                where: { id, userId },
                data: { isDefault: true },
            }),
        ]);

        revalidatePath("/tai-khoan/dia-chi");
        return { success: true };
    } catch (error) {
        console.error("Error setting default address:", error);
        return { error: "Internal Server Error" };
    }
}
