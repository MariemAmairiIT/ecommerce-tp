import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Log in" />

            {status && (
                <div className="mb-4 rounded-md border border-emerald-300/20 bg-emerald-400/10 px-4 py-3 text-sm font-medium text-emerald-200">
                    {status}
                </div>
            )}

            <div className="mb-10 text-center space-y-4">
                <h2 className="text-3xl font-black text-white uppercase tracking-tight">
                    Bon Retour
                </h2>
                <p className="text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
                    Connectez-vous pour accéder à votre espace personnalisé et suivre vos commandes.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-6">
                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Email</label>
                    <input
                        type="email"
                        value={data.email}
                        className="input-field"
                        autoComplete="username"
                        onChange={(e) => setData('email', e.target.value)}
                        required
                    />
                    <InputError message={errors.email} />
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between items-center px-1">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Mot de Passe</label>
                        {canResetPassword && (
                            <Link href={route('password.request')} className="text-[10px] font-bold text-indigo-400 hover:text-white transition-colors">
                                Oublié ?
                            </Link>
                        )}
                    </div>
                    <input
                        type="password"
                        value={data.password}
                        className="input-field"
                        autoComplete="current-password"
                        onChange={(e) => setData('password', e.target.value)}
                        required
                    />
                    <InputError message={errors.password} />
                </div>

                <div className="flex items-center">
                    <Checkbox
                        name="remember"
                        checked={data.remember}
                        onChange={(e) => setData('remember', e.target.checked)}
                    />
                    <span className="ms-3 text-sm font-bold text-slate-400">Se souvenir de moi</span>
                </div>

                <div className="pt-4">
                    <button className="w-full btn-primary py-4 text-base" disabled={processing}>
                        {processing ? 'Connexion...' : 'Se Connecter'}
                    </button>
                </div>

                <div className="text-center pt-6">
                    <p className="text-sm text-slate-500">
                        Nouveau sur NovaShop ?{' '}
                        <Link href={route('register')} className="font-black text-indigo-400 hover:text-white transition-colors">
                            Créer un compte
                        </Link>
                    </p>
                </div>
            </form>
        </GuestLayout>
    );
}
