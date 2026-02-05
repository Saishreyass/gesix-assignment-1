import { type ProjectCardProps } from "@/components/projects/project-card";
import { type ProjectShowcaseListItem } from "@/components/projects/project-showcase-list";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export const PROJECT_SHOWCASE: ProjectShowcaseListItem[] = [
  {
    index: 0,
    title: "FairGig – Smart Ticketing Platform",
    href: "/projects",
    tags: ["JavaScript", "React.js", "MongoDB", "Cloud Services", "Git"],
    image: {
      LIGHT: "/images/projects/portfolioLight.webp", // Placeholder
      DARK: "/images/projects/portfolioDark.webp",   // Placeholder
    },
  },
  {
    index: 1,
    title: "Facial Attendance Recognition System",
    href: "/projects",
    tags: ["Python", "OpenCV", "NumPy"],
    image: {
      LIGHT: "/images/projects/jsontreeLight.webp", // Placeholder
      DARK: "/images/projects/jsontreeDark.webp",   // Placeholder
    },
  },
  {
    index: 2,
    title: "Expense Tracker Application",
    href: "/projects",
    tags: ["Python", "Tkinter", "SQLite"],
    image: {
      LIGHT: "/images/projects/kanbanLight.webp", // Placeholder
      DARK: "/images/projects/kanbanDark.webp",   // Placeholder
    },
  },
];

export const PROJECTS_CARD: ProjectCardProps[] = [
  {
    name: "FairGig – Smart Ticketing Platform",
    favicon: "/favicon.ico",
    imageUrl: [
      "/images/projects/portfolioLight.webp",
      "/images/projects/portfolioDark.webp",
    ],
    description:
      "Developing a secure ticketing application to prevent scalping using ID verification, dynamic QR codes, and blockchain-inspired validation.",
    sourceCodeHref: "", // No link in resume
    liveWebsiteHref: "",
  },
  {
    name: "Facial Attendance Recognition System",
    favicon: "/favicon.ico",
    imageUrl: [
      "/images/projects/jsontreeLight.webp",
      "/images/projects/jsontreeDark.webp",
    ],
    description:
      "Developed a Python-based system that detects and recognizes faces to automate student attendance marking, reducing manual errors.",
    sourceCodeHref: "",
    liveWebsiteHref: "",
  },
  {
    name: "Expense Tracker Application",
    favicon: "/favicon.ico",
    imageUrl: [
      "/images/projects/kanbanLight.webp",
      "/images/projects/kanbanDark.webp",
    ],
    description:
      "Built a Python-based tracker to record daily expenses, categorize spending, and generate insights for better financial management.",
    sourceCodeHref: "",
    liveWebsiteHref: "",
  },
  {
    name: "Smart Road Monitoring",
    favicon: "/favicon.ico",
    imageUrl: [
      "/images/projects/manyGamesLight.webp",
      "/images/projects/manyGamesDark.webp",
    ],
    description:
      "Developing an IoT and machine learning–based system to detect and classify road surface defects for smarter infrastructure maintenance.",
    sourceCodeHref: "",
    liveWebsiteHref: "",
  },
];
