import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "./Home";

test("introduces Brycyn and links to his work", () => {
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>
  );
  expect(
    screen.getByRole("heading", { level: 1, name: /love building things/i })
  ).toBeInTheDocument();
  expect(screen.getAllByRole("article")).toHaveLength(4);
  expect(screen.getByRole("link", { name: "See my work" })).toHaveAttribute(
    "href",
    "#work"
  );
  expect(screen.getByRole("link", { name: "Email me" })).toHaveAttribute(
    "href",
    "mailto:brycyn8@gmail.com"
  );
});
