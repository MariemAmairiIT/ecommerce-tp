import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import {
    Package,
    Truck,
    CheckCircle2,
    Clock,
    AlertCircle,
    User,
    Calendar,
    ChevronDown,
} from 'lucide-react';
import { useState } from 'react';

export default function AdminOrders({ orders }) {
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [processing, setProcessing] = useState(false);

    const handleStatusUpdate = (orderId, newStatus) => {
        setProcessing(true);
        router.put(route('orders.update', orderId),
            { status: newStatus },
            {
                preserveScroll: true,
                onFinish: () => setProcessing(false),
            }
        );
    };

    const statusConfig = {
        'En attente': { color: 'text-amber-400', bg: 'bg-amber-400/10', icon: Clock, label: 'En attente' },
        'Traitee': { color: 'text-indigo-400', bg: 'bg-indigo-400/10', icon: Package, label: 'En progress' },
        'Livree': { color: 'text-emerald-400', bg: 'bg-emerald-400/10', icon: CheckCircle2, label: 'Delivered' },
        'Annulee': { color: 'text-rose-400', bg: 'bg-rose-400/10', icon: AlertCircle, label: 'Annulée' },
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-black tracking-tight text-indigo-50 uppercase">Gestion des Commandes</h2>
                    <div className="flex bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-sm font-bold text-slate-500">
                        Total: <span className="text-indigo-50 ml-2">{orders.length} commandes</span>
                    </div>
                </div>
            }
        >
            <Head title="Admin - Commandes" />

            <div className="space-y-8 pb-20">
                {/* Orders Table */}
                <div className="glass-panel rounded-[40px] overflow-hidden">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/5">
                                <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-slate-500">ID & Client</th>
                                <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-slate-500">Date</th>
                                <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-slate-500">Articles</th>
                                <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-slate-500">Total</th>
                                <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-slate-500">Statut</th>
                                <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-slate-500">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {orders.map((order) => {
                                const status = statusConfig[order.status] || statusConfig['En attente'];
                                const StatusIcon = status.icon;

                                return (
                                    <tr key={order.id} className="group hover:bg-white/[0.02] transition-colors">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-slate-500">
                                                    <User className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <div className="font-black text-indigo-50">#{order.id}</div>
                                                    <div className="text-xs text-slate-500">{order.client}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-2 text-slate-400 text-sm">
                                                <Calendar className="w-4 h-4" />
                                                {order.created_at}
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 relative">
                                            <button
                                                onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}
                                                className="text-xs font-bold bg-white/5 px-3 py-1 rounded-full hover:bg-white/10 transition-all flex items-center gap-2"
                                            >
                                                {order.items.length} articles <ChevronDown className={`w-3 h-3 transition-transform ${selectedOrder === order.id ? 'rotate-180' : ''}`} />
                                            </button>
                                            {selectedOrder === order.id && (
                                                <div className="absolute z-20 mt-2 p-4 glass-panel rounded-2xl shadow-2xl min-w-[250px] bg-slate-900 border border-white/10">
                                                    <ul className="space-y-2">
                                                        {order.items.map((item, idx) => (
                                                            <li key={idx} className="text-xs flex justify-between gap-4">
                                                                <span className="text-slate-400">{item.name} x{item.quantity}</span>
                                                                <span className="font-bold text-indigo-50">{item.price * item.quantity} TND</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="font-black text-indigo-400 text-lg">{order.total} TND</span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ${status.bg} ${status.color}`}>
                                                <StatusIcon className="w-3.5 h-3.5" />
                                                {status.label}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <select
                                                onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                                                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs font-bold text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 appearance-none cursor-pointer hover:bg-white/10 transition-all"
                                                value={order.status}
                                                disabled={processing}
                                            >
                                                <option value="En attente">En attente</option>
                                                <option value="Traitee">En progress</option>
                                                <option value="Livree">Delivered</option>
                                                <option value="Annulee">Annulée</option>
                                            </select>
                                        </td>
                                    </tr>
                                );
                            })}
                            {orders.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="px-8 py-20 text-center text-slate-500 italic">
                                        Aucune commande pour le moment.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
