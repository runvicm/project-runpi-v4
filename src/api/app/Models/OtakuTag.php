<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Model;


#[Fillable(['name', 'slug'])]
#[Hidden(['id', 'created_at', 'updated_at', 'pivot'])]
class OtakuTag extends Model
{
    public function events()
    {
        return $this->belongsToMany(
            OtakuEvent::class,
            'otaku_event_tag',
            'tag_id',
            'event_id'
        )->withTimestamps();
    }
}
