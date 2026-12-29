import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Projects from "./Projects";
import { projects } from "./projectsData";

test("shows every project, then filters by type", () => {
  render(
    <MemoryRouter>
      <Projects />
    </MemoryRouter>
  );
  expect(screen.getAllByRole("article")).toHaveLength(projects.length);

  const mobile = screen.getByRole("button", { name: "Mobile" });
  fireEvent.click(mobile);
  expect(mobile).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByText("Westmont College app")).toBeInTheDocument();
  expect(
    screen.queryByText("Webconnex account manager")
  ).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "All" }));
  expect(screen.getAllByRole("article")).toHaveLength(projects.length);
});
