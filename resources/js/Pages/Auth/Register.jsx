import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Register" />

            <div className="mb-10 text-center space-y-4">
                <h2 className="text-3xl font-black text-white uppercase tracking-tight">
                    Rejoindre NovaShop
                </h2>
                <p className="text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
                    Créez votre compte pour commencer votre expérience de shopping premium.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-6">
                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Nom Complet</label>
                    <input
                        type="text"
                        value={data.name}
                        className="input-field"
                        autoComplete="name"
                        onChange={(e) => setData('name', e.target.value)}
                        required
                    />
                    <InputError message={errors.name} />
                </div>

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
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Mot de Passe</label>
                    <input
                        type="password"
                        value={data.password}
                        className="input-field"
                        autoComplete="new-password"
                        onChange={(e) => setData('password', e.target.value)}
                        required
                    />
                    <InputError message={errors.password} />
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Confirmer le Mot de Passe</label>
                    <input
                        type="password"
                        value={data.password_confirmation}
                        className="input-field"
                        autoComplete="new-password"
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        required
                    />
                    <InputError message={errors.password_confirmation} />
                </div>

                <div className="pt-4">
                    <button className="w-full btn-primary py-4 text-base" disabled={processing}>
                        {processing ? 'Inscription...' : "S'inscrire"}
                    </button>
                </div>

                <div className="text-center pt-6">
                    <p className="text-sm text-slate-500">
                        Déjà inscrit ?{' '}
                        <Link href={route('login')} className="font-black text-indigo-400 hover:text-white transition-colors">
                            Se connecter
                        </Link>
                    </p>
                </div>
            </form>
        </GuestLayout>
    );
}
