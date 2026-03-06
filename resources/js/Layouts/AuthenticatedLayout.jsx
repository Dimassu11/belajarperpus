import { usePage } from '@inertiajs/react';
import AdminSidebar from '@/Components/AdminSidebar';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;

    return (
        <div className="flex min-h-screen bg-gray-100">

            {/* Sidebar */}
            <AdminSidebar />

            {/* Main Content */}
            <div className="flex-1 flex flex-col">

                {/* Header */}
                <header className="bg-white shadow px-6 py-4 flex justify-between items-center">

                    <div className="text-xl font-semibold">
                        {header}
                    </div>

                    <div className="text-gray-600">
                        {user.name}
                    </div>

                </header>

                {/* Page Content */}
                <main className="flex-1 p-6">
                    {children}
                </main>

            </div>

        </div>
    );
}