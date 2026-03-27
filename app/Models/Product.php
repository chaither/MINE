<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = [
        'name',
        'sku',
        'category',
        'price',
        'stock',
        'total_stock',
        'status',
    ];

    public function sales()
    {
        return $this->hasMany(Sale::class);
    }
}
