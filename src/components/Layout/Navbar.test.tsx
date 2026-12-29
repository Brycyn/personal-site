import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Navbar from "./Navbar";

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Navbar />
    </MemoryRouter>
  );

test("links to every page and the resume", () => {
  renderAt("/personal-site/");
  for (const [name, path] of [
    ["Brycyn Gossett", "/personal-site/"],
    ["Work", "/personal-site/projects"],
    ["About", "/personal-site/about"],
  ]) {
    expect(screen.getByRole("link", { name })).toHaveAttribute("href", path);
  }
  expect(screen.getByRole("link", { name: "Resume" })).toBeInTheDocument();
});

test("marks the current page", () => {
  renderAt("/personal-site/about");
  expect(screen.getByRole("link", { name: "About" })).toHaveAttribute(
    "aria-current",
    "page"
  );
  expect(screen.getByRole("link", { name: "Work" })).not.toHaveAttribute(
    "aria-current"
  );
});
