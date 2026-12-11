import type { ComponentType, SVGProps } from "react";

import { Docker } from "@/svgs/technologies/Docker";
import { FastAPI } from "@/svgs/technologies/FastAPI";
import { Git } from "@/svgs/technologies/Git";
import { PostgreSQL } from "@/svgs/technologies/PSQL";
import { Python } from "@/svgs/technologies/Python";

export type ExperienceItem = {
  id: number;
  company: string;
  post: string;
  description: string;
  duration: string;
  place: string;
  points: string[];
  technologies: {
    name: string;
    icon: ComponentType<SVGProps<SVGSVGElement>>;
  }[];
};

export const experience: ExperienceItem[] = [
  {
    id: 1,
    company: "Springer Capital",
    post: "Backend Software Development Intern",
    description:
      "Developing backend APIs and services with clean, structured, and maintainable server-side code.",
    duration: "Oct 2026 - Present",
    place: "Remote",
    points: [
      "Develop backend APIs and services, writing clean, structured, and maintainable server-side code.",
      "Support database design, query writing, and optimization.",
      "Debug and resolve technical issues, and participate in code reviews and documentation.",
      "Collaborate with frontend and DevOps teams on backend integration.",
    ],
    technologies: [
      { name: "Python", icon: Python },
      { name: "FastAPI", icon: FastAPI },
      { name: "PostgreSQL", icon: PostgreSQL },
      { name: "Docker", icon: Docker },
      { name: "Git", icon: Git },
    ],
  },
];
