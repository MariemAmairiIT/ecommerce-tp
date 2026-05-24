import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import { ShoppingBag } from 'lucide-react';

export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
             {/* Background Glows */}
            <div className="glow-effect top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/20 animate-pulse-slow" />
            <div className="glow-effect bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-600/20 animate-pulse-slow" />

            <div className="relative z-10 mb-10 flex flex-col items-center gap-4 group">
                <Link href="/" className="flex flex-col items-center gap-2">
                    <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-600/40 group-hover:rotate-12 transition-transform">
                        <ShoppingBag className="text-white w-10 h-10" />
                    </div>
                    <span className="text-4xl font-black tracking-tighter uppercase mt-4">Nova<span className="text-indigo-500">Shop</span></span>
                </Link>
                <div className="h-px w-12 bg-white/10" />
            </div>

            <div className="relative z-10 w-full max-w-md glass-panel p-10 rounded-[40px] shadow-2xl animate-fade-up">
                {children}
            </div>

            <div className="relative z-10 mt-10 text-[10px] font-bold uppercase tracking-[0.4em] text-slate-600">
                &copy; 2026 NovaShop. Experience Excellence.
            </div>
        </div>
    );
}
