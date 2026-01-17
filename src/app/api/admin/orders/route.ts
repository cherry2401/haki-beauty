import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET: Fetch all orders with pagination
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get("page") || "1");
        const limit = parseInt(searchParams.get("limit") || "20");
        const status = searchParams.get("status");
        const search = searchParams.get("search");

        const skip = (page - 1) * limit;

        // Build where clause
        const where: Record<string, unknown> = {};

        if (status && status !== "all") {
            where.status = status.toUpperCase();
        }

        if (search) {
            where.OR = [
                { code: { contains: search } },
                { fullName: { contains: search } },
                { phone: { contains: search } },
            ];
        }

        // Get orders with items
        const [orders, total] = await Promise.all([
            prisma.order.findMany({
                where,
                include: {
                    items: true,
                },
                orderBy: {
                    createdAt: "desc",
                },
                skip,
                take: limit,
            }),
            prisma.order.count({ where }),
        ]);

        return NextResponse.json({
            success: true,
            orders,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        });
    } catch (error) {
        console.error("Admin orders API error:", error);
        return NextResponse.json(
            { success: false, error: "Internal server error" },
            { status: 500 }
        );
    }
}

// PATCH: Update order status
export async function PATCH(request: Request) {
    try {
        const { id, status } = await request.json();

        if (!id || !status) {
            return NextResponse.json(
                { success: false, error: "Missing id or status" },
                { status: 400 }
            );
        }

        const order = await prisma.order.update({
            where: { id },
            data: { status: status.toUpperCase() },
        });

        return NextResponse.json({
            success: true,
            order,
        });
    } catch (error) {
        console.error("Update order error:", error);
        return NextResponse.json(
            { success: false, error: "Internal server error" },
            { status: 500 }
        );
    }
}
