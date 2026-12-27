import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/landing/HomePage";
import { homeText } from "@/content/hindi";
import { alternateLinks, jsonLdScript, websiteSchema } from "@/lib/seo";

const { metaTitle, metaDescription } = homeText.hi;

// The Hindi home page: the same page as /, with Hindi copy.
export const Route = createFileRoute("/hi/")({
  loader: async () => (await import("@/lib/home-data")).homeData(),
  head: () => ({
    meta: [
      { title: metaTitle },
      { name: "description", content: metaDescription },
      { property: "og:title", content: metaTitle },
      { property: "og:description", content: metaDescription },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "hi_IN" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: alternateLinks("/"),
    scripts: [jsonLdScript(websiteSchema())],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <HomePage data={Route.useLoaderData()} />;
}
