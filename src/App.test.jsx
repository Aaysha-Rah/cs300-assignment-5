import { render, screen } from "@testing-library/react";
import { expect, test, vi, afterEach } from "vitest";
import { MemoryRouter } from "react-router";
import App from "./App.jsx";

afterEach(() => {
  vi.unstubAllGlobals();
});

const books = [
  {
    id: "books-01",
    title: "Robot Garden",
    creator: "Mina Reed",
    category: "Science fiction",
    minutes: 240,
    description: "A practice book."
  }
];

function mockFetch() {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
    ok: true,
    json: async () => books
  }));
}

test("displays books after loading", async () => {
  mockFetch();

  render(
    <MemoryRouter initialEntries={["/books"]}>
      <App />
    </MemoryRouter>
  );

  expect(await screen.findByText("Robot Garden"))
    .toBeInTheDocument();
});

test("shows not found for an invalid book ID", async () => {
  mockFetch();

  render(
    <MemoryRouter initialEntries={["/books/books-99"]}>
      <App />
    </MemoryRouter>
  );

  expect(await screen.findByText("Book Not Found"))
    .toBeInTheDocument();
});

test("shows not found for an unknown route", () => {
  render(
    <MemoryRouter initialEntries={["/wrong"]}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByText("Page Not Found"))
    .toBeInTheDocument();
});
