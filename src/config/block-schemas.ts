/* ================================
   BLOCK SCHEMAS
   Defines the configurable fields for each block type in Admin Builder
   ================================ */

export type FieldType = "text" | "textarea" | "image" | "number" | "switch" | "color" | "select" | "url" | "array";

export interface FieldSchema {
    name: string;
    label: string;
    type: FieldType;
    defaultValue?: string | number | boolean;
    helperText?: string;
    placeholder?: string;
    options?: { value: string; label: string }[];
    itemSchema?: FieldSchema[]; // For array type - defines fields per item
}

export type BlockSchemas = Record<string, FieldSchema[]>;

/* ================================
   DEFAULT SLIDE TEMPLATE
   ================================ */

export const DEFAULT_SLIDE = {
    id: "",
    title: "Slide mới",
    subtitle: "Tiêu đề phụ",
    description: "",
    tag: "",
    image: "",
    heroImage: "",
    bgColor: "from-[#E8DFD6] via-[#F5F0EB] to-[#FDF9F6]",
    ctaText: "Khám phá ngay",
    ctaLink: "/san-pham",
    textColor: "dark" as const,
};

/* ================================
   SCHEMA DEFINITIONS
   ================================ */

export const BLOCK_SCHEMAS: BlockSchemas = {
    /* ===== HERO BANNER (CAROUSEL) ===== */
    HERO_BANNER: [
        {
            name: "slides",
            label: "Danh sách Slide",
            type: "array",
            itemSchema: [
                {
                    name: "title",
                    label: "Tiêu đề lớn",
                    type: "text",
                    placeholder: "Bộ Sưu Tập Mùa Đông",
                },
                {
                    name: "subtitle",
                    label: "Tiêu đề nhỏ",
                    type: "text",
                    placeholder: "DƯỠNG ẨM CHUYÊN SÂU",
                },
                {
                    name: "description",
                    label: "Mô tả",
                    type: "textarea",
                    placeholder: "Mô tả ngắn về slide...",
                },
                {
                    name: "tag",
                    label: "Tag/Badge",
                    type: "text",
                    placeholder: "VD: Mới, Hot, Sale",
                },
                {
                    name: "image",
                    label: "Ảnh nền",
                    type: "image",
                    helperText: "Ảnh nền slide (hiển thị trên mobile)",
                },
                {
                    name: "heroImage",
                    label: "Ảnh sản phẩm nổi (PNG)",
                    type: "image",
                    helperText: "Ảnh tách nền hiển thị bên phải (desktop)",
                },
                {
                    name: "ctaText",
                    label: "Chữ nút",
                    type: "text",
                    defaultValue: "Khám phá ngay",
                },
                {
                    name: "ctaLink",
                    label: "Link nút",
                    type: "url",
                    placeholder: "/bo-suu-tap/mua-dong",
                },
            ],
        },
        {
            name: "autoPlayInterval",
            label: "Tốc độ chuyển slide (ms)",
            type: "number",
            defaultValue: 5000,
        },
        {
            name: "autoplay",
            label: "Tự động chuyển",
            type: "switch",
            defaultValue: true,
        },
    ],

    /* ===== SERVICE FEATURES ===== */
    SERVICE_FEATURES: [
        {
            name: "features",
            label: "Danh sách tính năng",
            type: "textarea",
            helperText: "Mỗi tính năng 1 dòng, format: icon|title|description",
        },
    ],

    /* ===== FEATURED PRODUCTS ===== */
    FEATURED_PRODUCTS: [
        {
            name: "title",
            label: "Tiêu đề",
            type: "text",
            defaultValue: "Nổi bật nhất",
        },
        {
            name: "subtitle",
            label: "Tiêu đề phụ",
            type: "text",
            defaultValue: "Sản phẩm",
        },
        {
            name: "viewAllLink",
            label: "Link xem tất cả",
            type: "url",
            defaultValue: "/san-pham",
        },
    ],

    /* ===== PROMOTIONAL PRODUCTS ===== */
    PROMOTIONAL_PRODUCTS: [
        {
            name: "title",
            label: "Tiêu đề",
            type: "text",
            defaultValue: "Ưu đãi đặc biệt",
        },
    ],

    /* ===== BRAND CAROUSEL ===== */
    BRAND_CAROUSEL: [
        {
            name: "title",
            label: "Tiêu đề",
            type: "text",
            defaultValue: "Thương hiệu đối tác",
        },
    ],

    /* ===== PROMO BANNER ===== */
    PROMO_BANNER: [
        {
            name: "title",
            label: "Tiêu đề",
            type: "text",
            defaultValue: "Ưu đãi tháng này",
        },
        {
            name: "backgroundImage",
            label: "Ảnh nền",
            type: "image",
        },
        {
            name: "ctaText",
            label: "Chữ nút",
            type: "text",
            defaultValue: "Xem tất cả ưu đãi",
        },
        {
            name: "ctaLink",
            label: "Link",
            type: "url",
        },
    ],

    /* ===== CATEGORY GRID ===== */
    CATEGORY_GRID: [
        {
            name: "title",
            label: "Tiêu đề",
            type: "text",
            defaultValue: "Khám phá theo nhu cầu",
        },
        {
            name: "subtitle",
            label: "Tiêu đề phụ",
            type: "text",
            defaultValue: "Danh mục",
        },
    ],

    /* ===== FLASH SALE ===== */
    FLASH_SALE: [
        {
            name: "title",
            label: "Tiêu đề",
            type: "text",
            defaultValue: "Flash Sale 🔥",
        },
        {
            name: "endTime",
            label: "Thời gian kết thúc",
            type: "text",
            helperText: "Format: YYYY-MM-DDTHH:mm:ss",
        },
    ],

    /* ===== TEXT BLOCK ===== */
    TEXT_BLOCK: [
        {
            name: "content",
            label: "Nội dung",
            type: "textarea",
            defaultValue: "Nhập nội dung thông báo...",
        },
        {
            name: "backgroundColor",
            label: "Màu nền",
            type: "color",
            defaultValue: "#FEF3C7",
        },
        {
            name: "textColor",
            label: "Màu chữ",
            type: "color",
            defaultValue: "#92400E",
        },
    ],

    /* ===== PRODUCT LIST ===== */
    PRODUCT_LIST: [
        {
            name: "title",
            label: "Tiêu đề",
            type: "text",
            defaultValue: "Sản phẩm nổi bật",
        },
        {
            name: "layout",
            label: "Kiểu hiển thị",
            type: "select",
            defaultValue: "slider",
            options: [
                { value: "slider", label: "Slider" },
                { value: "grid", label: "Grid" },
            ],
        },
        {
            name: "limit",
            label: "Số lượng sản phẩm",
            type: "number",
            defaultValue: 8,
        },
    ],
};

/* ================================
   HELPER: Get schema for block type
   ================================ */

export function getBlockSchema(blockType: string): FieldSchema[] {
    return BLOCK_SCHEMAS[blockType] || [];
}
