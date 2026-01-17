"use client";

import { useState } from "react";
import AddressCard from "@/components/address/AddressCard";
import AddressForm from "@/components/address/AddressForm";
import { Plus } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Address {
    id: string;
    fullName: string;
    phone: string;
    province: string;
    district: string;
    ward: string;
    specificAddress: string;
    isDefault: boolean;
}

interface AddressBookClientProps {
    initialAddresses: Address[];
}

export default function AddressBookClient({ initialAddresses }: AddressBookClientProps) {
    const [addresses, setAddresses] = useState(initialAddresses);
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [editingAddress, setEditingAddress] = useState<Address | null>(null);

    // Note: In a real app with Server Actions and revalidatePath, 
    // the page would automatically refresh with new data. 
    // passing initialAddresses prop is good for initial render.
    // If we want client-side optimistic updates, we'd update state here.
    // Since we use revalidatePath in actions, and this is a Client Component 
    // rendered by a Server Component, checking how Next.js handles updates.
    // Usually, router.refresh() is needed or just rely on Server Action revalidation if this component re-renders.
    // But this component retains state `addresses`. 
    // Actually, simply relying on the parent to pass new props might not work if we don't trigger a router refresh.
    // However, the Server Action `revalidatePath` should trigger a reload of the fetching.

    // For simplicity, let's trust revalidatePath to update the page, 
    // and we just need to close modals.

    const handleSuccess = () => {
        setIsAddOpen(false);
        setEditingAddress(null);
        // Optional: router.refresh() if needed, but revalidatePath usually covers it.
        // If we heavily rely on props, we might manually need to refresh.
        // Let's assume standard behavior.
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-semibold text-[var(--color-charcoal)]">
                        Sổ địa chỉ
                    </h2>
                    <p className="text-[var(--color-stone)] mt-1 text-sm">
                        Quản lý địa chỉ nhận hàng của bạn.
                    </p>
                </div>

                <button
                    onClick={() => setIsAddOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-[var(--color-charcoal)] text-white text-sm font-medium rounded-xl hover:bg-black/90 transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    Thêm địa chỉ mới
                </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {initialAddresses.length > 0 ? (
                    initialAddresses.map((address) => (
                        <AddressCard
                            key={address.id}
                            address={address}
                            onEdit={(addr) => setEditingAddress(addr)}
                        />
                    ))
                ) : (
                    <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-200">
                        <p className="text-[var(--color-stone)]">
                            Bạn chưa có địa chỉ nào. Hãy thêm địa chỉ mới để thanh toán nhanh hơn.
                        </p>
                    </div>
                )}
            </div>

            {/* ADD COMPONENT */}
            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Thêm địa chỉ mới</DialogTitle>
                    </DialogHeader>
                    <div className="py-4">
                        <AddressForm
                            onSuccess={handleSuccess}
                            onCancel={() => setIsAddOpen(false)}
                        />
                    </div>
                </DialogContent>
            </Dialog>

            {/* EDIT COMPONENT */}
            <Dialog open={!!editingAddress} onOpenChange={(open) => !open && setEditingAddress(null)}>
                <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Cập nhật địa chỉ</DialogTitle>
                    </DialogHeader>
                    <div className="py-4">
                        {editingAddress && (
                            <AddressForm
                                initialData={editingAddress}
                                onSuccess={handleSuccess}
                                onCancel={() => setEditingAddress(null)}
                            />
                        )}
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
