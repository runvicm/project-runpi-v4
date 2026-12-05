<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Model;


#[Fillable([
    'name',
    'slug',
    'start_date',
    'end_date',
    'time',
    'venue',
    'status'
])]
#[Hidden([
    'id',
    'created_at',
    'updated_at',
])]
class OtakuEvent extends Model
{
    public function tags()
    {
        return $this->belongsToMany(
            OtakuTag::class,
            'otaku_event_tag',
            'event_id',
            'tag_id'
        )->withTimestamps();
    }
}
