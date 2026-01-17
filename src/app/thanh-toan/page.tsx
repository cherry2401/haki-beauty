import { auth } from "@/auth";
import { getAddresses } from "@/actions/address";
import CheckoutClient from "./CheckoutClient";

export default async function CheckoutPage() {
    const session = await auth();

    // Fetch saved addresses if user is logged in
    let savedAddresses: {
        id: string;
        fullName: string;
        phone: string;
        province: string;
        district: string;
        ward: string;
        specificAddress: string;
        isDefault: boolean;
    }[] = [];

    if (session?.user) {
        savedAddresses = await getAddresses();
    }

    return (
        <CheckoutClient
            savedAddresses={savedAddresses}
            isLoggedIn={!!session?.user}
        />
    );
}
