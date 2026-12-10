import { env } from 'cloudflare:workers';
import { Form, Link, useActionData } from 'react-router';

export async function action({ request }: { request: Request }) {
  const form = await request.formData();

  const res = await fetch(`${env.API_URL}/api/event/submissions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(Object.fromEntries(form)),
  });

  return { ok: res.ok };
}

export default function SubmitEvent() {
  const result = useActionData<typeof action>();

  if (result?.ok) {
    return (
      <div className="py-8">
        <p>Thanks! We'll review your event.</p>
        <Link to="/" className="btn btn-outline btn-sm mt-4">
          ← Back to home
        </Link>
      </div>
    );
  }

  return (
    <Form method="post" className="flex flex-col gap-4 pb-16">
      <h1 className="text-3xl font-semibold tracking-tight">Submit an event</h1>

      <label>
        <span className="text-sm">Event name</span>
        <input name="name" required className="input w-full" />
      </label>

      <label>
        <span className="text-sm">Date</span>
        <input
          name="date"
          required
          placeholder="Jan 1, 2027"
          className="input w-full"
        />
      </label>

      <label>
        <span className="text-sm">Venue</span>
        <input name="venue" required className="input w-full" />
      </label>

      {result && !result.ok && (
        <p className="text-sm text-error">Please try again.</p>
      )}
      <button type="submit" className="btn btn-primary">
        Submit event
      </button>
    </Form>
  );
}
