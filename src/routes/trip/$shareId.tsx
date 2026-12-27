import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { CopyPlus, RefreshCw } from "lucide-react";
import { toast } from "sonner";

import { Container, EmptyState, PageHeader } from "@/components/site/Layout";
import { TripView } from "@/components/planner/TripView";
import { Button } from "@/components/ui/button";
import { destinationById } from "@/content/destinations";
import { photoFor } from "@/content/media";
import { journal, uid } from "@/lib/journal";
import { fetchSharedTrip, SHARE_ID } from "@/lib/journal-remote";
import { dayDate } from "@/lib/planner";

export const Route = createFileRoute("/trip/$shareId")({
  loader: async ({ params }) => {
    if (!SHARE_ID.test(params.shareId)) throw notFound();
    const trip = await fetchSharedTrip(params.shareId);
    if (!trip) throw notFound();
    return { trip };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.trip.title} — a shared trip | Bharat Darshan`
          : "Shared trip | Bharat Darshan",
      },
      // Shared links are private-by-obscurity; keep them out of search results.
      { name: "robots", content: "noindex" },
      ...(loaderData
        ? [
            {
              name: "description",
              content: `A ${loaderData.trip.days.length}-day India itinerary shared from Bharat Darshan.`,
            },
          ]
        : []),
    ],
  }),
  component: SharedTripPage,
  notFoundComponent: () => (
    <Container className="pt-40 pb-24">
      <EmptyState
        title="This trip isn't shared any more"
        text="The link may be mistyped, or its owner has stopped sharing it."
        action={
          <Button asChild>
            <Link to="/plan">Plan your own trip</Link>
          </Button>
        }
      />
    </Container>
  ),
  errorComponent: ({ reset }) => (
    <Container className="pt-40 pb-24">
      <EmptyState
        title="We couldn't load this trip"
        text="Check your connection and try again."
        action={
          <Button onClick={reset}>
            <RefreshCw className="size-4" /> Try again
          </Button>
        }
      />
    </Container>
  ),
});

function SharedTripPage() {
  const { trip } = Route.useLoaderData();
  const navigate = useNavigate();
  const first = destinationById.get(trip.days[0]?.destId ?? "");
  const start = dayDate(trip, 0);

  const saveCopy = () => {
    const copy = { ...trip, id: uid(), shareId: undefined, createdAt: new Date().toISOString() };
    journal.saveItinerary(copy);
    toast.success("A copy is in your travel journal", {
      action: {
        label: "Edit it",
        onClick: () => navigate({ to: "/plan", search: { edit: copy.id } }),
      },
    });
  };

  return (
    <>
      <PageHeader
        eyebrow="A shared trip"
        title={trip.title}
        text={`${trip.days.length} days${
          Number.isNaN(start.getTime())
            ? ""
            : `, from ${start.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}`
        }. Planned with the Bharat Darshan trip planner.`}
        photo={first ? photoFor(first.wiki) : undefined}
        crumbs={[{ label: "Shared trip" }]}
      >
        <Button onClick={saveCopy} className="rounded-full">
          <CopyPlus className="size-4" /> Save a copy to my journal
        </Button>
      </PageHeader>
      <Container className="py-12">
        <TripView trip={trip} />
      </Container>
    </>
  );
}
