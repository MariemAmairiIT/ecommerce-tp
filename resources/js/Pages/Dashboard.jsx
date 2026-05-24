import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { 
    TrendingUp, 
    ShoppingBag, 
    Users, 
    DollarSign,
    ArrowUpRight,
    ArrowDownRight,
    Calendar
} from 'lucide-react';
import { 
    LineChart, 
    Line, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';

export default function Dashboard({ stats, chartData }) {
    const statCards = [
        { 
            label: 'Chiffre d\'Affaires', 
            value: `${stats.revenue?.toLocaleString()} TND`, 
            icon: DollarSign, 
            color: 'bg-emerald-500',
            trend: '+12.5%',
            isUp: true
        },
        { 
            label: 'Commandes Totales', 
            value: stats.orders || 0, 
            icon: ShoppingBag, 
            color: 'bg-indigo-500',
            trend: '+5.2%',
            isUp: true
        },
        { 
            label: 'Produits en Stock', 
            value: stats.products || 0, 
            icon: TrendingUp, 
            color: 'bg-purple-500',
            trend: '-2.1%',
            isUp: false
        },
        { 
            label: 'Panier Moyen', 
            value: `${stats.averageCart?.toLocaleString()} TND`, 
            icon: Users, 
            color: 'bg-amber-500',
            trend: '+0.8%',
            isUp: true
        },
    ];

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-black tracking-tight text-white uppercase">Tableau de Bord</h2>
                    <div className="flex items-center gap-4 bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-sm font-bold">
                        <Calendar className="w-4 h-4 text-indigo-400" />
                        Aujourd'hui, {new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}
                    </div>
                </div>
            }
        >
            <Head title="Dashboard - Admin" />

            <div className="space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {statCards.map((stat, i) => (
                        <div key={i} className="glass-card p-6 rounded-[32px] space-y-4">
                            <div className="flex justify-between items-start">
                                <div className={`w-12 h-12 ${stat.color} rounded-2xl flex items-center justify-center shadow-lg shadow-${stat.color.split('-')[1]}-500/20`}>
                                    <stat.icon className="text-white w-6 h-6" />
                                </div>
                                <div className={`flex items-center gap-1 text-xs font-bold ${stat.isUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                                    {stat.trend}
                                    {stat.isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                </div>
                            </div>
                            <div>
                                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
                                <h3 className="text-3xl font-black text-white mt-1">{stat.value}</h3>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Main Chart */}
                <div className="glass-panel p-8 rounded-[40px] space-y-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-black text-white tracking-tight">Analyse de Performance</h3>
                            <p className="text-slate-500 text-sm">Évolution des revenus et des commandes sur les 7 derniers jours.</p>
                        </div>
                        <div className="flex gap-2">
                             <button className="bg-indigo-600 px-4 py-2 rounded-full text-xs font-bold shadow-lg shadow-indigo-600/20">Revenus</button>
                             <button className="bg-white/5 px-4 py-2 rounded-full text-xs font-bold hover:bg-white/10 transition-all">Commandes</button>
                        </div>
                    </div>

                    <div className="h-[400px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                                <XAxis 
                                    dataKey="date" 
                                    stroke="#64748b" 
                                    fontSize={12} 
                                    tickLine={false} 
                                    axisLine={false} 
                                />
                                <YAxis 
                                    stroke="#64748b" 
                                    fontSize={12} 
                                    tickLine={false} 
                                    axisLine={false}
                                    tickFormatter={(value) => `${value} TND`}
                                />
                                <Tooltip 
                                    contentStyle={{ 
                                        backgroundColor: '#0f172a', 
                                        border: '1px solid #ffffff10', 
                                        borderRadius: '16px',
                                        color: '#fff'
                                    }}
                                    itemStyle={{ color: '#818cf8' }}
                                />
                                <Area 
                                    type="monotone" 
                                    dataKey="revenue" 
                                    stroke="#4f46e5" 
                                    strokeWidth={4}
                                    fillOpacity={1} 
                                    fill="url(#colorRevenue)" 
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                     {/* Recent Activities Placeholder */}
                     <div className="glass-card p-8 rounded-[40px] space-y-6">
                        <h3 className="text-xl font-black text-white uppercase tracking-tight">Activités Récentes</h3>
                        <div className="space-y-6">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600/20 transition-all">
                                        <ShoppingBag className="text-indigo-400 w-5 h-5" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-bold text-white">Nouvelle commande #{1024 + i}</p>
                                        <p className="text-xs text-slate-500">Par Client #{i} • Il y a {i * 10} min</p>
                                    </div>
                                    <span className="text-sm font-black text-emerald-400">+120 TND</span>
                                </div>
                            ))}
                        </div>
                     </div>

                     {/* Top Products Placeholder */}
                     <div className="glass-card p-8 rounded-[40px] space-y-6">
                        <h3 className="text-xl font-black text-white uppercase tracking-tight">Meilleures Ventes</h3>
                        <div className="space-y-6">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-slate-800 rounded-xl overflow-hidden">
                                        <img src={`https://picsum.photos/seed/${i + 10}/100`} className="w-full h-full object-cover" alt="Product" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-bold text-white">Produit Premium {i}</p>
                                        <p className="text-xs text-slate-500">24 unités vendues</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-black text-white">{99 * i} TND</p>
                                        <div className="w-20 h-1.5 bg-white/5 rounded-full mt-2 overflow-hidden">
                                            <div className="h-full bg-indigo-500" style={{ width: `${80 - i * 15}%` }} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                     </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
