import moreThanJustALunchImage from "@/public/images/projects/more-than-just-a-lunch/More than Just a Lunch IMG 1.png";
import nimbusImage from "@/public/images/projects/nimbus/Nimbus Screenshot.png";
import pauseTeeVeeImage from "@/public/images/projects/pause-teevee/Pause TeeVee Screenshot.png";
import pauseTvLandingPageImage from "@/public/images/projects/pausetv-landing-page/PauseTV Landing Page Screenshot.png";
import smartBuyImage from "@/public/images/projects/smart-buy/SmartBuy Screenshot .jpeg";
import stimsImage from "@/public/images/projects/stims/S.T.I.M.S Screenshot .jpeg";

type ProjectLink = {
  label: string;
  href?: string;
  value?: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  purpose: string;
  built: string;
  technologies: string[];
  cardTechnologies?: string[];
  features: string[];
  category?: string;
  caseStudy?: boolean;
  links: ProjectLink[];
  image?: typeof moreThanJustALunchImage;
};

export const projects: Project[] = [
  {
    slug: "pausetv-landing-page",
    title: "PauseTV Landing Page",
    summary: "A polished product landing page for the PauseTV brand, designed to explain the app, guide users to supported installation options, and create a stronger public product presence.",
    purpose: "Give the PauseTV brand a focused public presence with clear product and installation guidance.",
    built: "A product landing page designed to communicate the PauseTV app and its supported installation options.",
    technologies: ["Next.js", "React", "TypeScript"],
    features: [],
    category: "Product landing page",
    links: [
      { label: "Visit site", href: "https://nimbus-fug8g3dhc-istafa-anthony-marshalls-projects.vercel.app" },
      { label: "View code", href: "https://github.com/ISTAFAMARSHALL/pausetv.app" },
    ],
    image: pauseTvLandingPageImage,
  },
  {
    slug: "pause-teevee",
    title: "Pause TeeVee",
    summary: "A streaming app experience built to give users a clean, simple way to access their media across supported devices.",
    purpose: "Create a clear app experience for accessing media on supported devices.",
    built: "A streaming app product experience focused on a clean, simple interface.",
    technologies: [
      "React 18.3",
      "React Router 6",
      "Zustand 4.5",
      "Vite 5.4",
      "TypeScript 5.9",
      "hls.js",
      "mpegts.js",
      "Supabase",
      "Tailwind CSS",
      "Vitest",
      "jsdom",
      "Node.js",
      "vite-plugin-pwa",
      "Workbox",
      "Expo SDK 56",
      "React 19.2",
      "react-native-tvos",
      "React Navigation",
      "expo-video",
      "expo-libvlc-player",
      "expo-sqlite",
      "expo-secure-store",
      "expo-notifications",
      "expo-image",
      "expo-font",
      "expo-updates",
      "expo-xmltv-parser",
      "expo-dpad-guard",
      "expo-android-updater",
      "Expo config plugins",
    ],
    cardTechnologies: ["React 18.3", "TypeScript 5.9", "Expo SDK 56"],
    features: [],
    category: "App product",
    links: [
      { label: "View on App Store", href: "https://apps.apple.com/us/app/pause-teevee/id6777469362" },
      { label: "View code", href: "https://github.com/ISTAFAMARSHALL/teevee-app" },
      { label: "Fire TV Downloader code", value: "7344014" },
    ],
    image: pauseTeeVeeImage,
  },
  {
    slug: "nimbus",
    title: "Nimbus",
    summary: "A modern web project focused on clean interface design, responsive layout, and practical front-end development.",
    purpose: "Present a polished web experience with an emphasis on clear interface design and responsive behavior.",
    built: "A modern web project centered on a clean interface and practical front-end execution.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "Wave",
      "Resend",
      "Puppeteer Core",
      "@sparticuz/chromium",
      "Vercel",
      "Geist",
      "Geist Mono",
      "Tailwind CSS",
    ],
    features: [],
    category: "Web project",
    links: [
      { label: "Live demo", href: "https://nimbus-dun.vercel.app?_vercel_share=nvbtspKaJP5E80DjuK5fdUx1LCadkwLQ" },
      { label: "View code", href: "https://github.com/ISTAFAMARSHALL/nimbus" },
    ],
    image: nimbusImage,
  },
  {
    slug: "more-than-just-a-lunch",
    title: "More Than Just a Lunch",
    summary: "A responsive website built to launch and support a weekly luncheon initiative.",
    purpose: "Give visitors a clear place to learn about the initiative and take part.",
    built: "A responsive experience with event information, registration paths, testimonials, and mission-focused content.",
    technologies: ["Next.js", "React", "Mailjet API"],
    features: ["Event registration and management", "Mission and testimonial content", "Email integration with Mailjet API"],
    links: [
      { label: "Live demo", href: "https://nww-website-lunch-3.vercel.app" },
      { label: "View code", href: "https://github.com/ISTAFAMARSHALL/nww-website3.0" },
    ],
    image: moreThanJustALunchImage,
  },
  {
    slug: "smart-buy",
    title: "Smart Buy",
    summary: "An e-commerce interface exploring a streamlined online shopping experience.",
    purpose: "Create an approachable product-discovery and shopping flow inspired by a familiar retail model.",
    built: "A modern commerce experience with product browsing and an intuitive interface.",
    technologies: ["React", "Ruby on Rails"],
    features: ["Product catalog experience", "User account and order-management flows", "Responsive shopping interface"],
    links: [
      { label: "Live demo", href: "https://next-commerce-app-alpha.vercel.app/" },
      { label: "View code", href: "https://github.com/ISTAFAMARSHALL/next-commerce-app" },
    ],
    image: smartBuyImage,
  },
  {
    slug: "stims",
    title: "S.T.I.M.S",
    summary: "An educational management concept for teacher-student interaction and academic tracking.",
    purpose: "Explore a more organized way to support scheduling, progress tracking, and role-specific workflows.",
    built: "A management interface designed around academic data and distinct teacher and student needs.",
    technologies: ["React", "Ruby on Rails"],
    features: ["Class scheduling and progress tracking", "Teacher and student interfaces", "Academic data management"],
    links: [{ label: "View code", href: "https://github.com/ISTAFAMARSHALL/S.T.I.M.S" }],
    image: stimsImage,
  },
];

export const projectBySlug = Object.fromEntries(projects.map((project) => [project.slug, project]));
