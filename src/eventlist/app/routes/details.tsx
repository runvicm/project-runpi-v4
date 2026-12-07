import type { LoaderFunctionArgs } from 'react-router';

export default function Details({ params }: LoaderFunctionArgs) {
  const { slug } = params;

  return (
    <article id="event-detail" className="scroll-mt-4 pb-16">
      <a href="#y2026" className="btn btn-ghost btn-sm -ml-3 mb-4">
        ← All events
      </a>
      <div className="flex flex-wrap gap-1.5">
        <span className="tag">cosplay</span>
        <span className="tag">booths</span>
        <span className="tag">stage</span>
      </div>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        Anime Event Name 2026
      </h1>
      <p className="mt-2 text-neutral-500">[One-line summary of the event.]</p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[color-mix(in_oklch,var(--color-primary)_12%,white)] text-(--color-primary)">
            <svg
              className="size-4 shrink-0 fill-none stroke-current"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <rect x="4" y="5" width="16" height="16" rx="2" />
              <path d="M4 10h16M9 3v4M15 3v4" />
            </svg>
          </span>
          <div className="min-w-0">
            <div className="text-xs text-neutral-500">Date</div>
            <div className="text-sm font-medium leading-tight">
              Sunday, Dec 6, 2026
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[color-mix(in_oklch,var(--color-primary)_12%,white)] text-(--color-primary)">
            <svg
              className="size-4 shrink-0 fill-none stroke-current"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
          </span>
          <div className="min-w-0">
            <div className="text-xs text-neutral-500">Time</div>
            <div className="text-sm font-medium leading-tight">11am – 8pm</div>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[color-mix(in_oklch,var(--color-primary)_12%,white)] text-(--color-primary)">
            <svg
              className="size-4 shrink-0 fill-none stroke-current"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
          </span>
          <div className="min-w-0">
            <div className="text-xs text-neutral-500">Venue</div>
            <div className="text-sm font-medium leading-tight">
              SMX Convention Center, Pasay City
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[color-mix(in_oklch,var(--color-primary)_12%,white)] text-(--color-primary)">
            <svg
              className="size-4 shrink-0 fill-none stroke-current"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M3 7h18v3a2 2 0 000 4v3H3v-3a2 2 0 000-4z" />
            </svg>
          </span>
          <div className="min-w-0">
            <div className="text-xs text-neutral-500">Entry</div>
            <div className="text-sm font-medium leading-tight">
              [Ticket price]
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <a href="#" className="btn btn-primary w-full sm:w-auto">
          Get tickets
        </a>
        <a href="#" className="btn btn-outline w-full sm:w-auto">
          Add to calendar
        </a>
      </div>

      <h2 className="mt-10 text-lg font-semibold">About</h2>
      <p className="mt-2 max-w-prose leading-relaxed text-neutral-600">
        [Describe the event: what it is, who it is for and what to expect.]
      </p>

      <h2 className="mt-8 text-lg font-semibold">Highlights</h2>
      <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 text-neutral-600">
        <li>[Highlight 1]</li>
        <li>[Highlight 2]</li>
        <li>[Highlight 3]</li>
      </ul>

      <h2 className="mt-8 text-lg font-semibold">Location</h2>
      <div className="mt-3 grid h-44 place-items-center rounded-xl border border-dashed border-neutral-300 text-neutral-500">
        [Map]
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
  );
}
