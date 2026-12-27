import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/landing/HomePage";
import { homeText } from "@/content/hindi";
import { alternateLinks, jsonLdScript, websiteSchema } from "@/lib/seo";

const { metaTitle, metaDescription } = homeText.en;

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  loader: async () => (await import("@/lib/home-data")).homeData(),
  head: () => ({
    meta: [
      { title: metaTitle },
      { name: "description", content: metaDescription },
      { property: "og:title", content: metaTitle },
      { property: "og:description", content: metaDescription },
      { property: "og:type", content: "website" },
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
