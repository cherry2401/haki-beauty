import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import OrderListClient from "@/components/account/OrderListClient";

export default async function OrderHistoryPage() {
    const session = await auth();

    if (!session?.user) {
        redirect("/tai-khoan");
    }

    const orders = await prisma.order.findMany({
        where: {
            userId: session.user.id,
        },
        orderBy: {
            createdAt: "desc",
        },
        include: {
            items: {
                select: {
                    id: true,
                    name: true,
                }
            }
        }
    });

    return <OrderListClient orders={orders} />;
}
