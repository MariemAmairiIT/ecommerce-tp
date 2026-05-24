<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Session;
use Inertia\Inertia;

class CartController extends Controller
{
    public function index()
    {
        $cart = Session::get('cart', []);
        $total = array_reduce($cart, fn($sum, $item) => $sum + ($item['price'] * $item['quantity']), 0);

        return Inertia::render('Cart', [
            'cart' => array_values($cart),
            'total' => $total,
        ]);
    }

    public function add(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1',
        ]);

        $product = Product::find($request->product_id);
        $cart = Session::get('cart', []);

        $cart[$request->product_id] = [
            'id' => $product->id,
            'name' => $product->name,
            'price' => $product->price,
            'quantity' => ($cart[$request->product_id]['quantity'] ?? 0) + $request->quantity,
        ];

        Session::put('cart', $cart);

        if ($request->wantsJson()) {
            return response()->json(['message' => 'Produit ajouté au panier']);
        }
        return redirect()->back();
    }

    public function update(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:0',
        ]);

        $cart = Session::get('cart', []);

        if ($request->quantity <= 0) {
            unset($cart[$request->product_id]);
        } else {
            $cart[$request->product_id]['quantity'] = $request->quantity;
        }

        Session::put('cart', $cart);

        if ($request->wantsJson()) {
            return response()->json(['message' => 'Panier mis à jour']);
        }
        return redirect()->back();
    }

    public function remove(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
        ]);

        $cart = Session::get('cart', []);
        unset($cart[$request->product_id]);
        Session::put('cart', $cart);

        return response()->json(['message' => 'Produit retiré du panier']);
    }

    public function get()
    {
        $cart = Session::get('cart', []);
        $total = array_reduce($cart, fn($sum, $item) => $sum + ($item['price'] * $item['quantity']), 0);

        return response()->json([
            'cart' => array_values($cart),
            'total' => $total,
        ]);
    }

    public function clear()
    {
        Session::forget('cart');
        return response()->json(['message' => 'Panier vidé']);
    }
}
