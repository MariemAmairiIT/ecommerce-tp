import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

export default function Edit({ mustVerifyEmail, status }) {
    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col gap-1">
                    <h2 className="text-3xl font-black tracking-tight text-white uppercase">Paramètres du Profil</h2>
                    <p className="text-slate-500 text-sm italic">Gérez vos informations personnelles et la sécurité de votre compte.</p>
                </div>
            }
        >
            <Head title="Profil - NovaShop" />

            <div className="py-12 space-y-12 pb-32">
                <div className="mx-auto max-w-7xl space-y-8">
                    <div className="glass-panel p-10 rounded-[40px] shadow-2xl animate-fade-up">
                        <UpdateProfileInformationForm
                            mustVerifyEmail={mustVerifyEmail}
                            status={status}
                            className="max-w-2xl"
                        />
                    </div>

                    <div className="glass-panel p-10 rounded-[40px] shadow-2xl animate-fade-up" style={{ animationDelay: '0.1s' }}>
                        <UpdatePasswordForm className="max-w-2xl" />
                    </div>

                    <div className="glass-card p-10 rounded-[40px] border-rose-500/10 animate-fade-up" style={{ animationDelay: '0.2s' }}>
                        <DeleteUserForm className="max-w-2xl" />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
