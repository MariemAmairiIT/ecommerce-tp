import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
import { 
    Plus, 
    Search, 
    Trash2, 
    Edit2, 
    Package, 
    Image as ImageIcon, 
    Layers,
    X,
    CheckCircle2,
    Save
} from 'lucide-react';
import { useState } from 'react';

export default function AdminProducts({ products, categories }) {
    const [isAdding, setIsAdding] = useState(false);
    const { data, setData, post, put, delete: destroy, processing, errors, reset } = useForm({
        id: null,
        name: '',
        description: '',
        price: '',
        stock: '',
        category: '',
        image_path: ''
    });

    const [editingId, setEditingId] = useState(null);

    const submit = (e) => {
        e.preventDefault();
        if (editingId) {
            put(route('admin.products.update', editingId), {
                onSuccess: () => {
                    setIsAdding(false);
                    setEditingId(null);
                    reset();
                }
            });
        } else {
            post(route('admin.products.store'), {
                onSuccess: () => {
                    setIsAdding(false);
                    reset();
                }
            });
        }
    };

    const editProduct = (product) => {
        setEditingId(product.id);
        setData({
            id: product.id,
            name: product.name,
            description: product.description,
            price: product.price,
            stock: product.stock,
            category: product.category?.name || '',
            image_path: product.image_path || ''
        });
        setIsAdding(true);
    };

    const deleteProduct = (id) => {
        if (confirm('Voulez-vous vraiment supprimer cet ouvrage ?')) {
            destroy(route('admin.products.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-3xl font-black tracking-tight text-white uppercase">Gestion du Catalogue</h2>
                        <p className="text-slate-500 text-sm">Organisez votre ma3redh et ajoutez de nouveaux trésors.</p>
                    </div>
                    <button 
                        onClick={() => { setIsAdding(!isAdding); setEditingId(null); reset(); }}
                        className="btn-primary flex items-center gap-2 py-3 px-6"
                    >
                        {isAdding ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                        {isAdding ? 'Fermer' : 'Ajouter un Produit'}
                    </button>
                </div>
            }
        >
            <Head title="Admin - Produits" />

            <div className="space-y-12 pb-20">
                {/* Add/Edit Form */}
                {isAdding && (
                    <div className="glass-panel p-10 rounded-[40px] animate-fade-down relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-10 opacity-5">
                            <Plus className="w-40 h-40" />
                        </div>
                        <form onSubmit={submit} className="relative z-10 grid md:grid-cols-2 gap-8">
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Nom de l'Ouvrage</label>
                                    <input 
                                        className="input-field" 
                                        value={data.name} 
                                        onChange={e => setData('name', e.target.value)} 
                                        placeholder="Ex: Le Guide des Maîtres"
                                    />
                                    {errors.name && <div className="text-rose-500 text-xs font-bold">{errors.name}</div>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Description</label>
                                    <textarea 
                                        className="input-field min-h-[120px] py-4" 
                                        value={data.description} 
                                        onChange={e => setData('description', e.target.value)} 
                                        placeholder="Décrivez l'œuvre..."
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Prix (TND)</label>
                                        <input 
                                            type="number" 
                                            className="input-field" 
                                            value={data.price} 
                                            onChange={e => setData('price', e.target.value)} 
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Stock</label>
                                        <input 
                                            type="number" 
                                            className="input-field" 
                                            value={data.stock} 
                                            onChange={e => setData('stock', e.target.value)} 
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Catégorie</label>
                                    <input 
                                        className="input-field" 
                                        value={data.category} 
                                        onChange={e => setData('category', e.target.value)} 
                                        placeholder="Entrez ou choisissez..."
                                        list="category-list"
                                    />
                                    <p className="text-[10px] text-slate-500 italic px-1">Note: Les nouvelles catégories sont créées automatiquement.</p>
                                    <datalist id="category-list">
                                        {categories.map(c => <option key={c} value={c} />)}
                                    </datalist>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Lien de l'Image</label>
                                    <input 
                                        className="input-field" 
                                        value={data.image_path} 
                                        onChange={e => setData('image_path', e.target.value)} 
                                        placeholder="https://..."
                                    />
                                </div>
                                <div className="pt-6">
                                    <button 
                                        disabled={processing}
                                        className="w-full btn-primary py-5 flex items-center justify-center gap-3 text-lg"
                                    >
                                        <Save className="w-6 h-6" />
                                        {editingId ? 'Mettre à Jour' : 'Enregistrer le Produit'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                )}

                {/* Products Table */}
                <div className="glass-panel rounded-[40px] overflow-hidden">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/5">
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-500">Aperçu & Nom</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-500">Catégorie</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-500">Prix</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-500">Stock</th>
                                <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-500 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {products.data.map((product) => (
                                <tr key={product.id} className="group hover:bg-white/[0.02] transition-colors">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-16 bg-slate-800 rounded-lg overflow-hidden flex-shrink-0 shadow-xl shadow-black/40">
                                                <img 
                                                    src={product.image_path || `https://picsum.photos/seed/${product.id}/100`} 
                                                    className="w-full h-full object-cover" 
                                                    alt="" 
                                                />
                                            </div>
                                            <div>
                                                <div className="font-black text-white">{product.name}</div>
                                                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">ID: #{product.id}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] font-black uppercase tracking-widest text-slate-400">
                                            <Layers className="w-3 h-3" />
                                            {product.category?.name || 'Général'}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="font-black text-indigo-400">{product.price} TND</span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-2 h-2 rounded-full ${product.stock > 10 ? 'bg-emerald-500' : 'bg-rose-500'} animate-pulse`} />
                                            <span className="font-bold text-slate-300">{product.stock} unités</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex justify-end gap-2">
                                            <button 
                                                onClick={() => editProduct(product)}
                                                className="p-3 bg-white/5 hover:bg-indigo-600 rounded-xl transition-all hover:text-white"
                                            >
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                            <button 
                                                onClick={() => deleteProduct(product.id)}
                                                className="p-3 bg-white/5 hover:bg-rose-600 rounded-xl transition-all hover:text-white"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
