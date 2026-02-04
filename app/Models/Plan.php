<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Plan extends Model
{

    protected $casts = [
        'features' => 'array',
    ];

    protected $fillable = [
        'vendor_id',
        'name',
        'price',
        'duration',
        'duration_unit',
        'description',
        'features',
    ];

    public function vendor()
    {
        return $this->belongsTo(Vendor::class);
    }
}
