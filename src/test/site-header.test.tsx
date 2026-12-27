import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SiteHeader } from "@/components/site/SiteHeader";

// The search list measures itself, which jsdom cannot do.
vi.stubGlobal(
  "ResizeObserver",
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
);
Element.prototype.scrollIntoView = () => undefined;

function renderHeader(path: string) {
  const root = createRootRoute({ component: SiteHeader });
  const page = createRoute({ getParentRoute: () => root, path: "$", component: () => null });
  const router = createRouter({
    routeTree: root.addChildren([page]),
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  render(<RouterProvider router={router as never} />);
}

describe("site header", () => {
  it("loads search on first use, from the button or the keyboard", async () => {
    renderHeader("/explore");
    const button = await screen.findByRole("button", { name: "Search (Ctrl K)" });
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(button);
    expect(await screen.findByRole("dialog", {}, { timeout: 10000 })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    await vi.waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
  }, 20000);

  it("links to the same page in the other language", async () => {
    renderHeader("/hi/explore");
    expect(await screen.findByRole("link", { name: "Read in English" })).toHaveAttribute(
      "href",
      "/explore",
    );
    expect(screen.getByRole("link", { name: "भारत दर्शन" })).toHaveAttribute("href", "/hi");
  });
});
