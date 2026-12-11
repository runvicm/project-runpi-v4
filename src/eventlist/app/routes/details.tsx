import { env } from 'cloudflare:workers';
import type { LoaderFunctionArgs } from 'react-router';

import { Suspense } from 'react';
import type { Route } from './+types/details';
import { EventDateText } from './_events/EventDate';
import {
  IconCalendar,
  IconClock,
  IconMapPin,
  IconTicket,
} from '@tabler/icons-react';
import { TagColor } from './_events/TagColor';
import { createCalendarLink } from './_events/AddToCalendar';
import ClientMap from './ClientMap';

type OtakuEvent = {
  title: string;

  summary: string;
  description: string;

  slug: string;
  start_date: string;
  end_date: string;
  time: string;
  venue: string;

  price?: string;
  ticket_link?: string;
  status: string;
  tags: string[];

  latitude: string;
  longitude: string;
};

export async function loader({ params }: LoaderFunctionArgs) {
  const API_URL = env.API_URL;
  const { slug } = params;
  const key = `event:otaku:${slug}`; // one key per post

  try {
    const res = await fetch(`${API_URL}/api/event/view/${slug}`, {
      signal: AbortSignal.timeout(3000),
    });

    // post does not exist: show 404, do NOT use the cache
    if (res.status === 404) {
      throw new Response('Not found', { status: 404 });
    }
    if (!res.ok) throw new Error(`API error: ${res.status}`);

    const otakuEvent = (await res.json()) as OtakuEvent;

    // a failed save must NOT trigger the fallback
    try {
      await env.KV.put(key, JSON.stringify(otakuEvent));
    } catch {}

    return { otakuEvent };
  } catch (error) {
    // keep the 404 as it is
    if (error instanceof Response) throw error;

    // API down, error, or timeout: use the saved copy
    try {
      const cached = await env.KV.get<OtakuEvent>(key, { type: 'json' });
      if (cached) return { otakuEvent: cached };
    } catch {}

    // no cache either: your error page shows
    throw error;
  }
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData?.otakuEvent) {
    return [{ title: 'Event not found | Event List' }];
  }
  const { otakuEvent } = loaderData;
  const dateText = EventDateText(otakuEvent.start_date, otakuEvent.end_date);

  return [
    { title: `${otakuEvent.title} | Event List` },
    {
      name: 'description',
      content: `${otakuEvent.title} on ${dateText} at ${otakuEvent.venue}. Anime and cosplay event in the Philippines.`,
    },
  ];
}

export default function Details({ loaderData }: Route.MetaArgs) {
  const { otakuEvent } = loaderData;

  const [venueName, ...venueRest] = otakuEvent.venue.split(', ');

  return (
    <Suspense fallback={<p>Loading events...</p>}>
      <article id="event-detail" className="scroll-mt-4 pb-16">
        <a href="/" className="btn btn-ghost btn-sm -ml-3 mb-4">
          ← All events
        </a>
        <div className="flex flex-wrap gap-1.5">
          {otakuEvent.tags.map((tag) => {
            const hex = TagColor(tag);
            return (
              <span
                key={tag}
                className="badge badge-sm font-medium"
                style={{
                  color: hex,
                  backgroundColor: `${hex}1A`,
                  borderColor: `${hex}4D`,
                }}
              >
                {tag}
              </span>
            );
          })}
        </div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          {otakuEvent.title}
        </h1>
        <p className="mt-2 text-neutral-500">{otakuEvent.summary}</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[color-mix(in_oklch,var(--color-primary)_12%,white)] text-(--color-primary)">
              <IconCalendar />
            </span>
            <div className="min-w-0">
              <div className="text-xs text-neutral-500">Date</div>
              <div className="text-sm font-medium leading-tight">
                {EventDateText(otakuEvent.start_date, otakuEvent.end_date)}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[color-mix(in_oklch,var(--color-primary)_12%,white)] text-(--color-primary)">
              <IconClock />
            </span>
            <div className="min-w-0">
              <div className="text-xs text-neutral-500">Time</div>
              <div className="text-sm font-medium leading-tight">
                {otakuEvent.time}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-3 sm:col-span-2">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[color-mix(in_oklch,var(--color-primary)_12%,white)] text-(--color-primary)">
              <IconMapPin />
            </span>
            <div className="min-w-0">
              <div className="text-xs text-neutral-500">Venue</div>

              <div className="text-sm font-medium leading-tight">
                {venueName}
              </div>
              <div className="text-xs text-neutral-500">
                {venueRest.join(', ')}
              </div>
            </div>
          </div>
          {otakuEvent.price && (
            <div className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-3 sm:col-span-2">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[color-mix(in_oklch,var(--color-primary)_12%,white)] text-(--color-primary)">
                <IconTicket />
              </span>
              <div className="min-w-0">
                <div className="text-xs text-neutral-500">Ticket Price</div>
                <div className="text-sm font-medium leading-tight whitespace-pre-line">
                  {formatPrice(otakuEvent.price)}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {otakuEvent.ticket_link && (
            <a
              href={otakuEvent.ticket_link}
              className="btn btn-primary w-full sm:w-auto"
            >
              Get tickets
            </a>
          )}
          <a
            href={createCalendarLink(otakuEvent)}
            download={`${otakuEvent.title.toLowerCase().replace(/\s+/g, '-')}.ics`}
            className="btn btn-outline w-full sm:w-auto"
          >
            Add to calendar
          </a>
        </div>

        <h2 className="mt-10 text-lg font-semibold">About</h2>
        <p className="mt-2 max-w-prose leading-relaxed text-neutral-600">
          {otakuEvent.description}
        </p>

        {/* <h2 className="mt-8 text-lg font-semibold">Highlights</h2>
        <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 text-neutral-600">
          <li>[Highlight 1]</li>
          <li>[Highlight 2]</li>
          <li>[Highlight 3]</li>
        </ul> */}

        <h2 className="mt-8 text-lg font-semibold">Location</h2>
        <div className="mt-3 grid h-80 place-items-center rounded-xl border border-dashed border-neutral-300 text-neutral-500">
          <ClientMap
            position={[
              Number(otakuEvent.latitude),
              Number(otakuEvent.longitude),
            ]}
            venueName={venueName}
          />
        </div>

        {/* <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-white p-4">
        <div>
        <div className="text-xs text-neutral-500">Organizer</div>
        <div className="font-medium">[Organizer name]</div>
        </div>
        <a href="#" className="btn btn-sm btn-outline">
        Visit page →
        </a>
        </div> */}
      </article>
    </Suspense>
  );
}

export function formatPrice(price: string) {
  return price
    .replace(
      /\d[\d,]*(\.\d+)?/g,
      (n) => `₱${Number(n.replace(/,/g, '')).toLocaleString('en-PH')}`
    )
    .replace(/(₱[\d,]+)\s*-\s*(₱)/g, '$1 – $2');
}
