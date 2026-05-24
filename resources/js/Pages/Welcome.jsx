import { Head, Link } from '@inertiajs/react';
import { ShoppingBag, ArrowRight, BookOpen, Star, ShieldCheck, Truck } from 'lucide-react';

export default function Welcome({ auth, products }) {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500/30 font-sans">
            <Head title="NovaShop - Galerie Littéraire Premium" />

            {/* Background Glows */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full animate-pulse-slow" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-600/10 blur-[120px] rounded-full animate-pulse-slow" />
            </div>

            {/* Navigation */}
            <nav className="relative z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur-xl sticky top-0">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex justify-between items-center">
                    <div className="flex items-center gap-3 group">
                        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20 group-hover:rotate-12 transition-transform">
                            <BookOpen className="text-white w-6 h-6" />
                        </div>
                        <span className="text-2xl font-black tracking-tighter uppercase">Nova<span className="text-indigo-500">Shop</span></span>
                    </div>

                    <div className="flex items-center gap-6">
                        {auth.user ? (
                            <Link
                                href={route(auth.user.role === 'admin' ? 'dashboard' : 'products.index')}
                                className="text-sm font-bold bg-white/5 px-6 py-2.5 rounded-full hover:bg-white/10 transition-all border border-white/10 text-indigo-50"
                            >
                                Mon Espace
                            </Link>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link href={route('login')} className="text-sm font-bold text-slate-400 hover:text-indigo-50 transition-colors">Connexion</Link>
                                <Link
                                    href={route('register')}
                                    className="bg-indigo-600 text-indigo-50 px-6 py-2.5 rounded-full text-sm font-black uppercase tracking-widest hover:bg-indigo-500 hover:scale-105 transition-all shadow-lg shadow-indigo-600/20"
                                >
                                    S'inscrire
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-32 grid lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-8 animate-fade-up">
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] font-black tracking-widest uppercase text-indigo-400">
                        ✨ Éditions Limitées & Trésors Littéraires
                    </div>
                    <h1 className="text-6xl lg:text-7xl font-black leading-[1.1] tracking-tighter text-indigo-50">
                        L'ART DE LA <br />
                        <span className="text-indigo-500">LECTURE</span> PREMIUM.
                    </h1>
                    <p className="text-xl text-slate-400 max-w-lg leading-relaxed font-medium">
                        Bienvenue sur NovaShop, votre galerie exclusive. Nous sélectionnons les ouvrages les plus rares et les éditions les plus prestigieuses pour les passionnés d'exception.
                    </p>
                    <div className="flex items-center gap-6 pt-4">
                        <Link href={route('register')} className="bg-indigo-50 text-slate-950 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-indigo-500 hover:text-indigo-50 transition-all shadow-xl shadow-white/5">
                            Commencer l'Expérience
                        </Link>
                        <div className="flex -space-x-3">
                            {[1,2,3,4].map(i => (
                                <img key={i} className="w-10 h-10 rounded-full border-2 border-slate-950" src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                            ))}
                            <div className="w-10 h-10 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-400">
                                +2k
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative group animate-fade-up" style={{ animationDelay: '0.2s' }}>
                    <div className="absolute -inset-4 bg-indigo-500/20 blur-3xl rounded-[40px] group-hover:bg-indigo-500/30 transition duration-1000" />
                    <div className="relative glass-panel rounded-[40px] p-4 overflow-hidden shadow-2xl">
                        <img 
                            src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80" 
                            alt="Premium Book Collection" 
                            className="w-full h-full object-cover rounded-[32px] group-hover:scale-105 transition-transform duration-1000"
                        />
                    </div>
                </div>
            </header>

            {/* Product Gallery Section */}
            <section className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 border-t border-white/5">
                <div className="flex flex-col items-center text-center mb-20 space-y-4">
                    <h2 className="text-4xl lg:text-5xl font-black tracking-tighter uppercase text-indigo-50">
                        La Galerie <span className="text-indigo-500">Principale</span>
                    </h2>
                    <p className="text-slate-500 font-bold uppercase tracking-[0.3em] text-[10px]">Catalogue complet avec prix et détails</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <div key={product.id} className="group glass-card rounded-[32px] overflow-hidden bg-slate-900 border border-white/5 hover:border-indigo-500/30 transition-all duration-500">
                            <div className="aspect-[3/4] overflow-hidden bg-slate-800 relative">
                                <img 
                                    src={product.image_path || `https://picsum.photos/seed/${product.id}/600`} 
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent opacity-60" />
                                
                                <div className="absolute top-4 right-4 glass-panel px-4 py-1.5 rounded-full shadow-xl border border-white/10">
                                    <span className="text-xs font-black text-indigo-50">{product.price} TND</span>
                                </div>

                                <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                                    <Link href={route('login')} className="w-full block text-center bg-indigo-50 text-slate-950 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-indigo-600 hover:text-indigo-50 transition-all">
                                        Réserver cet ouvrage
                                    </Link>
                                </div>
                            </div>

                            <div className="p-8 space-y-4">
                                <div className="space-y-1">
                                    <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">
                                        {product.category || 'Édition Premium'}
                                    </span>
                                    <h3 className="text-xl font-black text-indigo-50">{product.name}</h3>
                                </div>
                                <p className="text-slate-500 text-xs line-clamp-3 leading-relaxed italic">
                                    "{product.description}"
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Pro Features */}
            <section className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 grid md:grid-cols-3 gap-12 border-t border-white/5">
                {[
                    { icon: ShieldCheck, title: 'Authenticité Garantie', desc: 'Chaque ouvrage est certifié et vérifié par nos experts.' },
                    { icon: Truck, title: 'Expédition Sécurisée', desc: 'Livraison premium dans un emballage de protection maximale.' },
                    { icon: Star, title: 'Service Client VIP', desc: 'Un accompagnement personnalisé pour vos collections.' }
                ].map((f, i) => (
                    <div key={i} className="flex gap-6 items-start">
                        <div className="w-12 h-12 bg-indigo-600/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                            <f.icon className="text-indigo-400 w-6 h-6" />
                        </div>
                        <div className="space-y-2">
                            <h4 className="font-black text-indigo-50 uppercase tracking-tight">{f.title}</h4>
                            <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
                        </div>
                    </div>
                ))}
            </section>

            {/* Simple Footer */}
            <footer className="relative z-10 border-t border-white/5 py-12">
                <div className="max-w-7xl mx-auto px-6 text-center space-y-6">
                    <div className="flex items-center justify-center gap-3 opacity-50">
                        <BookOpen className="w-5 h-5" />
                        <span className="text-lg font-black tracking-tighter uppercase">NovaShop</span>
                    </div>
                    <p className="text-slate-600 text-[10px] font-bold uppercase tracking-[0.5em]">
                        &copy; 2026 NovaShop. Excellence Littéraire & Design Pro.
                    </p>
                </div>
            </footer>
        </div>
    );
}
