<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $query = Order::with(['items.product', 'user']);

        if (!$user->isAdmin()) {
            $query->where('user_id', $user->id);
        }

        $orders = $query->latest()->get();

        $view = $user->isAdmin() ? 'Admin/Orders' : 'Orders';

        return Inertia::render($view, [
            'orders' => $orders->map(fn (Order $order) => [
                'id' => $order->id,
                'client' => $order->user->name,
                'total' => $order->total_amount,
                'status' => $order->status ?? 'En attente',
                'created_at' => $order->created_at->format('d/m/Y'),
                'items' => $order->items->map(fn($item) => [
                    'name' => $item->product?->name ?? 'Produit supprimé',
                    'quantity' => $item->quantity,
                    'price' => $item->unit_price,
                ]),
            ]),
            'isAdmin' => $user->isAdmin(),
        ]);
    }

    public function update(Request $request, \App\Models\Order $order)
    {
        $request->validate([
            'status' => 'required|string|in:En attente,Traitee,Livree,Annulee',
        ]);

        $order->update(['status' => $request->status]);

        return redirect()->back()->with('success', 'Statut de la commande mis à jour.');
    }
    public function store(Request $request)
    {
        $cart = Session::get('cart', []);

        if (empty($cart)) {
            return response()->json(['error' => 'Panier vide'], 400);
        }

        $total = collect($cart)->sum(fn($item) => $item['price'] * $item['quantity']);

        $order = Order::create([
            'user_id' => Auth::id(),
            'status' => 'En attente',
            'order_date' => now(),
            'total_amount' => $total,
        ]);

        foreach ($cart as $item) {
            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $item['id'],
                'quantity' => $item['quantity'],
                'unit_price' => $item['price'],
            ]);

            // Update stock
            $product = Product::find($item['id']);
            $product->decrement('stock', $item['quantity']);
        }

        Session::forget('cart');

        if ($request->wantsJson()) {
            return response()->json(['message' => 'Commande créée avec succès', 'redirect' => route('orders.index')]);
        }

        return redirect()->route('orders.index')->with('success', 'Votre commande a été archivée.');
    }
}
