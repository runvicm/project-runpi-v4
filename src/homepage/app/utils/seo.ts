import type { MetaDescriptor } from "react-router";
const DEFAULT_OG_IMAGE = "https://projectrunpi.com/assets/og-image.png";

interface SeoProps {
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article" | "profile" | (string & {});
}

export function createMeta({
  title,
  description,
  image = DEFAULT_OG_IMAGE,
  type = "website",
}: SeoProps): MetaDescriptor[] {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: image },
    { property: "og:type", content: type },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
}
