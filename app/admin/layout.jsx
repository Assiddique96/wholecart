import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
    title: "WholeMart - Admin",
    description: "WholeMart - Admin",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <AdminLayout>
                {children}
            </AdminLayout>
        </>
    );
}
