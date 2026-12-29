import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import About from "./About";

test("has every section", () => {
  render(
    <MemoryRouter>
      <About />
    </MemoryRouter>
  );
  for (const name of [
    "A little about me",
    "Where I come from",
    "Road to software engineering",
    "Work experience",
    "Skills and technologies",
    "Education",
    "Certification",
  ]) {
    expect(screen.getByRole("heading", { name })).toBeInTheDocument();
  }
});
