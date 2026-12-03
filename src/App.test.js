import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import App from "./App";
import { filterVideos, readLibrary } from "./frame/Frame";
import catalog from "./frame/catalog.json";
beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, "", "/");
  window.scrollTo = jest.fn();
});
test("search and category combine against verified video metadata", () => {
  expect(filterVideos(catalog, "fireship", "Development")).toHaveLength(3);
  expect(filterVideos(catalog, "fireship", "Animation")).toHaveLength(0);
});
test("saved videos survive reload and can be removed", () => {
  render(<App />);
  fireEvent.click(
    screen.getByRole("button", {
      name: "Add to watch later: React in 100 Seconds",
    }),
  );
  fireEvent.click(screen.getByRole("button", { name: "Watch later 1" }));
  expect(
    screen.getByRole("button", { name: "Watch React in 100 Seconds" }),
  ).toBeInTheDocument();
  cleanup();
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Watch later 1" }));
  fireEvent.click(
    screen.getByRole("button", {
      name: "Remove from watch later: React in 100 Seconds",
    }),
  );
  expect(screen.getByText("A little room for discovery")).toBeInTheDocument();
});
test("search shows real matches and a recoverable empty state", () => {
  render(<App />);
  fireEvent.change(screen.getByRole("textbox", { name: "Search videos" }), {
    target: { value: "nonexistent video" },
  });
  expect(screen.getByText("No matching videos")).toBeInTheDocument();
  fireEvent.click(
    screen.getByRole("button", { name: "Explore the collection" }),
  );
  expect(
    screen.getByRole("heading", { name: /Find your next rabbit hole/ }),
  ).toBeInTheDocument();
});
test("invalid stored values cannot corrupt the library", () => {
  localStorage.setItem(
    "frame-library",
    JSON.stringify({
      saved: "wrong",
      liked: [catalog[0].id, "missing"],
      history: null,
    }),
  );
  expect(readLibrary()).toEqual({
    saved: [],
    liked: [catalog[0].id],
    history: [],
  });
});
test("watch route embeds selected real video and tracks opened videos", () => {
  window.history.replaceState(null, "", "/#watch=Tn6-PIqc4UM");
  render(<App />);
  expect(screen.getByTitle("React in 100 Seconds")).toHaveAttribute(
    "src",
    "https://www.youtube-nocookie.com/embed/Tn6-PIqc4UM?rel=0",
  );
  expect(screen.getByRole("link", { name: "Open on YouTube" })).toHaveAttribute(
    "href",
    "https://www.youtube.com/watch?v=Tn6-PIqc4UM",
  );
  fireEvent.click(screen.getByRole("button", { name: "Like" }));
  expect(screen.getByRole("button", { name: "Liked" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});
