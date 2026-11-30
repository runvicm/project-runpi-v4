import { Container, Group, Pagination, SimpleGrid, Text } from "@mantine/core";
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { env } from "cloudflare:workers";
import { Suspense } from "react";
import { Await, useLoaderData, useSearchParams, type LoaderFunctionArgs } from "react-router";
import DevlogCard, { type DevLogProps } from "~/components/ui/DevlogCard";
import DevlogGridSkeleton from "~/components/ui/DevlogGridSkeleton";
import { OG_DESCRIPTION, SITE_CONFIG } from "~/constant";
import classes from "~/themes/PostCard.module.css"
import { createMeta } from "~/utils/seo";


interface DevlogDataProps {
  devlogs: DevLogProps[];
  currentPage: number;
  totalPages: number;
}


export function meta() {
  return createMeta({
    title: `${SITE_CONFIG.title} - Homepage`,
    description: `${OG_DESCRIPTION}`,
    type: "website"
  });
}


export function loader({ request }: LoaderFunctionArgs) {
  const API_URL = env.API_URL;
  const url = new URL(request.url);
  const page = url.searchParams.get("page") || "1";
  const key = `devlog:entries:page:${page}`; // one key per page

  const devlogData = fetch(`${API_URL}/api/devlog/entries?page=${page}`, {
    signal: AbortSignal.timeout(3000),
  })
    .then(async (res) => {
      if (!res.ok) throw new Error(`API error: ${res.status}`);

      const result = (await res.json()) as {
        data: DevLogProps[];
        current_page: number;
        last_page: number;
      };

      const data: DevlogDataProps = {
        devlogs: result.data,
        currentPage: result.current_page,
        totalPages: result.last_page,
      };

      // a failed save must NOT trigger the fallback
      try {
        await env.KV.put(key, JSON.stringify(data));
      } catch {}

      return data;
    })
    .catch(async () => {
      try {
        const cached = await env.KV.get<DevlogDataProps>(key, { type: "json" });
        if (cached) return cached;
      } catch {}

      // no cache either: reject so your "Failed to load" UI still shows
      throw new Error("API down and no cache");
    });

  return { devlogData };
}


export default function Index() {
  const { devlogData } = useLoaderData<{ devlogData: DevlogDataProps }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const handlePageChange = (newPage: number) => {
    setSearchParams({ page: String(newPage) });
  };

  return (
    <Suspense fallback={<DevlogGridSkeleton />}>
      <Await
        resolve={devlogData}
         errorElement={
      <Container size={1180} className={classes.gridwrapper}>
        <Text c="red">Failed to load devlog entries.</Text>
      </Container>
    }

      >
        {(devlogData) => (
          <Container size={1180} className={classes.gridwrapper}>
            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg" verticalSpacing="lg">
              {devlogData.devlogs.map((devlog) => (
                <DevlogCard key={devlog.slug} devlog={devlog} />
              ))}
            </SimpleGrid>

            <Pagination.Root total={devlogData.totalPages} value={devlogData.currentPage} onChange={handlePageChange}>
              <Group justify="space-between" className={classes.pager}>
                <Pagination.Previous
                  className={classes.pagerBtn}
                  icon={() => <><IconArrowLeft size={12} /> prev</>}
                />
                <Text size="xs" c="dimmed" className={classes.mono}>
                  page {devlogData.currentPage} of {devlogData.totalPages}
                </Text>
                <Pagination.Next
                  className={classes.pagerBtn}
                  icon={() => <>next <IconArrowRight size={12} /></>}
                />
              </Group>
            </Pagination.Root>
          </Container>
        )}
      </Await>
    </Suspense>
  );
}