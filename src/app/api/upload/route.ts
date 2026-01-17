import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { existsSync } from "fs";

/* ================================
   UPLOAD API ROUTE
   Handles image uploads for carousel slides and other content
   ================================ */

// Upload directory
const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

// Allowed image types
const ALLOWED_TYPES = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/gif",
    "image/webp",
];

// Max file size (5MB)
const MAX_SIZE = 5 * 1024 * 1024;

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const file = formData.get("file") as File | null;
        const folder = (formData.get("folder") as string) || "general";

        // Validate file exists
        if (!file) {
            return NextResponse.json(
                { error: "Không có file được upload" },
                { status: 400 }
            );
        }

        // Validate file type
        if (!ALLOWED_TYPES.includes(file.type)) {
            return NextResponse.json(
                { error: "Chỉ chấp nhận file ảnh (JPEG, PNG, GIF, WebP)" },
                { status: 400 }
            );
        }

        // Validate file size
        if (file.size > MAX_SIZE) {
            return NextResponse.json(
                { error: "File quá lớn. Tối đa 5MB" },
                { status: 400 }
            );
        }

        // Create upload directory if not exists
        const folderPath = path.join(UPLOAD_DIR, folder);
        if (!existsSync(folderPath)) {
            await mkdir(folderPath, { recursive: true });
        }

        // Generate unique filename
        const timestamp = Date.now();
        const randomStr = Math.random().toString(36).substring(2, 8);
        const ext = file.name.split(".").pop() || "jpg";
        const filename = `${timestamp}-${randomStr}.${ext}`;
        const filePath = path.join(folderPath, filename);

        // Convert File to Buffer and save
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        await writeFile(filePath, buffer);

        // Return public URL
        const publicUrl = `/uploads/${folder}/${filename}`;

        return NextResponse.json({
            success: true,
            url: publicUrl,
            filename: filename,
            size: file.size,
            type: file.type,
        });
    } catch (error) {
        console.error("Upload error:", error);
        return NextResponse.json(
            { error: "Lỗi khi upload file" },
            { status: 500 }
        );
    }
}

/* ================================
   DELETE ENDPOINT
   Remove uploaded files
   ================================ */

export async function DELETE(request: NextRequest) {
    try {
        const { url } = await request.json();

        if (!url || !url.startsWith("/uploads/")) {
            return NextResponse.json(
                { error: "URL không hợp lệ" },
                { status: 400 }
            );
        }

        const filePath = path.join(process.cwd(), "public", url);

        // Check if file exists before deleting
        if (existsSync(filePath)) {
            const { unlink } = await import("fs/promises");
            await unlink(filePath);
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Delete error:", error);
        return NextResponse.json(
            { error: "Lỗi khi xóa file" },
            { status: 500 }
        );
    }
}
