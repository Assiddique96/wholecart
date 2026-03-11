import StoreLayout from "@/components/store/StoreLayout";

export const metadata = {
    title: "WholeMart - Store Dashboard",
    description: "WholeMart - Store Dashboard",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <StoreLayout>
                {children}
            </StoreLayout>
        </>
    );
}
