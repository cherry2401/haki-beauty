"use client";

import { useState, useEffect } from "react";
import { X, Monitor, Smartphone } from "lucide-react";
import { BlockRenderer } from "@/components/storefront/BlockRenderer";
import { cn } from "@/lib/cn";

/* ================================
   PREVIEW MODAL COMPONENT
   Full-screen preview with device switching
   ================================ */

interface BlockConfig {
    id: string;
    type: string;
    props: Record<string, unknown>;
}

interface PreviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    blocks: BlockConfig[];
}

type DeviceMode = "desktop" | "mobile";

export function PreviewModal({ isOpen, onClose, blocks }: PreviewModalProps) {
    const [deviceMode, setDeviceMode] = useState<DeviceMode>("desktop");

    // Close on Escape key
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        if (isOpen) {
            document.addEventListener("keydown", handleEscape);
            document.body.style.overflow = "hidden";
        }

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "";
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex flex-col">
            {/* Header Bar */}
            <header className="flex-shrink-0 bg-gray-900 text-white px-6 py-4 flex items-center justify-between border-b border-gray-800">
                {/* Left: Title */}
                <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm font-medium text-gray-300">
                        Xem trước giao diện
                    </span>
                </div>

                {/* Center: Device Toggle */}
                <div className="flex items-center bg-gray-800 rounded-lg p-1">
                    <button
                        onClick={() => setDeviceMode("desktop")}
                        className={cn(
                            "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all",
                            deviceMode === "desktop"
                                ? "bg-white text-gray-900 shadow-sm"
                                : "text-gray-400 hover:text-white"
                        )}
                    >
                        <Monitor className="w-4 h-4" />
                        Desktop
                    </button>
                    <button
                        onClick={() => setDeviceMode("mobile")}
                        className={cn(
                            "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all",
                            deviceMode === "mobile"
                                ? "bg-white text-gray-900 shadow-sm"
                                : "text-gray-400 hover:text-white"
                        )}
                    >
                        <Smartphone className="w-4 h-4" />
                        Mobile
                    </button>
                </div>

                {/* Right: Close Button */}
                <button
                    onClick={onClose}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
                >
                    <span className="text-sm">Đóng</span>
                    <X className="w-5 h-5" />
                </button>
            </header>

            {/* Content Area */}
            <main className="flex-1 overflow-y-auto">
                {deviceMode === "desktop" ? (
                    /* Desktop View - Full Width */
                    <div className="w-full min-h-screen bg-white">
                        <BlockRenderer blocks={blocks} />
                    </div>
                ) : (
                    /* Mobile View - Phone Frame */
                    <div className="flex items-start justify-center py-8 px-4 min-h-full">
                        <div className="relative">
                            {/* Phone Frame */}
                            <div className="w-[375px] min-h-[812px] bg-white rounded-[40px] border-[8px] border-gray-800 shadow-2xl overflow-hidden relative">
                                {/* Notch */}
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[28px] bg-gray-800 rounded-b-2xl z-10" />

                                {/* Screen Content */}
                                <div className="h-full overflow-y-auto pt-8">
                                    <BlockRenderer blocks={blocks} />
                                </div>

                                {/* Home Indicator */}
                                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[134px] h-[5px] bg-gray-800 rounded-full" />
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default PreviewModal;
