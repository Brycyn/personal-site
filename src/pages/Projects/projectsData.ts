import WestmontPhone from "../../assets/westmont-phone.png";
import FoodFinderPhone from "../../assets/foodfinder-phone.png";
import SyllabiLaptop from "../../assets/syllabi-laptop.png";

export type ProjectCategory = "web" | "mobile";
export type ProjectStatus = "production" | "development";

export interface Project {
  id: string;
  title: string;
  /** One or two sentences for the home page. */
  summary: string;
  /** The longer version on the Work page. */
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  technologies: string[];
  image?: { src: string; alt: string; device: "phone" | "laptop" };
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "payment-plans",
    title: "Payment plans and season passes",
    summary:
      "Customers can pay for events over time, and fix a missed payment themselves. I built much of the backend and checkout.",
    description:
      "Lets Webconnex customers pay for event registrations and season passes over time. I built much of the backend and checkout, the season pass behavior when a payment fails, and a self-service flow for recovering missed payments.",
    category: "web",
    status: "production",
    technologies: ["React", "GraphQL", "Go", "PostgreSQL"],
  },
  {
    id: "account-manager",
    title: "Webconnex account manager",
    summary:
      "Four of us rebuilt the customer portal in React. I owned tickets, registrations, memberships and donations.",
    description:
      "A rebuild of the portal where customers manage their orders, moving it from Angular to React. On a team of four, I owned the tickets, registrations, memberships and donations sections.",
    category: "web",
    status: "production",
    technologies: ["React", "TypeScript", "GraphQL", "Apollo"],
  },
  {
    id: "westmont-app",
    title: "Westmont College app",
    summary:
      "Campus news, dining and directory for iOS and Android. I led the student team that built it.",
    description:
      "Gives students and visitors quick access to campus maps, events, dining menus, directories, shuttle tracking, and livestreams of chapel and athletic events. I led the student team that built it.",
    category: "mobile",
    status: "production",
    technologies: ["React Native", "Expo", "Salesforce"],
    image: {
      src: WestmontPhone,
      alt: "Westmont app home screen with featured campus news",
      device: "phone",
    },
  },
  {
    id: "food-finder",
    title: "Santa Barbara Food Finder",
    summary:
      "Find a nearby food bank, and the bus that gets you there. Still in development.",
    description:
      "An easy way to find local food banks in the 805, and the bus routes that get you to them.",
    category: "mobile",
    status: "development",
    technologies: ["React Native", "Expo", "Supabase"],
    image: {
      src: FoodFinderPhone,
      alt: "Food Finder home screen with a ZIP code search",
      device: "phone",
    },
  },
  {
    id: "syllabi-search",
    title: "Westmont course syllabi search",
    summary: "Search the syllabus for any Westmont College course.",
    description:
      "A Lightning Web Component that lets people search for the syllabus of any Westmont College course.",
    category: "web",
    status: "production",
    technologies: ["Salesforce", "Apex", "Lightning Web Components"],
    image: {
      src: SyllabiLaptop,
      alt: "Class syllabi search page on a laptop",
      device: "laptop",
    },
  },
];
