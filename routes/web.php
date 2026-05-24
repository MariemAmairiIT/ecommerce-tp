<?php

use App\Http\Controllers\CartController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ProfileController;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;


Route::get('/', function (Request $request) {
    $query = Product::with('category');

    if ($request->filled('category')) {
        $query->whereHas('category', function ($q) use ($request) {
            $q->where('name', $request->category);
        });
    }

    if ($request->filled('search')) {
        $query->where('name', 'like', '%' . $request->search . '%');
    }

    $products = $query->latest()->take(12)->get()->map(fn (Product $product) => [
        'id' => $product->id,
        'name' => $product->name,
        'category' => $product->category?->name ?? 'Catalogue',
        'description' => $product->description,
        'price' => (float) $product->price,
        'oldPrice' => round((float) $product->price * 1.22),
        'rating' => 4.6 + (($product->id % 4) / 10),
        'stock' => $product->stock,
        'badge' => $product->stock < 15 ? 'Stock limite' : 'Disponible',
        'image_path' => $product->image_path,
        'tone' => $product->id % 2 == 0 ? 'from-biblio-oak to-biblio-sepia' : 'from-biblio-walnut to-biblio-ink',
    ]);

    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'products' => $products,
        'categories' => Category::orderBy('name')->pluck('name')->values(),
        'filters' => $request->only(['category', 'search']),
    ]);
});

Route::get('/cart', [CartController::class, 'index'])->name('cart.index');
Route::get('/cart/data', [CartController::class, 'get'])->name('cart.get');
Route::post('/cart/add', [CartController::class, 'add'])->name('cart.add');
Route::put('/cart/update', [CartController::class, 'update'])->name('cart.update');

Route::middleware('auth')->group(function () {
    // Admin Routes
    Route::middleware('admin')->group(function () {
        Route::get('/admin/products', [ProductController::class, 'adminIndex'])->name('admin.products.index');
        Route::post('/admin/products', [ProductController::class, 'store'])->name('admin.products.store');
        Route::put('/admin/products/{product}', [ProductController::class, 'update'])->name('admin.products.update');
        Route::delete('/admin/products/{product}', [ProductController::class, 'destroy'])->name('admin.products.destroy');

        Route::get('/dashboard', function () {
            $products = Product::with('category')->latest()->get()->map(fn (Product $product) => [
                'id' => $product->id,
                'name' => $product->name,
                'category' => $product->category?->name ?? 'Catalogue',
                'description' => $product->description,
                'price' => (float) $product->price,
                'stock' => $product->stock,
                'image_path' => $product->image_path,
                'sold' => 8 + ($product->id * 3),
            ]);

            $orders = \App\Models\Order::with('items')->latest()->get();
            $revenue = $orders->sum(fn($order) => $order->items->sum(fn($item) => $item->unit_price * $item->quantity));
            $totalOrders = $orders->count();
            $totalProducts = Product::count();
            $averageCart = $totalOrders > 0 ? round($revenue / $totalOrders) : 0;
            $chartData = $orders->groupBy(fn($order) => $order->created_at->format('d/m'))
                ->map(fn($group, $date) => [
                    'date' => $date,
                    'revenue' => $group->sum(fn($order) => $order->items->sum(fn($item) => $item->unit_price * $item->quantity)),
                    'orders' => $group->count(),
                ])->values();

            return Inertia::render('Dashboard', [
                'stats' => [
                    'revenue' => $revenue,
                    'orders' => $totalOrders,
                    'products' => $totalProducts,
                    'averageCart' => $averageCart,
                ],
                'chartData' => $chartData,
            ]);
        })->name('dashboard');
    });

    Route::get('/products', [ProductController::class, 'index'])->name('products.index');
    Route::get('/orders', [OrderController::class, 'index'])->name('orders.index');
    Route::post('/orders', [OrderController::class, 'store'])->name('orders.store');
    Route::put('/orders/{order}', [OrderController::class, 'update'])->name('orders.update');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
