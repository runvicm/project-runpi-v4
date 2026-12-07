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



    public function otakuDetail(string $slug)
    {

        $otakuEvent  = OtakuEvent::where('slug', $slug)->with('tags')->firstOrFail();

        // dd($otakuEvent);

        $eventData = [
            'title'         => ucwords($otakuEvent->name),
            'start_date'    => $otakuEvent->start_date,
            'end_date'      => $otakuEvent->end_date,
            'time'          => $otakuEvent->time,
            'venue' => implode(', ', array_filter([
                $otakuEvent->hall,
                $otakuEvent->location->name,
                $otakuEvent->location->address,
                $otakuEvent->location->city,
                $otakuEvent->location->province,
            ])),

            // 'overview' => $otakuEvent->overview,
            // 'content' => $otakuEvent->content,
            // 'published_at' => $otakuEvent->published_at->diffForHumans(),
            // 'date_iso' => $otakuEvent->published_at->format('Y-m-d'),
            // 'view_count' => $otakuEvent->view_count,
            'tags' => $otakuEvent->tags->map(fn($tag) => ['name' => $tag->name]),

        ];

        return response()->json($eventData);
    }
}
