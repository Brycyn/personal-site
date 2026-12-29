import React, { useState } from "react";
import Page from "../../components/Page";
import ContactCTA from "../../components/ContactCTA";
import { projects, ProjectCategory } from "./projectsData";

const filters: { value: ProjectCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "web", label: "Web" },
  { value: "mobile", label: "Mobile" },
];

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const shown = projects.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <Page>
      <section className="pb-24 pt-32 lg:pt-40">
        <div className="wrap">
          <h1 className="title mb-5">My work</h1>
          <p className="max-w-2xl text-xl leading-relaxed text-plum-text">
            Apps and tools I've built with some great teams, from payments at
            Webconnex to mobile and Salesforce projects at Westmont.
          </p>
          <div
            role="group"
            aria-label="Filter projects"
            className="mb-8 mt-10 flex flex-wrap gap-3"
          >
            {filters.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
                className="rounded border border-plum-rule px-5 py-2.5 text-lg font-medium transition-colors hover:border-gold aria-pressed:border-gold aria-pressed:bg-gold aria-pressed:text-gold-ink"
              >
                {label}
              </button>
            ))}
          </div>
          <div className="border-t border-plum-rule">
            {shown.map((p) => (
              <article
                key={p.id}
                className="grid gap-x-12 gap-y-6 border-b border-plum-line py-12 lg:grid-cols-[1fr_1.3fr_18rem]"
              >
                <div>
                  <h2 className="font-display text-4xl font-semibold leading-tight">
                    {p.title}
                  </h2>
                  <p className="mt-2 text-plum-text">
                    {p.category === "web" ? "Web" : "iOS and Android"},{" "}
                    {p.status === "production"
                      ? "in production"
                      : "in development"}
                  </p>
                </div>
                <div className={p.image ? "" : "lg:col-span-2 lg:max-w-2xl"}>
                  <p className="text-lg leading-relaxed text-plum-text">
                    {p.description}
                  </p>
                  <p className="mt-4 font-medium text-gold-soft">
                    {p.technologies.join(", ")}
                  </p>
                  {(p.liveUrl || p.githubUrl) && (
                    <p className="mt-3 flex gap-6 font-semibold text-gold">
                      {p.liveUrl && (
                        <a href={p.liveUrl} className="py-2 underline">
                          Visit {p.title}
                        </a>
                      )}
                      {p.githubUrl && (
                        <a href={p.githubUrl} className="py-2 underline">
                          Code for {p.title}
                        </a>
                      )}
                    </p>
                  )}
                </div>
                {p.image && (
                  <div className="flex h-72 items-start justify-center overflow-hidden rounded-lg bg-white">
                    <img
                      src={p.image.src}
                      alt={p.image.alt}
                      className={
                        p.image.device === "phone"
                          ? "mt-7 w-48"
                          : "h-full w-full object-contain"
                      }
                    />
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactCTA />
    </Page>
  );
};

export default Projects;
