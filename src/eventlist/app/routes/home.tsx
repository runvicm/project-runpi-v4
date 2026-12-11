import { Suspense, use, useState } from 'react';
import type { Route } from './+types/home';
import EventList from './_events/EventList';
import { env } from 'cloudflare:workers';
import { useLoaderData } from 'react-router';

export type OtakuEvent = {
  name: string;
  slug: string;
  start_date: string;
  end_date: string;
  time: string;
  venue: string;

  status: string;
  tags: string[];
};

type MonthGroup = { month: string; eventlist: OtakuEvent[] };
export type YearGroup = { year: number; months: MonthGroup[] };

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Event List – Anime & Cosplay Events in the Philippines' },
    {
      name: 'description',
      content:
        'Find anime and cosplay events, conventions and meetups in the Philippines.',
    },
  ];
}
export function loader() {
  const otakulist = 'event:otaku:list';

  const eventlist = fetch(`${env.API_URL}/api/event/list`, {
    signal: AbortSignal.timeout(3000), // give up after 3 seconds
  })
    .then(async (res) => {
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const data = await res.json();

      // a failed save must NOT trigger the fallback
      try {
        await env.KV.put(otakulist, JSON.stringify(data));
      } catch {}

      return data;
    })
    .catch(async () => {
      // API down, error, or timeout: use the saved copy
      try {
        const cached = await env.KV.get(otakulist, { type: 'json' });
        return cached ?? [];
      } catch {
        return [];
      }
    });

  return { eventlist };
}

// export async function loader() {
//   const otakulist = 'event:otaku:list';

//   let eventlist;
//   try {
//     const res = await fetch(`${env.API_URL}/api/event/list`, {
//       signal: AbortSignal.timeout(3000), // give up after 3 seconds
//     });
//     if (!res.ok) throw new Error(`API error: ${res.status}`);
//     eventlist = await res.json();

//     // a failed save must NOT trigger the fallback
//     try {
//       await env.KV.put(otakulist, JSON.stringify(eventlist));
//     } catch {}
//   } catch {
//     // API down, error, or timeout: use the saved copy
//     try {
//       eventlist = (await env.KV.get(otakulist, { type: 'json' })) ?? [];
//     } catch {
//       eventlist = [];
//     }
//   }

//   return { eventlist };
// }

export default function Home() {
  const { eventlist } = useLoaderData<{ eventlist: Promise<YearGroup[]> }>();

  return (
    <>
      <section className="flex flex-col gap-4 pt-8 pb-4">
        <p className="text-sm font-medium text-(--color-primary)">
          Anime x Cosplay x Games x Pop Culture · PH
        </p>
        <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          Every meetup, year by year.
        </h1>
      </section>

      <Suspense fallback={<p>Loading events...</p>}>
        <HomeContent eventlist={eventlist} />
      </Suspense>
    </>
  );
}

function HomeContent({ eventlist }: { eventlist: Promise<YearGroup[]> }) {
  const events = use(eventlist);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);

  const ALL_YEARS = [
    ...new Set((events ?? []).flatMap((year) => year.year ?? [])),
  ];

  const ALL_TAGS = [
    ...new Set(
      events.flatMap((yearItem) =>
        (yearItem.months ?? []).flatMap((m) =>
          (m.eventlist ?? []).flatMap((ev) => ev.tags ?? [])
        )
      )
    ),
  ];

  return (
    <>
      <section className="flex flex-col gap-4 pb-8">
        <form className="filter" aria-label="Filter by year">
          <input
            className="btn btn-sm btn-square rounded-full filter-reset"
            type="reset"
            value="×"
            aria-label="Show all years"
            onClick={() => setSelectedYear(null)}
          />
          {ALL_YEARS.map((year) => (
            <input
              key={year}
              className="btn btn-sm rounded-full"
              type="radio"
              name="year-filter"
              aria-label={String(year)}
              checked={selectedYear === year}
              onChange={() => setSelectedYear(year)}
            />
          ))}
        </form>

        <form className="filter" aria-label="Filter by type">
          <input
            className="btn btn-sm btn-square rounded-full filter-reset"
            type="reset"
            value="×"
            aria-label="Show all"
            onClick={() => setSelectedTag(null)}
          />
          {ALL_TAGS.map((tag) => (
            <input
              key={tag}
              className="btn btn-sm rounded-full"
              type="radio"
              name="filter"
              id={`f-${tag}`}
              aria-label={tag}
              checked={selectedTag === tag}
              onChange={() => setSelectedTag(tag)}
            />
          ))}
        </form>
      </section>

      <EventList selectedTag={selectedTag} selectedYear={selectedYear} />
    </>
  );
}
