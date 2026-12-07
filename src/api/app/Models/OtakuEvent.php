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
    'hall',
    'summary',
    'description',
    'price',
    'ticket_url',
    'location_id',
    'status'
])]
#[Hidden([
    'id',
    'created_at',
    'updated_at',
])]
class OtakuEvent extends Model
{

    public function location()
    {
        return $this->belongsTo(Location::class);
    }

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
