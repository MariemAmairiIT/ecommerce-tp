import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { 
    Package, 
    Truck, 
    CheckCircle2, 
    Clock, 
    AlertCircle,
    Calendar,
    ChevronDown,
    ArrowRight
} from 'lucide-react';
import { useState } from 'react';

export default function Orders({ orders }) {
    const [expandedOrder, setExpandedOrder] = useState(null);

    const statusConfig = {
        'En attente': { color: 'text-amber-400', bg: 'bg-amber-400/10', icon: Clock, label: 'En attente' },
        'Traitee': { color: 'text-indigo-400', bg: 'bg-indigo-400/10', icon: Package, label: 'En cours de traitement' },
        'Livree': { color: 'text-emerald-400', bg: 'bg-emerald-400/10', icon: CheckCircle2, label: 'Livrée' },
        'Annulee': { color: 'text-rose-400', bg: 'bg-rose-400/10', icon: AlertCircle, label: 'Annulée' },
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col gap-1">
                    <h2 className="text-3xl font-black tracking-tight text-white uppercase">Mes Commandes</h2>
                    <p className="text-slate-500 text-sm italic">Suivez l'état de vos acquisitions premium en temps réel.</p>
                </div>
            }
        >
            <Head title="Suivi de Commande" />

            <div className="max-w-4xl mx-auto space-y-8 pb-20">
                {orders.length === 0 ? (
                    <div className="text-center py-40 glass-panel rounded-[40px] space-y-6">
                        <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto text-slate-600">
                            <Package className="w-10 h-10" />
                        </div>
                        <p className="text-slate-500 italic">Vous n'avez pas encore passé de commande.</p>
                    </div>
                ) : (
                    orders.map((order) => {
                        const status = statusConfig[order.status] || statusConfig['En attente'];
                        const StatusIcon = status.icon;
                        const isExpanded = expandedOrder === order.id;

                        return (
                            <div key={order.id} className="glass-panel rounded-[32px] overflow-hidden transition-all duration-500">
                                <div 
                                    className="p-8 flex flex-wrap items-center justify-between gap-8 cursor-pointer hover:bg-white/[0.02] transition-colors"
                                    onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                                >
                                    <div className="flex items-center gap-6">
                                        <div className={`w-16 h-16 ${status.bg} ${status.color} rounded-2xl flex items-center justify-center shadow-lg shadow-black/20`}>
                                            <StatusIcon className="w-8 h-8" />
                                        </div>
                                        <div className="space-y-1">
                                            <div className="text-xs font-bold uppercase tracking-widest text-slate-500">Commande #{order.id}</div>
                                            <div className="text-xl font-black text-white">{status.label}</div>
                                        </div>
                                    </div>

                                    <div className="flex gap-12 text-center">
                                        <div>
                                            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Date</div>
                                            <div className="text-sm font-bold text-slate-300">{order.created_at}</div>
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Articles</div>
                                            <div className="text-sm font-bold text-slate-300">{order.items.length}</div>
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Total</div>
                                            <div className="text-sm font-black text-indigo-400">{order.total} TND</div>
                                        </div>
                                    </div>

                                    <ChevronDown className={`text-slate-500 transition-transform duration-500 ${isExpanded ? 'rotate-180' : ''}`} />
                                </div>

                                {isExpanded && (
                                    <div className="px-8 pb-8 animate-fade-down">
                                        <div className="border-t border-white/5 pt-8 space-y-6">
                                            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-indigo-400">Détails de l'expédition</h4>
                                            
                                            <div className="grid md:grid-cols-2 gap-8">
                                                <div className="space-y-4">
                                                    {order.items.map((item, idx) => (
                                                        <div key={idx} className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                                                            <div className="w-12 h-12 bg-slate-800 rounded-lg overflow-hidden flex-shrink-0">
                                                                <img src={`https://picsum.photos/seed/${idx + 100}/100`} className="w-full h-full object-cover" alt={item.name} />
                                                            </div>
                                                            <div className="flex-1">
                                                                <p className="text-sm font-bold text-white">{item.name}</p>
                                                                <p className="text-xs text-slate-500">{item.quantity} x {item.price} TND</p>
                                                            </div>
                                                            <div className="font-black text-white text-sm">
                                                                {item.price * item.quantity} TND
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>

                                                <div className="glass-card p-6 rounded-3xl space-y-6 relative overflow-hidden">
                                                    <div className="absolute top-0 right-0 p-4 opacity-10">
                                                        <Truck className="w-24 h-24 rotate-[-15deg]" />
                                                    </div>
                                                    <div className="space-y-4 relative z-10">
                                                        <div className="flex items-center gap-3 text-indigo-400">
                                                            <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                                                            <span className="text-xs font-black uppercase tracking-widest">Suivi en direct</span>
                                                        </div>
                                                        <p className="text-sm text-slate-400 leading-relaxed">
                                                            Votre commande est actuellement dans notre centre de logistique. Notre équipe prépare votre colis avec le plus grand soin.
                                                        </p>
                                                        <div className="pt-4 flex items-center gap-2 text-xs font-bold text-white">
                                                            En savoir plus <ArrowRight className="w-4 h-4" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}
            </div>
        </AuthenticatedLayout>
    );
}
