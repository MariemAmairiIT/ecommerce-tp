<?php

use App\Http\Controllers\CartController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ProductController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

Route::get('/products', [ProductController::class, 'index'])->name('api.products.index');
Route::get('/products/{product}', [ProductController::class, 'show'])->name('api.products.show');

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/products', [ProductController::class, 'store'])->middleware('admin')->name('api.products.store');
    Route::put('/products/{product}', [ProductController::class, 'update'])->middleware('admin')->name('api.products.update');
    Route::delete('/products/{product}', [ProductController::class, 'destroy'])->middleware('admin')->name('api.products.destroy');

    Route::post('/orders', [OrderController::class, 'store'])->name('api.orders.store');
});
