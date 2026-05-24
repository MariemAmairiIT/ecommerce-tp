import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { LayoutDashboard, ShoppingBag, Package, User, LogOut, Menu, X, ShoppingCart } from 'lucide-react';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

    const navLinks = [
        { 
            name: 'Tableau de Bord', 
            route: 'dashboard', 
            icon: LayoutDashboard, 
            show: user.role === 'admin' 
        },
        { 
            name: 'Produits', 
            route: user.role === 'admin' ? 'admin.products.index' : 'products.index', 
            icon: ShoppingBag, 
            show: true 
        },
        { 
            name: 'Commandes', 
            route: 'orders.index', 
            icon: Package, 
            show: true 
        },
        {
            name: 'Panier',
            route: 'cart.index',
            icon: ShoppingCart,
            show: user.role === 'user'
        }
    ];

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200">
            {/* Background Glows */}
            <div className="glow-effect top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/10 animate-pulse-slow" />
            <div className="glow-effect bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-600/10 animate-pulse-slow" />

            <nav className="relative z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur-2xl sticky top-0">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="flex h-20 justify-between items-center">
                        <div className="flex items-center gap-10">
                            <Link href="/" className="flex items-center gap-2 group">
                                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20 group-hover:rotate-12 transition-transform">
                                    <ShoppingBag className="text-white w-6 h-6" />
                                </div>
                                <span className="text-2xl font-black tracking-tighter uppercase hidden md:inline text-indigo-50">Nova<span className="text-indigo-500">Shop</span></span>
                            </Link>

                            <div className="hidden space-x-2 sm:flex">
                                {navLinks.filter(l => l.show).map((link) => (
                                    <NavLink
                                        key={link.route}
                                        href={route(link.route)}
                                        active={route().current(link.route)}
                                        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all hover:bg-white/5 text-slate-300 active:text-indigo-50"
                                    >
                                        <link.icon className="w-4 h-4" />
                                        {link.name}
                                    </NavLink>
                                ))}
                            </div>
                        </div>

                        <div className="hidden sm:flex sm:items-center">
                            <div className="relative ms-3">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <button className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-full hover:bg-white/10 transition-all group">
                                            <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-[10px] font-black shadow-lg shadow-indigo-600/20 group-hover:scale-110 transition-transform text-white">
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                            <span className="text-sm font-bold text-indigo-50">{user.name}</span>
                                            <ChevronDown className="w-4 h-4 text-slate-500" />
                                        </button>
                                    </Dropdown.Trigger>

                                    <Dropdown.Content contentClasses="py-2 bg-slate-900 border border-white/10 shadow-2xl rounded-2xl overflow-hidden">
                                        <Dropdown.Link href={route('profile.edit')} className="flex items-center gap-2 px-4 py-3 text-sm font-bold hover:bg-white/5 text-slate-300">
                                            <User className="w-4 h-4" /> Profil
                                        </Dropdown.Link>
                                        <Dropdown.Link href={route('logout')} method="post" as="button" className="flex items-center gap-2 px-4 py-3 text-sm font-bold hover:bg-rose-500/10 text-rose-400 w-full text-left">
                                            <LogOut className="w-4 h-4" /> Déconnexion
                                        </Dropdown.Link>
                                    </Dropdown.Content>
                                </Dropdown>
                            </div>
                        </div>

                        {/* Mobile menu button */}
                        <div className="-me-2 flex items-center sm:hidden">
                            <button
                                onClick={() => setShowingNavigationDropdown(!showingNavigationDropdown)}
                                className="p-2 text-slate-400 hover:text-white"
                            >
                                {showingNavigationDropdown ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation */}
                <div className={`${showingNavigationDropdown ? 'block' : 'hidden'} sm:hidden bg-slate-900 border-t border-white/5 animate-fade-down`}>
                    <div className="space-y-1 pb-3 pt-2 px-4">
                        {navLinks.filter(l => l.show).map((link) => (
                            <ResponsiveNavLink
                                key={link.route}
                                href={route(link.route)}
                                active={route().current(link.route)}
                                className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-bold"
                            >
                                <link.icon className="w-5 h-5" />
                                {link.name}
                            </ResponsiveNavLink>
                        ))}
                    </div>

                    <div className="border-t border-white/5 pb-1 pt-4 px-4">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center font-black">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <div className="text-base font-bold text-white">{user.name}</div>
                                <div className="text-sm font-medium text-slate-500">{user.email}</div>
                            </div>
                        </div>

                        <div className="space-y-1">
                            <ResponsiveNavLink href={route('profile.edit')} className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-bold">
                                <User className="w-5 h-5" /> Profil
                            </ResponsiveNavLink>
                            <ResponsiveNavLink method="post" href={route('logout')} as="button" className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-bold text-rose-400">
                                <LogOut className="w-5 h-5" /> Déconnexion
                            </ResponsiveNavLink>
                        </div>
                    </div>
                </div>
            </nav>

            {header && (
                <header className="relative z-10 py-10">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        {header}
                    </div>
                </header>
            )}

            <main className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
                {children}
            </main>
        </div>
    );
}

function ChevronDown({ className }) {
    return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
    );
}
