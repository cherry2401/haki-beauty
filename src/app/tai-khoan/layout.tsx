import UserLayout from "@/components/layout/UserLayout";
import { auth } from "@/auth";

export default async function TaiKhoanLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth();

    if (!session?.user) {
        return (
            <div className="min-h-screen bg-[var(--color-off-white)]">
                {children}
            </div>
        );
    }

    return (
        <UserLayout user={session.user}>
            {children}
        </UserLayout>
    );
}
