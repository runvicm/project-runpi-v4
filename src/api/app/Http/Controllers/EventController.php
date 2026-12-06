<?php

namespace App\Http\Controllers;

use App\Models\OtakuEvent;
use Carbon\Carbon;
use Illuminate\Http\Request;

class EventController extends Controller
{
    public function otakuList()
    {
        $otakuList = OtakuEvent::with('tags')
            ->where('status', 'active')
            ->orderBy('start_date')
            ->get()
            ->groupBy(fn($e) => Carbon::parse($e->start_date)->format('Y'))
            ->map(fn($events, $year) => [
                'year' => (int) $year,
                'months' => $events
                    ->groupBy(fn($e) => Carbon::parse($e->start_date)->format('F'))
                    ->map(fn($list, $month) => [
                        'month' => $month,
                        'eventlist' => $list->map(fn($e) => [
                            'name' => $e->name,
                            'slug' => $e->slug,
                            'start_date' => $e->start_date,
                            'end_date' => $e->end_date,
                            'time' => $e->time,
                            'venue' => $e->location?->name,
                            'status' => $e->status,
                            'tags' => $e->tags->pluck('name')->values(),
                        ])->values(),
                    ])
                    ->values(),
            ])
            ->values();

        return response()->json($otakuList);
    }
}
