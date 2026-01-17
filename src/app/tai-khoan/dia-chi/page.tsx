import { auth } from "@/auth";
import { getAddresses } from "@/actions/address";
import AddressBookClient from "@/components/address/AddressBookClient";
import { redirect } from "next/navigation";

export default async function AddressBookPage() {
    const session = await auth();
    if (!session?.user) {
        redirect("/tai-khoan");
    }

    const addresses = await getAddresses();

    return <AddressBookClient initialAddresses={addresses} />;
}
