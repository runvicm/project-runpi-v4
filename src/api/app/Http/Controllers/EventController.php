<?php

namespace App\Http\Controllers;

use App\Models\EventSubmission;
use App\Models\OtakuEvent;
use Carbon\Carbon;
use Illuminate\Http\Request;

class EventController extends Controller
{
    public function otakuList()
    {
        $otakuList = OtakuEvent::with('tags')
            ->where('status', 'active')
            ->whereDate('end_date', '>=', today())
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
            'summary'       => $otakuEvent->summary,
            'description'   => $otakuEvent->description,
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
            'tags' => $otakuEvent->tags->pluck('name')->values(),
            'latitude'      => $otakuEvent->location->latitude,
            'longitude'      => $otakuEvent->location->longitude,

            ...(filled($otakuEvent->price) ? ['price' => $otakuEvent->price] : []),
            ...(filled($otakuEvent->ticket_url) ? ['ticket_url' => $otakuEvent->ticket_url] : []),

        ];

        return response()->json($eventData);
    }


    public function submission(Request $request)
    {

        $data = $request->validate([
            'name'  => ['required', 'string', 'max:255'],
            'date'  => ['required', 'string', 'max:100'],
            'venue' => ['required', 'string', 'max:500'],
        ]);

        EventSubmission::create($data);

        return response()->json(['message' => 'Thanks!'], 201);
    }
}
