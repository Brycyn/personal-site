import React from "react";
import { links } from "../content/links";

const ContactCTA: React.FC = () => (
  <section className="wrap">
    <div className="flex flex-wrap items-center justify-between gap-8 border-t border-plum-rule py-16 lg:py-20">
      <h2 className="title">Let's work together</h2>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <a href={links.email} className="button">
          Email me
        </a>
        <a
          href={links.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2 text-lg font-semibold text-gold underline underline-offset-4 hover:text-gold-soft"
        >
          Read my resume
        </a>
      </div>
    </div>
  </section>
);

export default ContactCTA;
