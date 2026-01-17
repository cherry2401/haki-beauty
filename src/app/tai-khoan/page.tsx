import { auth } from "@/auth";
import { redirect } from "next/navigation";
import AuthForm from "@/components/auth/AuthForm";

export default async function AuthPage() {
    const session = await auth();

    if (session?.user) {
        redirect("/tai-khoan/don-hang");
    }

    return <AuthForm />;
}
