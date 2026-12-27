// The Hindi explore page: the same page as /explore, with Hindi copy.
import { createFileRoute } from "@tanstack/react-router";

import { ExplorePage } from "@/components/explore/ExplorePage";
import { exploreText } from "@/content/hindi";
import { validateExploreSearch, type ExploreSearch } from "@/lib/explore-search";
import { alternateLinks } from "@/lib/seo";

const { metaTitle, metaDescription } = exploreText.hi;

export const Route = createFileRoute("/hi/explore")({
  validateSearch: validateExploreSearch,
  head: () => ({
    meta: [{ title: metaTitle }, { name: "description", content: metaDescription }],
    links: alternateLinks("/explore"),
  }),
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = Route.useNavigate();
  return (
    <ExplorePage
      search={Route.useSearch()}
      setSearch={(patch: Partial<ExploreSearch>) =>
        navigate({ search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false })
      }
      clearSearch={() => navigate({ search: {}, replace: true })}
    />
  );
}
