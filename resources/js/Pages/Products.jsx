import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { ShoppingCart, Search, Filter, Star, Heart, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Products({ auth, products, categories, filters }) {
    const [search, setSearch] = useState(filters.search || '');
    const [activeCategory, setActiveCategory] = useState(filters.category || '');
    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {
        fetch(route('cart.get'))
            .then(res => res.json())
            .then(data => setCartCount(data.cart.length));
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('products.index'), { search, category: activeCategory }, { preserveState: true });
    };

    const handleCategoryChange = (cat) => {
        const newCat = activeCategory === cat ? '' : cat;
        setActiveCategory(newCat);
        router.get(route('products.index'), { search, category: newCat }, { preserveState: true });
    };

    const addToCart = (productId) => {
        router.post(route('cart.add'), {
            product_id: productId,
            quantity: 1
        }, {
            preserveScroll: true,
            onSuccess: () => {
                fetch(route('cart.get'))
                    .then(res => res.json())
                    .then(data => setCartCount(data.cart.length));
            }
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        <h2 className="text-3xl font-black tracking-tight text-white uppercase">Catalogue</h2>
                        <p className="text-slate-500 text-sm">Découvrez nos produits d'exception selectionnés pour vous.</p>
                    </div>
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-indigo-500 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                        <button className="relative bg-slate-900 border border-white/10 p-3 rounded-full hover:bg-slate-800 transition-all">
                            <ShoppingCart className="w-6 h-6 text-indigo-400" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            }
        >
            <Head title="Catalogue de Produits" />

            <div className="space-y-12 pb-20">
                {/* Search & Filters */}
                <div className="flex flex-col md:flex-row gap-6">
                    <form onSubmit={handleSearch} className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                        <input 
                            className="input-field pl-12" 
                            placeholder="Rechercher un produit d'exception..." 
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </form>
                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
                        <button 
                            onClick={() => handleCategoryChange('')}
                            className={`px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${!activeCategory ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'bg-white/5 text-slate-500 border border-white/10 hover:bg-white/10'}`}
                        >
                            Tous
                        </button>
                        {categories.map(cat => (
                            <button 
                                key={cat}
                                onClick={() => handleCategoryChange(cat)}
                                className={`px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${activeCategory === cat ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'bg-white/5 text-slate-500 border border-white/10 hover:bg-white/10'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {products.data.map((product) => (
                        <div key={product.id} className="glass-card rounded-[40px] overflow-hidden group flex flex-col h-full">
                            <div className="aspect-[4/5] relative overflow-hidden bg-slate-800">
                                <img 
                                    src={product.image_path || `https://picsum.photos/seed/${product.id}/600`} 
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                                    alt={product.name}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                
                                <div className="absolute top-6 left-6 flex flex-col gap-2">
                                    <div className="glass-panel px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                                        {product.category?.name || 'Général'}
                                    </div>
                                    {product.stock < 10 && (
                                        <div className="bg-rose-500 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-white shadow-lg">
                                            Dernières pièces
                                        </div>
                                    )}
                                </div>

                                <button className="absolute top-6 right-6 p-3 glass-panel rounded-full hover:bg-rose-500 hover:text-white transition-all">
                                    <Heart className="w-5 h-5" />
                                </button>

                                <div className="absolute bottom-6 left-6 right-6 translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                                    <button 
                                        onClick={() => addToCart(product.id)}
                                        className="w-full btn-primary py-4"
                                    >
                                        Réserver Maintenant
                                    </button>
                                </div>
                            </div>

                            <div className="p-8 flex flex-col flex-1 justify-between gap-6">
                                <div className="space-y-3">
                                    <div className="flex justify-between items-start">
                                        <h3 className="text-2xl font-black tracking-tight group-hover:text-indigo-400 transition-colors">{product.name}</h3>
                                        <div className="flex items-center gap-1 text-amber-400">
                                            <Star fill="currentColor" className="w-4 h-4" />
                                            <span className="text-xs font-black">4.9</span>
                                        </div>
                                    </div>
                                    <p className="text-slate-500 text-sm line-clamp-3 leading-relaxed italic">
                                        "{product.description}"
                                    </p>
                                </div>
                                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                    <span className="text-3xl font-black text-white">{product.price} <span className="text-sm text-slate-500">TND</span></span>
                                    <button 
                                        onClick={() => addToCart(product.id)}
                                        className="p-3 bg-white/5 hover:bg-indigo-600 rounded-2xl hover:text-white transition-all text-slate-400"
                                    >
                                        <ShoppingCart className="w-6 h-6" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {products.data.length === 0 && (
                    <div className="text-center py-40 glass-card rounded-[40px] space-y-6">
                        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                            <Search className="w-12 h-12 text-slate-600" />
                        </div>
                        <h3 className="text-2xl font-black text-white uppercase tracking-tight">Aucun résultat trouvé</h3>
                        <p className="text-slate-500 max-w-sm mx-auto">
                            Désolé, nous n'avons pas trouvé de produits correspondant à votre recherche. Essayez d'autres mots-clés ou catégories.
                        </p>
                        <button 
                            onClick={() => { setSearch(''); setActiveCategory(''); router.get(route('products.index')) }}
                            className="btn-secondary"
                        >
                            Réinitialiser les filtres
                        </button>
                    </div>
                )}

                {/* Pagination Placeholder */}
                {products.meta.last_page > 1 && (
                    <div className="flex justify-center gap-2 pt-10">
                        {/* Pagination links would go here */}
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
