import type { StaticImageData } from "next/image";

import moreThanJustaLunchappImg from "@/public/images/projects/more-than-just-a-lunch/More than Just a Lunch IMG 1.png";
import smartBuyImg from "@/public/images/projects/smart-buy/SmartBuy Screenshot .jpeg";
import stimsimg from "@/public/images/projects/stims/S.T.I.M.S Screenshot .jpeg";
import pausetvLandingImg from "@/public/images/projects/pausetv-landing-page/PauseTV Landing Page Screenshot.png";
import nimbusImg from "@/public/images/projects/nimbus/Nimbus Screenshot.png";
import pauseTeeveeImg from "@/public/images/projects/pause-teevee/Pause TeeVee Screenshot.png";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  typeBadge: string;
  purpose: string;
  description: string;
  result: string;
  technologies: string[];
  features: string[];
  image?: StaticImageData;
  hasGallery: boolean;
  links: ProjectLink[];
  metaBadge?: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "pausetv-landing-page",
    title: "PauseTV Landing Page",
    typeBadge: "Landing Page",
    purpose:
      "Pause TeeVee needed a public-facing home to explain the app and guide users to the right install path.",
    description:
      "A polished product landing page for the PauseTV brand, designed to explain the app, guide users to supported installation options, and create a stronger public product presence.",
    result:
      "Live and serving as the public landing page and install guide for Pause TeeVee.",
    technologies: ["Next.js", "React", "TypeScript"],
    features: [
      "Platform download links for iPhone/iPad, Apple TV, and Fire TV",
      "Step-by-step Fire TV sideload installation guide",
      "Feature overview and product messaging",
    ],
    image: pausetvLandingImg,
    hasGallery: false,
    links: [
      { label: "Visit Site", href: "https://www.pausetv.app" },
      { label: "View Code", href: "https://github.com/ISTAFAMARSHALL/pausetv.app" },
    ],
    featured: true,
  },
  {
    slug: "pause-teevee",
    title: "Pause TeeVee",
    typeBadge: "iOS / Fire TV App",
    purpose:
      "Built to give users a clean, simple media player for streaming accounts they already have.",
    description:
      "A streaming app experience built to give users a clean, simple way to access their media across supported devices.",
    result:
      "Published on the App Store and available for iPhone, iPad, Apple TV, and Fire TV (via sideload).",
    technologies: [
      "React Native (Expo)",
      "Vite",
      "Supabase",
      "VLCKit",
      "Expo SQLite",
    ],
    features: [
      "Live TV, movies, and series organization",
      "Electronic Program Guide (EPG) support",
      "Content search",
      "Favorites and Continue Watching",
      "Picture in Picture mode",
      "Multiple provider support",
    ],
    image: pauseTeeveeImg,
    hasGallery: true,
    links: [
      {
        label: "View on App Store",
        href: "https://apps.apple.com/us/app/pause-teevee/id6777469362",
      },
      { label: "View Code", href: "https://github.com/ISTAFAMARSHALL/teevee-app" },
    ],
    metaBadge: "Fire TV Code: 7344014",
    featured: true,
  },
  {
    slug: "nimbus",
    title: "Nimbus",
    typeBadge: "Web App",
    purpose:
      "Explored what it takes to design and build a subscription-based SaaS product front end end to end.",
    description:
      "A modern web project focused on clean interface design, responsive layout, and practical front-end development, including subscription plan selection and account flows.",
    result:
      "Deployed as a live demo showcasing the front-end experience, plans, and account flows.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "Puppeteer-core",
    ],
    features: [],
    image: nimbusImg,
    hasGallery: false,
    links: [
      {
        label: "Live Demo",
        href: "https://nimbus-dun.vercel.app",
      },
      { label: "View Code", href: "https://github.com/ISTAFAMARSHALL/nimbus" },
    ],
    featured: true,
  },
  {
    slug: "more-than-just-a-lunch",
    title: "More Than Just a Lunch App",
    typeBadge: "Web App",
    purpose:
      "A client needed a way to launch and promote a weekly community luncheon initiative.",
    description:
      "A dynamic and responsive web app allowing users to register for events, read testimonials, and learn about the organization's mission.",
    result:
      "Live in production and used to run the client's weekly event registrations.",
    technologies: ["Next.js", "React", "MailJet API"],
    features: [
      "Event registration and management",
      "Dynamic and user-friendly interface",
      "Email integration with MailJet API",
    ],
    image: moreThanJustaLunchappImg,
    hasGallery: true,
    links: [
      { label: "Live Demo", href: "https://nww-website-lunch-3.vercel.app" },
      { label: "View Code", href: "https://github.com/ISTAFAMARSHALL/nww-website3.0" },
    ],
    featured: false,
  },
  {
    slug: "smart-buy",
    title: "Smart Buy",
    typeBadge: "Web App",
    purpose:
      "Built to explore what it takes to design and ship a full e-commerce experience end to end.",
    description:
      "An innovative e-commerce platform inspired by Best Buy, designed to deliver an exceptional online shopping experience.",
    result:
      "Deployed as a live demo showcasing product browsing, cart, and checkout flows.",
    technologies: ["React", "Ruby on Rails"],
    features: [
      "User account and order management",
      "Extensive product catalog",
      "Secure and scalable architecture",
    ],
    image: smartBuyImg,
    hasGallery: true,
    links: [
      { label: "Live Demo", href: "https://next-commerce-app-alpha.vercel.app/" },
      { label: "View Code", href: "https://github.com/ISTAFAMARSHALL/next-commerce-app" },
    ],
    featured: false,
  },
  {
    slug: "stims",
    title: "S.T.I.M.S",
    typeBadge: "Web App",
    purpose:
      "Designed to give teachers and students a shared system for tracking academic progress.",
    description:
      "An advanced educational management tool optimized for seamless teacher-student interaction and academic tracking.",
    result:
      "Built as a full-stack prototype demonstrating role-based interfaces for teachers and students.",
    technologies: ["React", "Ruby on Rails"],
    features: [
      "Class scheduling and progress tracking",
      "User-specific interfaces for teachers and students",
      "Efficient academic data management",
    ],
    image: stimsimg,
    hasGallery: true,
    links: [
      { label: "View Code", href: "https://github.com/ISTAFAMARSHALL/S.T.I.M.S" },
    ],
    featured: false,
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
