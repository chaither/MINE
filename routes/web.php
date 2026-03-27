<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Models\Product;
use App\Models\Sale;

Route::get('/', function () {
    return redirect()->route('login');
});

Route::get('/dashboard', function () {
    $recentlyScanned = Sale::with('product')
        ->latest('created_at')
        ->take(10)
        ->get()
        ->map(function ($sale) {
            return [
                'name' => $sale->product->name,
                'category' => $sale->product->category,
                'sku' => $sale->product->sku,
                'price' => '$' . number_format($sale->unit_price, 2),
                'time' => $sale->created_at->format('H:i:s'),
            ];
        });

    return Inertia::render('Dashboard', [
        'recentlyScanned' => $recentlyScanned
    ]);
})->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/register-pos', function () {
    return Inertia::render('Register');
})->middleware(['auth', 'verified'])->name('register.pos');

Route::get('/inventory-pos', function () {
    $products = Product::all()->map(function ($p) {
        return [
            'name' => $p->name,
            'sku' => $p->sku,
            'category' => $p->category,
            'stock' => $p->stock,
            'total' => $p->total_stock,
            'price' => '$' . number_format($p->price, 2),
            'status' => $p->status,
        ];
    });

    return Inertia::render('Inventory', [
        'products' => $products
    ]);
})->middleware(['auth', 'verified'])->name('inventory.pos');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
