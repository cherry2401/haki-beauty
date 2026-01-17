"use server";

import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";

/**
 * Update order status
 */
export async function updateOrderStatus(orderId: string, status: string) {
    try {
        const validStatuses = ["PENDING", "CONFIRMED", "SHIPPING", "COMPLETED", "CANCELLED"];

        if (!validStatuses.includes(status.toUpperCase())) {
            return { success: false, error: "Invalid status" };
        }

        const order = await prisma.order.update({
            where: { id: orderId },
            data: { status: status.toUpperCase() },
        });

        // Revalidate admin orders page
        revalidatePath("/admin/don-hang");

        return { success: true, order };
    } catch (error) {
        console.error("Update order status error:", error);
        return { success: false, error: "Failed to update order status" };
    }
}
