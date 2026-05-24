<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function adminIndex(Request $request)
    {
        $products = Product::with('category')->latest()->paginate(20)->withQueryString();
        $categories = \App\Models\Category::all();

        return Inertia::render('Admin/Products', [
            'products' => [
                'data' => $products->items(),
                'meta' => [
                    'current_page' => $products->currentPage(),
                    'last_page' => $products->lastPage(),
                    'total' => $products->total(),
                ],
            ],
            'categories' => $categories->pluck('name'),
        ]);
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Product::with('category');

        if ($request->filled('category')) {
            $query->whereHas('category', function ($q) use ($request) {
                $q->where('name', $request->category);
            });
        }

        if ($request->filled('search')) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }

        if ($request->filled('min_price')) {
            $query->where('price', '>=', $request->min_price);
        }

        if ($request->filled('max_price')) {
            $query->where('price', '<=', $request->max_price);
        }

        $products = $query->latest()->paginate(12)->withQueryString();
        $categories = \App\Models\Category::all();

        return Inertia::render('Products', [
            'products' => [
                'data' => $products->items(),
                'links' => $products->linkCollection(),
                'meta' => [
                    'current_page' => $products->currentPage(),
                    'last_page' => $products->lastPage(),
                    'total' => $products->total(),
                ],
            ],
            'categories' => $categories->pluck('name'),
            'filters' => $request->only(['category', 'search', 'min_price', 'max_price']),
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(Product $product)
    {
        return response()->json([
            'id' => $product->id,
            'name' => $product->name,
            'category' => $product->category?->name ?? 'Catalogue',
            'description' => $product->description,
            'price' => (float) $product->price,
            'stock' => $product->stock,
            'image_path' => $product->image_path,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'category' => 'nullable|string',
            'image_path' => 'nullable|string',
        ]);

        if ($request->has('category')) {
            $category = \App\Models\Category::firstOrCreate(['name' => $request->category]);
            $data['category_id'] = $category->id;
        }

        Product::create($data);

        return redirect()->back()->with('success', 'Produit ajouté avec succès.');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Product $product)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'category' => 'nullable|string',
            'image_path' => 'nullable|string',
        ]);

        if ($request->has('category')) {
            $category = \App\Models\Category::firstOrCreate(['name' => $request->category]);
            $data['category_id'] = $category->id;
        }

        $product->update($data);

        return redirect()->back()->with('success', 'Produit modifié avec succès.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
        $product->delete();

        return redirect()->back()->with('success', 'Produit supprimé avec succès.');
    }
}
