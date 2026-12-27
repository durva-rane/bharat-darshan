import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { vi } from "vitest";

import { TripView } from "@/components/planner/TripView";
import { fetchSharedTrip } from "@/lib/journal-remote";
import { planTrip, type Itinerary } from "@/lib/planner";

const planned = planTrip({
  destination: "state:kerala",
  startDate: "2027-01-10",
  days: 4,
  travellers: 2,
  budget: 60000,
  interests: ["beach"],
  pace: "balanced",
  comfort: "mid",
});
if (!planned.ok) throw new Error(planned.error);
const trip: Itinerary = planned.itinerary;

describe("shared trip view", () => {
  it("shows every day, the route and the cost without editing controls", async () => {
    const router = createRouter({
      routeTree: createRootRoute({ component: () => <TripView trip={trip} /> }),
      history: createMemoryHistory({ initialEntries: ["/"] }),
    });
    render(<RouterProvider router={router} />);

    expect(await screen.findAllByText(/^Day \d/)).toHaveLength(4);
    expect(screen.getByText("Estimated cost")).toBeInTheDocument();
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("fetchSharedTrip", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("never calls the server for a malformed link", async () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    expect(await fetchSharedTrip("not-a-share-id")).toBeNull();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("asks the public function for exactly that link", async () => {
    const share = "0123456789abcdef0123456789abcdef";
    const fetchSpy = vi.fn(async () => new Response(JSON.stringify(trip)));
    vi.stubGlobal("fetch", fetchSpy);

    expect(await fetchSharedTrip(share)).toMatchObject({ title: trip.title });
    const [url, init] = fetchSpy.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toMatch(/\/rest\/v1\/rpc\/get_shared_trip$/);
    expect(JSON.parse(init.body as string)).toEqual({ share });
  });

  it("treats an unshared link as not found", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("null")),
    );
    expect(await fetchSharedTrip("0123456789abcdef0123456789abcdef")).toBeNull();
  });
});
