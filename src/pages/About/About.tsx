import React from "react";
import Page from "../../components/Page";
import ContactCTA from "../../components/ContactCTA";
import Headshot from "../../assets/Headshot.jpg";
import GradPhoto from "../../assets/GradPhoto.jpg";
import SBCC from "../../assets/SBCC.jpg";
import Capo from "../../assets/Capo.jpg";
import MediaDay from "../../assets/MediaDay.jpg";
import Catlab from "../../assets/catlab1.png";
import Webconnex from "../../assets/Webconnex.jpg";

const skills = [
  {
    category: "Mobile Development",
    items: [
      "React Native",
      "Expo",
      "Expo Router",
      "TypeScript",
      "React Navigation",
      "AsyncStorage",
      "Context API",
      "Agendas & Calendars",
    ],
  },
  {
    category: "Salesforce Development",
    items: [
      "Apex",
      "Lightning Web Components (LWC)",
      "SOQL & SOSL",
      "Custom Metadata",
      "Salesforce Auth (OAuth 2.0)",
      "Salesforce REST API",
      "Experience Cloud",
      "Wrapper Classes",
      "Salesforce Flows",
    ],
  },
  {
    category: "Web Development",
    items: [
      "React",
      "JavaScript",
      "HTML5",
      "CSS3",
      "TypeScript",
      "GraphQL",
      "Apollo Client",
      "Tailwind CSS",
      "Next.js",
      "Framer Motion",
      "Responsive Design",
    ],
  },
  {
    category: "Backend & Tools",
    items: [
      "Go",
      "Python",
      "Django",
      "Node.js",
      "Express.js",
      "MySQL",
      "PostgreSQL",
      "Supabase",
      "Temporal",
      "Terraform",
      "Docker",
      "Datadog",
      "Git & GitHub",
      "Bitbucket",
      "Bitbucket Pipelines",
      "Jest",
      "Maestro",
    ],
  },
  {
    category: "AI-Assisted Development",
    items: [
      "Claude",
      "Conductor",
      "GitHub Copilot",
      "ChatGPT",
      "Custom Agent Skills",
      "Parallel Workflows",
      "Reviewing AI-Generated Code",
    ],
  },
  {
    category: "Project Management",
    items: [
      "Agile Development",
      "Sprint Planning",
      "Git Workflow",
      "Code Reviews",
      "Pull Request Management",
      "Branching Strategies",
    ],
  },
  {
    category: "Soft Skills",
    items: [
      "Cross-functional Communication",
      "Problem Solving",
      "User-Centered Thinking",
      "Mentorship & Collaboration",
      "Time Management",
      "Adaptability",
    ],
  },
];

const experiences = [
  {
    company: "Webconnex",
    role: "Full-Stack Software Engineer",
    period: "2025 - Present",
    description:
      "Joined as an engineering intern and now work across the stack in React, TypeScript, GraphQL, Go, and PostgreSQL. Built much of the backend and checkout for payment plans, most of the season pass behavior when a payment fails, and a self-service flow for recovering missed payments. As part of a team of four, rebuilt the Account Manager from Angular to React and GraphQL, owning the tickets, registrations, memberships, and donations sections.",
  },
  {
    company: "Westmont College",
    role: "Software Engineer",
    period: "2023 - 2025",
    description:
      "Led a team of student developers at CATLab to enhance Westmont College’s mobile app by applying user-focused design principles. Developed and deployed a cross-platform mobile app for iOS and Android using React Native and Expo, supporting real-time data access for over 2,000 users. Contributed to enterprise-grade feature development and code reviews to ensure best practices and optimal performance. Additionally, created custom Lightning Web Components within an agile environment to support ongoing improvements.",
  },
  {
    company: "Tondro Consulting",
    role: "Salesforce Developer Intern",
    period: "2024",
    description: `Developed and deployed custom Lightning Web Components to enhance dynamic data presentation and user interaction. Built scalable backend logic and interactive frontends using Apex and JavaScript, ensuring secure, enterprise-grade solutions. Integrated complex attendance tracking systems for 500+ users with cross-platform Salesforce components, maintaining data accuracy and compliance. Skilled in managing large datasets with a strong focus on data quality.`,
  },
  {
    company: "CATLab",
    role: "Salesforce Developer",
    period: "2023 - 2024",
    description:
      "Collaborated in an agile team to build and deploy web applications in salesforce (LWC), focusing on frontend development and responsive design.",
  },
];

const education = [
  {
    period: "2022 - 2024",
    title: "Bachelor's Degree in Computer Science",
    place: "Westmont College",
    description:
      "Graduated while competing as a member of the Men's Basketball Team. Completed an external internship as a Software Developer, focusing on Salesforce and mobile application development.",
  },
  {
    period: "2019 - 2022",
    title: "Associate's Degree in Business & Economics",
    place: "Santa Barbara City College",
    description:
      "Graduated on the Presidential Honor Roll while competing as a member of the Men's Basketball Team. Earned First-Team All-Conference recognition.",
  },
  {
    period: "2014 - 2018",
    title: "Dos Pueblos Engineering Academy",
    place: "Dos Pueblos Senior High School",
    description:
      "Four years of programming with Arduino, designing in SolidWorks, and working in the machine shop building project components using lathes, mills, and CNC machines.",
  },
];

const story = [
  {
    title: "The foundation",
    text: "My journey into software development began during my freshman year at the Dos Pueblos Engineering Academy. I was introduced to Arduino and spent four years programming boards for hands-on projects like light and kinetic sculptures, while also building components in the machine shop for our robotics team.",
  },
  {
    title: "The turning point",
    text: "After taking a break from coding to focus on academics and athletics, I rediscovered programming at Westmont College. During a Human-Computer Interaction course with Dr. Daniel Patterson, I realized I wanted to pursue a career in software development, and that I could excel at both programming and athletics.",
  },
  {
    title: "First professional experience",
    text: "I joined Westmont's Center for Applied Technology (CATLab) as a Salesforce Developer, learning agile development while building projects used by students and staff. Key projects included reviving an outdated mobile app and contributing web components to the college's website.",
  },
  {
    title: "Expanding my skills",
    text: "At Tondro Consulting, I contributed to data clean-up and developed custom Lightning Web Components to improve faculty attendance management for higher education institutions.",
  },
  {
    title: "Where I am now",
    text: "I'm a full-stack software engineer at Webconnex, where I started as an engineering intern. I was one of four developers who rebuilt the Account Manager, moving it from Angular to React and GraphQL. Since then I've worked across the stack in React, Go, and PostgreSQL on payment plans and season passes, including checkout, failed payments, and a self-service way for customers to recover a missed payment.",
  },
];

interface Entry {
  period: string;
  title: string;
  place: string;
  description: string;
}

const Timeline: React.FC<{ title: string; entries: Entry[] }> = ({
  title,
  entries,
}) => (
  <section className="wrap pb-20">
    <h2 className="title mb-8">{title}</h2>
    <div className="border-t border-plum-rule">
      {entries.map((e) => (
        <article
          key={e.place + e.period}
          className="grid gap-x-10 gap-y-2 border-b border-plum-line py-7 lg:grid-cols-[9rem_1fr_1.8fr]"
        >
          <p className="font-medium text-gold-soft">{e.period}</p>
          <div>
            <h3 className="font-display text-2xl font-semibold leading-tight">
              {e.title}
            </h3>
            <p className="mt-1 text-plum-text">{e.place}</p>
          </div>
          <p className="max-w-[70ch] leading-relaxed text-plum-text">{e.description}</p>
        </article>
      ))}
    </div>
  </section>
);

const About: React.FC = () => (
  <Page>
    <section className="pb-20 pt-32 lg:pt-40">
      <div className="wrap flex flex-col gap-x-16 gap-y-10 sm:flex-row sm:items-center">
        <div className="flex-1">
          <h1 className="title mb-6">A little about me</h1>
          <p className="max-w-2xl text-xl leading-relaxed text-plum-text">
            I'm a software engineer with over three years of experience building
            web and mobile applications. When I'm not in front of a computer, I
            enjoy playing basketball, being outdoors, and spending time with my
            dog, family, and friends. I truly value community and collaboration,
            and I'm always looking for ways to make an impact, learn, and grow.
          </p>
        </div>
        <img
          src={Headshot}
          alt="Brycyn Gossett smiling, seated on a stool in a navy shirt"
          className="h-[28rem] w-full rounded-lg object-cover object-[50%_45%] sm:w-2/5 sm:max-w-sm"
        />
      </div>
    </section>

    <div>
      <section className="wrap grid gap-x-16 gap-y-8 py-20 lg:grid-cols-[1fr_1.8fr]">
        <h2 className="title">Where I come from</h2>
        <p className="max-w-[68ch] text-lg leading-relaxed text-plum-text">
          I grew up in Santa Barbara, CA, and spent much of my life as a
          student-athlete. I initially played both football and basketball,
          but in high school, I chose to focus solely on basketball. I spent
          four years in the Dos Pueblos Engineering Academy, where I
          programmed with Arduino, designed in SolidWorks, and worked in the
          machine shop building project components using lathes, mills, and
          CNC machines. After graduating, I continued my academic and athletic
          journey at Santa Barbara City College (SBCC), where I studied
          Business for 2.5 years before receiving an opportunity to play at
          Westmont College. At Westmont, I re-discovered my faith and love for
          building tools to help people. This led me to change my major from
          Business and Economics to Computer Science. Although the coursework
          was rigorous, I found it far more engaging and fulfilling. My time
          at Westmont not only strengthened my faith but also allowed me to
          build meaningful relationships within the community that have had a
          lasting impact on my life.
        </p>
      </section>

      <section aria-label="Photos" className="wrap pb-20">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          <img src={SBCC} alt="Brycyn going up for a layup at Santa Barbara City College" className="col-span-2 h-64 w-full rounded-lg object-cover object-[50%_30%] lg:h-80" />
          <img src={MediaDay} alt="Brycyn in his number 35 Westmont basketball uniform" className="h-64 w-full rounded-lg object-cover object-[50%_20%] lg:h-80" />
          <img src={Capo} alt="Brycyn's dog, smiling in the car" className="h-64 w-full rounded-lg object-cover object-[50%_25%] lg:h-80" />
          <img src={GradPhoto} alt="Brycyn with fellow graduates in caps and gowns at Westmont" className="h-64 w-full rounded-lg object-cover object-[50%_45%] lg:h-80" />
          <img src={Webconnex} alt="A group gathered under falling confetti" className="h-64 w-full rounded-lg object-cover object-[50%_70%] lg:h-80" />
          <img src={Catlab} alt="Working through an idea at a whiteboard at CATLab" className="col-span-2 h-64 w-full rounded-lg object-cover lg:h-80" />
        </div>
      </section>

      <section className="wrap grid gap-x-16 gap-y-8 pb-20 lg:grid-cols-[1fr_1.8fr]">
        <h2 className="title">Road to software engineering</h2>
        <div className="space-y-8">
          {story.map((s) => (
            <div key={s.title}>
              <h3 className="mb-2 font-display text-2xl font-semibold">
                {s.title}
              </h3>
              <p className="max-w-[68ch] text-lg leading-relaxed text-plum-text">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <Timeline
        title="Work experience"
        entries={experiences.map((e) => ({
          period: e.period,
          title: e.role,
          place: e.company,
          description: e.description,
        }))}
      />

      <section className="wrap pb-20">
        <h2 className="title mb-8">Skills and technologies</h2>
        <dl className="border-t border-plum-rule">
          {skills.map((s) => (
            <div
              key={s.category}
              className="grid gap-x-10 gap-y-1 border-b border-plum-line py-5 lg:grid-cols-[1fr_2.6fr]"
            >
              <dt className="font-display text-2xl font-semibold leading-tight">
                {s.category}
              </dt>
              <dd className="max-w-[80ch] text-lg leading-relaxed text-plum-text">
                {s.items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <Timeline title="Education" entries={education} />

      <section className="wrap pb-20">
        <h2 className="title mb-6">Certification</h2>
        <p className="text-lg text-plum-text">
          Salesforce AI Associate, credential ID 5217642
        </p>
      </section>
    </div>

    <ContactCTA />
  </Page>
);

export default About;
