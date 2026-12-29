import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { links } from "../../content/links";

const navItems = [
  { name: "Work", path: "/personal-site/projects" },
  { name: "About", path: "/personal-site/about" },
];

const linkClass =
  "py-2.5 font-medium text-white underline-offset-8 decoration-2 decoration-gold hover:underline aria-[current=page]:underline";

const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-20 transition-colors duration-200 ${
        scrolled ? "bg-plum" : "bg-transparent"
      }`}
    >
      <div className="wrap flex flex-wrap items-center justify-between gap-x-4 py-3 lg:py-4">
        <Link
          to="/personal-site/"
          className="py-1 font-display text-2xl font-extrabold text-white"
        >
          Brycyn Gossett
        </Link>
        <nav aria-label="Main" className="flex gap-x-5 sm:gap-x-8 sm:text-lg">
          {navItems.map(({ name, path }) => (
            <Link
              key={path}
              to={path}
              aria-current={pathname === path ? "page" : undefined}
              className={linkClass}
            >
              {name}
            </Link>
          ))}
          <a
            href={links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
