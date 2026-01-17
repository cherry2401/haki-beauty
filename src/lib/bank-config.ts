/* ================================
   BANK CONFIGURATION FOR VIETQR
   ================================ */

export const BANK_CONFIG = {
    /** Mã ngân hàng theo chuẩn VietQR (VD: MB, VCB, TCB, ACB...) */
    BANK_ID: "MB",

    /** Số tài khoản thụ hưởng */
    ACCOUNT_NO: "0987952074",

    /** Tên chủ tài khoản (viết hoa không dấu) */
    ACCOUNT_NAME: "NGUYEN VAN VU",

    /** Template hiển thị: compact, print, qr_only */
    TEMPLATE: "compact" as const,
};

/**
 * Tạo URL ảnh VietQR
 * @param amount - Số tiền cần thanh toán
 * @param addInfo - Nội dung chuyển khoản (thường là mã đơn hàng)
 * @returns URL ảnh QR code
 */
export function generateVietQRUrl(amount: number, addInfo: string): string {
    const { BANK_ID, ACCOUNT_NO, TEMPLATE } = BANK_CONFIG;
    const encodedInfo = encodeURIComponent(addInfo);

    return `https://img.vietqr.io/image/${BANK_ID}-${ACCOUNT_NO}-${TEMPLATE}.png?amount=${amount}&addInfo=${encodedInfo}`;
}
