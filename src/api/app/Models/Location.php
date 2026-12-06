<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;



#[Fillable([
    'name',
    'address',
    'city',
    'province',
    'latitude',
    'longitude',
])]
class Location extends Model
{

    protected $casts = [
        'latitude' => 'float',
        'longitude' => 'float',
    ];

    public function events()
    {
        return $this->hasMany(OtakuEvent::class);
    }
}
