import React from "react";
import { Link } from "react-router-dom";
import Page from "../../components/Page";
import ContactCTA from "../../components/ContactCTA";
import { projects } from "../Projects/projectsData";
import Dunk from "../../assets/MidnightMadness.jpg";
import Headshot from "../../assets/Headshot.jpg";

const payments = projects.filter((p) =>
  ["payment-plans", "account-manager"].includes(p.id)
);
const apps = projects.filter((p) =>
  ["westmont-app", "food-finder"].includes(p.id)
);

const Home: React.FC = () => (
  <Page>
    <section className="relative flex min-h-[min(52rem,100svh)] flex-col justify-end overflow-hidden bg-plum">
      <img
        src={Dunk}
        alt="Brycyn in mid-air on a dunk, in front of a packed gym"
        className="absolute inset-0 h-full w-full object-cover object-[56%_40%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(26,17,48,.72) 0%, rgba(26,17,48,.08) 26%, rgba(26,17,48,.35) 50%, rgba(26,17,48,.9) 80%, rgb(26,17,48) 100%)",
        }}
      />
      <div className="wrap relative flex flex-col gap-x-12 gap-y-6 pb-14 pt-72 lg:flex-row lg:items-end lg:justify-between">
        <h1 className="font-display text-[2.2rem] font-extrabold leading-[1.04] sm:text-5xl lg:max-w-2xl lg:text-[4rem]">
          <span className="block">Hi, I'm Brycyn. </span>
          I love building things with a good team.
        </h1>
        <div className="max-w-md lg:w-96 lg:flex-none">
          <p className="mb-6 text-lg">
            I'm a full-stack software engineer at Webconnex, where I help build
            payments and customer accounts with React, Go and PostgreSQL.
          </p>
          <a href="#work" className="button">
            See my work
          </a>
        </div>
      </div>
    </section>

    <section id="work" className="pb-10 pt-14">
      <div className="wrap">
        <h2 className="title mb-9">Payments and customer accounts</h2>
        <div className="border-t border-plum-rule">
          {payments.map((p) => (
            <article
              key={p.id}
              className="grid gap-x-10 gap-y-3 border-b border-plum-line py-7 lg:grid-cols-[1.4fr_2fr_1fr]"
            >
              <h3 className="font-display text-4xl font-semibold leading-tight">
                {p.title}
              </h3>
              <p className="text-lg text-plum-text">{p.summary}</p>
              <p className="font-medium text-gold-soft">
                {p.technologies.join(", ")}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {apps.map((p) => (
            <article
              key={p.id}
              className="flex flex-col justify-between gap-6 overflow-hidden rounded-lg bg-plum-card px-9 pt-9 sm:flex-row"
            >
              <div className="min-w-0 flex-1 sm:pb-9">
                <h3 className="mb-3 font-display text-4xl font-semibold leading-tight">
                  {p.title}
                </h3>
                <p className="text-lg text-plum-text">{p.summary}</p>
                <p className="mt-3 font-medium text-gold-soft">
                  {p.technologies.join(", ")}
                </p>
              </div>
              {p.image && (
                <img
                  src={p.image.src}
                  alt={p.image.alt}
                  className="h-[21.5rem] w-[14.4rem] flex-none self-center rounded-t-[2.1rem] object-cover object-top sm:self-end"
                />
              )}
            </article>
          ))}
        </div>
        <Link
          to="/personal-site/projects"
          className="mt-10 inline-block py-2 text-lg font-semibold text-gold underline underline-offset-4 hover:text-gold-soft"
        >
          See all my work
        </Link>
      </div>
    </section>

    <section className="wrap flex flex-col gap-x-16 gap-y-10 py-20 sm:flex-row sm:items-center lg:py-24">
      <img
        src={Headshot}
        alt="Brycyn Gossett smiling, seated on a stool in a navy shirt"
        className="h-[31rem] w-full rounded-lg object-cover object-[50%_45%] sm:w-2/5 sm:max-w-md"
      />
      <div className="flex-1">
        <h2 className="title mb-5">A little about me</h2>
        <p className="max-w-xl text-xl leading-relaxed text-plum-text">
          I grew up in Santa Barbara and played basketball at SBCC and Westmont,
          where I earned my computer science degree.
        </p>
        <Link
          to="/personal-site/about"
          className="mt-4 inline-block py-2 text-lg font-semibold text-gold underline underline-offset-4 hover:text-gold-soft"
        >
          Read my story
        </Link>
      </div>
    </section>

    <ContactCTA />
  </Page>
);

export default Home;
