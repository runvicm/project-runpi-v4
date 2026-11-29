import Hero from "~/components/Hero";
import Project from "~/components/Project";
import Devlog from "~/components/Devlog";
import { createMeta } from "~/utils/seo";
import { OG_DESCRIPTION, SITE_CONFIG } from "~/constants";
import { env } from "cloudflare:workers";

export function meta() {
  return createMeta({
    title: `${SITE_CONFIG.title} - Homepage`,
    description: `${OG_DESCRIPTION}`,
    type: "website"
  });
}

/**
 * Fetch homepage devlogs from the API, with a KV cache fallback.
 *
 * @returns devlogs (promise)
 */
export function loader() {
  const devlog = "devlog:homepage";

  const devlogs = fetch(`${env.API_URL}/api/homepage/devlog`, {
    signal: AbortSignal.timeout(3000), // give up after 3 seconds
  })
    .then(async (res) => {
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const data = await res.json();

      // a failed save must NOT trigger the fallback
      try {
        await env.KV.put(devlog, JSON.stringify(data));
      } catch {}

      return data;
    })
    .catch(async () => {
      // API down, error, or timeout: use the saved copy
      try {
        const cached = await env.KV.get(devlog, { type: "json" });
        return cached ?? [];
      } catch {
        return [];
      }
    });

  return { devlogs };
}


export default function Home() {

  return (
    <>
      <Hero />
      <Project />
      <Devlog />
    </>
  );
}
