import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Layout from "./Layout";

test("shows the header, page content and footer links", () => {
  render(
    <MemoryRouter>
      <Layout>
        <p>Page content</p>
      </Layout>
    </MemoryRouter>
  );
  expect(screen.getByRole("navigation", { name: "Main" })).toBeInTheDocument();
  expect(screen.getByText("Page content")).toBeInTheDocument();
  expect(screen.getByText(/© \d{4} Brycyn Gossett/)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/Brycyn"
  );
  expect(screen.getByRole("link", { name: "LinkedIn" })).toBeInTheDocument();
});
