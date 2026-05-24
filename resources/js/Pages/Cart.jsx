import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { ShoppingBag, Trash2, ChevronLeft, CreditCard, ArrowRight, Package } from 'lucide-react';

export default function Cart({ cart, total }) {
    const updateQty = (id, q) => {
        router.put(route('cart.update'), {
            product_id: id,
            quantity: q
        }, { preserveScroll: true });
    };

    const removeItem = (id) => {
        router.put(route('cart.update'), {
            product_id: id,
            quantity: 0
        }, { preserveScroll: true });
    };

    const checkout = () => {
        router.post(route('orders.store'), {}, {
            onSuccess: () => {
                // Handled by controller redirection
            }
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-black tracking-tight text-white uppercase">Mon Panier</h2>
                    <Link href={route('products.index')} className="text-sm font-bold text-indigo-400 flex items-center gap-2 hover:text-white transition-colors">
                        <ChevronLeft className="w-4 h-4" /> Continuer mes achats
                    </Link>
                </div>
            }
        >
            <Head title="Mon Panier" />

            <div className="max-w-6xl mx-auto space-y-12 pb-20">
                {cart.length === 0 ? (
                    <div className="text-center py-40 glass-panel rounded-[40px] space-y-8 animate-fade-up">
                        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                            <ShoppingBag className="w-12 h-12 text-slate-600" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-3xl font-black text-white uppercase">Votre panier est vide</h3>
                            <p className="text-slate-500">Il semble que vous n'ayez pas encore ajouté de trésors à votre collection.</p>
                        </div>
                        <Link href={route('products.index')} className="btn-primary py-4 px-10">
                            Explorer le Catalogue <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                    </div>
                ) : (
                    <div className="grid lg:grid-cols-3 gap-12 items-start">
                        {/* Cart Items */}
                        <div className="lg:col-span-2 space-y-6">
                            {cart.map((item) => (
                                <div key={item.id} className="glass-card p-6 rounded-[32px] flex items-center gap-8 group">
                                    <div className="w-24 h-24 bg-slate-800 rounded-2xl overflow-hidden flex-shrink-0">
                                        <img src={`https://picsum.photos/seed/${item.id}/200`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={item.name} />
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <h4 className="text-xl font-black text-white">{item.name}</h4>
                                        <p className="text-sm text-slate-500">Ref: #{item.id}</p>
                                    </div>
                                    <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl">
                                        <button 
                                            onClick={() => updateQty(item.id, Math.max(1, item.quantity - 1))}
                                            className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white/10 text-white font-bold transition-all"
                                        >
                                            -
                                        </button>
                                        <span className="w-8 text-center font-black text-white">{item.quantity}</span>
                                        <button 
                                            onClick={() => updateQty(item.id, item.quantity + 1)}
                                            className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white/10 text-white font-bold transition-all"
                                        >
                                            +
                                        </button>
                                    </div>
                                    <div className="text-right min-w-[120px]">
                                        <div className="text-xl font-black text-white">{item.price * item.quantity} TND</div>
                                        <div className="text-xs text-slate-500">{item.price} TND / unité</div>
                                    </div>
                                    <button 
                                        onClick={() => removeItem(item.id)}
                                        className="p-3 text-slate-600 hover:text-rose-500 transition-colors"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* Summary */}
                        <div className="glass-panel p-10 rounded-[40px] space-y-8 sticky top-32">
                            <h3 className="text-2xl font-black text-white uppercase tracking-tight">Récapitulatif</h3>
                            
                            <div className="space-y-4">
                                <div className="flex justify-between text-slate-400">
                                    <span>Sous-total</span>
                                    <span className="font-bold text-white">{total} TND</span>
                                </div>
                                <div className="flex justify-between text-slate-400">
                                    <span>Frais de livraison</span>
                                    <span className="text-emerald-400 font-bold uppercase tracking-widest text-[10px] bg-emerald-400/10 px-2 py-1 rounded">Gratuit</span>
                                </div>
                                <div className="pt-6 border-t border-white/5 flex justify-between items-end">
                                    <span className="text-xs font-bold uppercase text-slate-500">Total</span>
                                    <span className="text-4xl font-black text-indigo-400">{total} TND</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <button 
                                    onClick={checkout}
                                    className="w-full btn-primary py-5 text-lg"
                                >
                                    Vérifier la Commande <CreditCard className="ml-2 w-5 h-5" />
                                </button>
                                <p className="text-[10px] text-center text-slate-500 uppercase tracking-widest leading-relaxed">
                                    En cliquant sur vérifier, votre commande sera enregistrée et traitée par nos conservateurs.
                                </p>
                            </div>

                            <div className="flex items-center gap-4 pt-4 text-xs text-slate-500">
                                <Package className="w-8 h-8 text-indigo-500/50" />
                                <p>Expédition sécurisée et suivie pour tous nos produits premium.</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
