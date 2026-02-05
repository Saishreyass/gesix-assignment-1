import {
  SiExpress,
  SiMysql,
  SiGithub,
  SiVisualstudiocode,
  SiEclipseide,
  SiLinux,
  SiWindows,
  SiC,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { type SkillsShowcaseProps } from "@/components/skills/skills-showcase";

// Languages
import HtmlSvg from "@/public/icons/html.svg";
import CsssSvg from "@/public/icons/css.svg";
import JavascriptSvg from "@/public/icons/javascript.svg";
import PythonSvg from "@/public/icons/python.svg";

// Libraries
import ReactjsSvg from "@/public/icons/reactjs.svg";
import TailwindcssSvg from "@/public/icons/tailwindcss.svg";

// Backend
import NodejsSvg from "@/public/icons/nodejs.svg";

// Database and ORMS
import MongoDBSvg from "@/public/icons/mongodb.svg";

// Tools and Tech
import GitSvg from "@/public/icons/git.svg";

export const SKILLS_DATA: SkillsShowcaseProps["skills"] = [
  {
    sectionName: "Programming Languages",
    skills: [
      {
        name: "C",
        icon: SiC,
      },
      {
        name: "Java",
        icon: FaJava,
      },
      {
        name: "Python",
        icon: PythonSvg,
      },
    ],
  },
  {
    sectionName: "Web Technologies",
    skills: [
      {
        name: "HTML",
        icon: HtmlSvg,
      },
      {
        name: "CSS",
        icon: CsssSvg,
      },
      {
        name: "Javascript",
        icon: JavascriptSvg,
      },
      {
        name: "React.js",
        icon: ReactjsSvg,
      },
      {
        name: "Express.js",
        icon: SiExpress,
      },
      {
        name: "Node.js",
        icon: NodejsSvg,
      },
      {
        name: "Tailwindcss",
        icon: TailwindcssSvg,
      },
    ],
  },
  {
    sectionName: "Databases",
    skills: [
      {
        name: "MySQL",
        icon: SiMysql,
      },
      {
        name: "MongoDB",
        icon: MongoDBSvg,
      },
    ],
  },
  {
    sectionName: "Frameworks & Tools",
    skills: [
      {
        name: "Git",
        icon: GitSvg,
      },
      {
        name: "GitHub",
        icon: SiGithub,
      },
      {
        name: "VS Code",
        icon: SiVisualstudiocode,
      },
      {
        name: "Eclipse",
        icon: SiEclipseide,
      },
    ],
  },
  {
    sectionName: "Operating Systems",
    skills: [
      {
        name: "Windows",
        icon: SiWindows,
      },
      {
        name: "Linux",
        icon: SiLinux,
      },
    ],
  },
];
