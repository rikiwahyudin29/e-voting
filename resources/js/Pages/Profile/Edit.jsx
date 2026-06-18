import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

export default function Edit({ mustVerifyEmail, status }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-2xl font-black leading-tight text-indigo-900 tracking-tight">
                    Pengaturan Profil Admin
                </h2>
            }
        >
            <Head title="Profil Admin" />

            <div className="pb-12">
                <div className="max-w-7xl mx-auto space-y-8">
                    <div className="bg-white p-6 shadow-sm border border-gray-100 rounded-2xl md:p-8">
                        <UpdateProfileInformationForm
                            status={status}
                            className="max-w-2xl"
                        />
                    </div>

                    <div className="bg-white p-6 shadow-sm border border-gray-100 rounded-2xl md:p-8">
                        <UpdatePasswordForm className="max-w-2xl" />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
