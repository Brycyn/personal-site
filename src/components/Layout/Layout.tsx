import React from "react";
import Navbar from "./Navbar";
import { links } from "../../content/links";

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main className="flex-grow">{children}</main>
    <footer className="border-t border-plum-line text-plum-text">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8">
        <p>
          © {new Date().getFullYear()} Brycyn Gossett. All rights reserved.
        </p>
        <ul className="flex flex-wrap gap-x-7">
          {[
            ["GitHub", links.github],
            ["LinkedIn", links.linkedin],
            ["Email", links.email],
          ].map(([name, href]) => (
            <li key={name}>
              <a
                href={href}
                className="inline-block py-2.5 font-medium text-white underline-offset-4 hover:underline"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  </div>
);

export default Layout;
