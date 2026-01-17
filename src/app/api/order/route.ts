import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/auth";

/* ================================
   ORDER API ROUTE
   1. Save order to database
   2. Send notification to Telegram
   ================================ */

interface OrderItemInput {
    name: string;
    brand?: string;
    price: number;
    quantity: number;
    productId?: string;
    variantId?: string;
    image?: string;
}

interface OrderRequest {
    customer: {
        fullName: string;
        phone: string;
        email?: string;
        address: string;
        province: string;
        district: string;
        ward: string;
        note?: string;
    };
    items: OrderItemInput[];
    subtotal: number;
    shippingFee: number;
    discount: number;
    total: number;
    paymentMethod: string;
    discountCode?: string;
}

// Generate unique order code
function generateOrderCode(): string {
    const now = new Date();
    const year = now.getFullYear().toString().slice(-2);
    const month = (now.getMonth() + 1).toString().padStart(2, "0");
    const day = now.getDate().toString().padStart(2, "0");
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, "0");
    return `HB-${year}${month}${day}${random}`;
}

// Format price to Vietnamese currency
function formatPrice(price: number): string {
    return new Intl.NumberFormat("vi-VN").format(price) + "đ";
}

// Build Telegram message
function buildTelegramMessage(order: OrderRequest, orderCode: string): string {
    const itemsList = order.items
        .map(
            (item) =>
                `  • ${item.name} (x${item.quantity}) - ${formatPrice(item.price * item.quantity)}`
        )
        .join("\n");

    const fullAddress = [
        order.customer.address,
        order.customer.ward,
        order.customer.district,
        order.customer.province,
    ]
        .filter(Boolean)
        .join(", ");

    const paymentMethodText =
        {
            cod: "💵 Thanh toán khi nhận hàng",
            bank: "🏦 Chuyển khoản ngân hàng",
            momo: "📱 Ví MoMo",
            vnpay: "💳 VNPay",
        }[order.paymentMethod] || order.paymentMethod;

    let message = `🔥 <b>ĐƠN HÀNG MỚI!</b> #${orderCode}
━━━━━━━━━━━━━━━━━━
👤 <b>Khách:</b> ${order.customer.fullName}
📞 <b>SĐT:</b> ${order.customer.phone}
📧 <b>Email:</b> ${order.customer.email || "N/A"}
📍 <b>Địa chỉ:</b> ${fullAddress}
${order.customer.note ? `📝 <b>Ghi chú:</b> ${order.customer.note}` : ""}
━━━━━━━━━━━━━━━━━━
🛒 <b>Sản phẩm:</b>
${itemsList}
━━━━━━━━━━━━━━━━━━
💵 Tạm tính: ${formatPrice(order.subtotal)}
🚚 Phí ship: ${order.shippingFee === 0 ? "Miễn phí" : formatPrice(order.shippingFee)}`;

    if (order.discount > 0) {
        message += `\n🎁 Giảm giá${order.discountCode ? ` (${order.discountCode})` : ""}: -${formatPrice(order.discount)}`;
    }

    message += `
━━━━━━━━━━━━━━━━━━
💰 <b>TỔNG TIỀN: ${formatPrice(order.total)}</b>
💳 <b>Thanh toán:</b> ${paymentMethodText}`;

    return message;
}

// Send Telegram notification
async function sendTelegramNotification(message: string): Promise<boolean> {
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
        console.error("Missing Telegram credentials in environment variables");
        return false;
    }

    try {
        const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;
        const response = await fetch(telegramUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                chat_id: chatId,
                text: message,
                parse_mode: "HTML",
            }),
        });

        if (!response.ok) {
            const result = await response.json();
            console.error("Telegram API error:", result);
            return false;
        }

        return true;
    } catch (error) {
        console.error("Telegram send error:", error);
        return false;
    }
}

export async function POST(request: NextRequest) {
    try {
        const session = await auth();
        const orderData: OrderRequest = await request.json();

        // Generate order code
        const orderCode = generateOrderCode();

        // Save order to database
        const order = await prisma.order.create({
            data: {
                code: orderCode,
                fullName: orderData.customer.fullName,
                phone: orderData.customer.phone,
                email: orderData.customer.email,
                address: orderData.customer.address,
                ward: orderData.customer.ward,
                district: orderData.customer.district,
                province: orderData.customer.province,
                note: orderData.customer.note,
                subtotal: orderData.subtotal,
                shippingFee: orderData.shippingFee,
                discount: orderData.discount,
                total: orderData.total,
                discountCode: orderData.discountCode,
                paymentMethod: orderData.paymentMethod,
                status: "PENDING",
                userId: session?.user?.id,
                items: {
                    create: orderData.items.map((item) => ({
                        productId: item.productId,
                        variantId: item.variantId,
                        name: item.name,
                        brand: item.brand,
                        price: item.price,
                        quantity: item.quantity,
                        image: item.image,
                    })),
                },
            },
            include: {
                items: true,
            },
        });

        // Send Telegram notification (don't block response)
        const message = buildTelegramMessage(orderData, orderCode);
        sendTelegramNotification(message).catch((err) =>
            console.error("Telegram notification failed:", err)
        );

        return NextResponse.json({
            success: true,
            message: "Order created successfully",
            orderId: order.id,
            orderCode: order.code,
        });
    } catch (error) {
        console.error("Order API error:", error);
        return NextResponse.json(
            { success: false, error: "Internal server error" },
            { status: 500 }
        );
    }
}

// GET: Get order by ID or code
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get("id");
        const code = searchParams.get("code");

        if (!id && !code) {
            return NextResponse.json(
                { success: false, error: "Missing id or code parameter" },
                { status: 400 }
            );
        }

        const order = await prisma.order.findFirst({
            where: id ? { id } : { code: code! },
            include: {
                items: true,
            },
        });

        if (!order) {
            return NextResponse.json(
                { success: false, error: "Order not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            order,
        });
    } catch (error) {
        console.error("GET Order error:", error);
        return NextResponse.json(
            { success: false, error: "Internal server error" },
            { status: 500 }
        );
    }
}
