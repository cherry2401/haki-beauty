"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    useReactTable,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    flexRender,
    createColumnHelper,
    SortingState,
} from "@tanstack/react-table";
import {
    Search,
    Plus,
    ChevronLeft,
    ChevronRight,
    ArrowUpDown,
    MoreHorizontal,
    Edit,
    Trash2,
    Eye,
} from "lucide-react";

/* ================================
   PRODUCT TYPE
   ================================ */

interface Product {
    id: string;
    name: string;
    sku: string;
    category: string;
    brand: string;
    price: number;
    salePrice: number | null;
    stock: number;
    status: "active" | "draft" | "out_of_stock";
    image: string;
}

/* ================================
   MOCK DATA
   ================================ */

const mockProducts: Product[] = [
    {
        id: "1",
        name: "Serum Vitamin C 20% Pure Brightening",
        sku: "SVC-001",
        category: "Chăm sóc da",
        brand: "The Ordinary",
        price: 520000,
        salePrice: 420000,
        stock: 45,
        status: "active",
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=100&h=100&fit=crop",
    },
    {
        id: "2",
        name: "Kem Chống Nắng Light Airy SPF50+",
        sku: "KCN-002",
        category: "Chống nắng",
        brand: "Anessa",
        price: 650000,
        salePrice: null,
        stock: 23,
        status: "active",
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=100&h=100&fit=crop",
    },
    {
        id: "3",
        name: "Son Kem Lì Velvet Lip Tint #503",
        sku: "SKL-003",
        category: "Trang điểm",
        brand: "3CE",
        price: 350000,
        salePrice: 280000,
        stock: 0,
        status: "out_of_stock",
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=100&h=100&fit=crop",
    },
    {
        id: "4",
        name: "Nước Tẩy Trang Micellar Water",
        sku: "NTT-004",
        category: "Chăm sóc da",
        brand: "Bioderma",
        price: 380000,
        salePrice: null,
        stock: 67,
        status: "active",
        image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=100&h=100&fit=crop",
    },
    {
        id: "5",
        name: "Kem Dưỡng Ẩm Ceramide Barrier",
        sku: "KDA-005",
        category: "Chăm sóc da",
        brand: "CeraVe",
        price: 580000,
        salePrice: 490000,
        stock: 12,
        status: "active",
        image: "https://images.unsplash.com/photo-1570194065650-d99fb4b38b8f?w=100&h=100&fit=crop",
    },
    {
        id: "6",
        name: "Retinol 0.5% in Squalane",
        sku: "RET-006",
        category: "Chăm sóc da",
        brand: "The Ordinary",
        price: 320000,
        salePrice: null,
        stock: 5,
        status: "draft",
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=100&h=100&fit=crop",
    },
];

/* ================================
   COLUMN HELPER
   ================================ */

const columnHelper = createColumnHelper<Product>();

/* ================================
   PRODUCT LIST PAGE
   ================================ */

export default function ProductListPage() {
    const [sorting, setSorting] = useState<SortingState>([]);
    const [globalFilter, setGlobalFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState<string>("all");

    const filteredData = useMemo(() => {
        return mockProducts.filter((product) => {
            if (statusFilter !== "all" && product.status !== statusFilter) {
                return false;
            }
            return true;
        });
    }, [statusFilter]);

    const columns = useMemo(
        () => [
            columnHelper.accessor("image", {
                header: "",
                cell: (info) => (
                    <img
                        src={info.getValue()}
                        alt=""
                        className="w-12 h-12 rounded-lg object-cover"
                    />
                ),
                enableSorting: false,
            }),
            columnHelper.accessor("name", {
                header: ({ column }) => (
                    <button
                        className="flex items-center gap-1"
                        onClick={() => column.toggleSorting()}
                    >
                        Sản phẩm
                        <ArrowUpDown className="w-4 h-4" />
                    </button>
                ),
                cell: (info) => (
                    <div>
                        <p className="font-medium text-gray-900 line-clamp-1">
                            {info.getValue()}
                        </p>
                        <p className="text-xs text-gray-500">{info.row.original.sku}</p>
                    </div>
                ),
            }),
            columnHelper.accessor("category", {
                header: "Danh mục",
                cell: (info) => (
                    <span className="text-sm text-gray-600">{info.getValue()}</span>
                ),
            }),
            columnHelper.accessor("brand", {
                header: "Thương hiệu",
                cell: (info) => (
                    <span className="text-sm text-gray-600">{info.getValue()}</span>
                ),
            }),
            columnHelper.accessor("price", {
                header: ({ column }) => (
                    <button
                        className="flex items-center gap-1"
                        onClick={() => column.toggleSorting()}
                    >
                        Giá
                        <ArrowUpDown className="w-4 h-4" />
                    </button>
                ),
                cell: (info) => {
                    const salePrice = info.row.original.salePrice;
                    return (
                        <div>
                            {salePrice ? (
                                <>
                                    <p className="font-medium text-red-600">
                                        {new Intl.NumberFormat("vi-VN").format(salePrice)}đ
                                    </p>
                                    <p className="text-xs text-gray-400 line-through">
                                        {new Intl.NumberFormat("vi-VN").format(info.getValue())}đ
                                    </p>
                                </>
                            ) : (
                                <p className="font-medium">
                                    {new Intl.NumberFormat("vi-VN").format(info.getValue())}đ
                                </p>
                            )}
                        </div>
                    );
                },
            }),
            columnHelper.accessor("stock", {
                header: ({ column }) => (
                    <button
                        className="flex items-center gap-1"
                        onClick={() => column.toggleSorting()}
                    >
                        Tồn kho
                        <ArrowUpDown className="w-4 h-4" />
                    </button>
                ),
                cell: (info) => {
                    const stock = info.getValue();
                    return (
                        <span
                            className={`font-medium ${stock === 0
                                ? "text-red-600"
                                : stock < 10
                                    ? "text-orange-600"
                                    : "text-gray-900"
                                }`}
                        >
                            {stock}
                        </span>
                    );
                },
            }),
            columnHelper.accessor("status", {
                header: "Trạng thái",
                cell: (info) => {
                    const status = info.getValue();
                    return (
                        <span
                            className={`px-2 py-1 text-xs font-medium rounded-full ${status === "active"
                                ? "bg-green-100 text-green-700"
                                : status === "draft"
                                    ? "bg-gray-100 text-gray-700"
                                    : "bg-red-100 text-red-700"
                                }`}
                        >
                            {status === "active"
                                ? "Đang bán"
                                : status === "draft"
                                    ? "Nháp"
                                    : "Hết hàng"}
                        </span>
                    );
                },
            }),
            columnHelper.display({
                id: "actions",
                header: "",
                cell: (info) => (
                    <div className="flex items-center gap-1">
                        <button className="p-2 hover:bg-gray-100 rounded-lg" title="Xem">
                            <Eye className="w-4 h-4 text-gray-500" />
                        </button>
                        <Link
                            href={`/admin/san-pham/chinh-sua/${info.row.original.sku}`}
                            className="p-2 hover:bg-gray-100 rounded-lg"
                            title="Sửa"
                        >
                            <Edit className="w-4 h-4 text-gray-500" />
                        </Link>
                        <button className="p-2 hover:bg-red-50 rounded-lg" title="Xóa">
                            <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                    </div>
                ),
            }),
        ],
        []
    );

    const table = useReactTable({
        data: filteredData,
        columns,
        state: { sorting, globalFilter },
        onSortingChange: setSorting,
        onGlobalFilterChange: setGlobalFilter,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        initialState: {
            pagination: { pageSize: 10 },
        },
    });

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="font-serif text-2xl font-semibold text-gray-900">
                        Sản phẩm
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Quản lý {mockProducts.length} sản phẩm
                    </p>
                </div>
                <Link
                    href="/admin/san-pham/them-moi"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--color-sage)] text-white font-medium rounded-xl hover:bg-[var(--color-sage)]/90 transition-colors"
                >
                    <Plus className="w-5 h-5" />
                    Thêm sản phẩm
                </Link>
            </div>

            {/* Filters */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-4 shadow-sm"
            >
                <div className="flex flex-col sm:flex-row gap-4">
                    {/* Search */}
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Tìm kiếm sản phẩm..."
                            value={globalFilter}
                            onChange={(e) => setGlobalFilter(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] focus:border-transparent"
                        />
                    </div>

                    {/* Status Filter */}
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-sage)] bg-white"
                    >
                        <option value="all">Tất cả trạng thái</option>
                        <option value="active">Đang bán</option>
                        <option value="draft">Nháp</option>
                        <option value="out_of_stock">Hết hàng</option>
                    </select>
                </div>
            </motion.div>

            {/* Table */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl shadow-sm overflow-hidden"
            >
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            {table.getHeaderGroups().map((headerGroup) => (
                                <tr key={headerGroup.id}>
                                    {headerGroup.headers.map((header) => (
                                        <th
                                            key={header.id}
                                            className="text-left py-4 px-4 text-sm font-medium text-gray-500"
                                        >
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                        </th>
                                    ))}
                                </tr>
                            ))}
                        </thead>
                        <tbody>
                            {table.getRowModel().rows.map((row) => (
                                <tr
                                    key={row.id}
                                    className="border-b border-gray-100 hover:bg-gray-50"
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <td key={cell.id} className="py-4 px-4">
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between px-4 py-4 border-t border-gray-100">
                    <p className="text-sm text-gray-500">
                        Hiển thị {table.getRowModel().rows.length} / {filteredData.length} sản phẩm
                    </p>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                            className="p-2 rounded-lg border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <span className="text-sm text-gray-600">
                            Trang {table.getState().pagination.pageIndex + 1} /{" "}
                            {table.getPageCount()}
                        </span>
                        <button
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                            className="p-2 rounded-lg border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
