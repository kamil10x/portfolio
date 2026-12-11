import type { ComponentType, SVGProps } from "react";

import { Docker } from "@/svgs/technologies/Docker";
import { ExpressJs } from "@/svgs/technologies/ExpressJs";
import { FastAPI } from "@/svgs/technologies/FastAPI";
import { Git } from "@/svgs/technologies/Git";
import { Github } from "@/svgs/technologies/Github";
import { HTML } from "@/svgs/technologies/Html";
import { Java } from "@/svgs/technologies/Java";
import { JavaScript } from "@/svgs/technologies/JavaScript";
import { K6 } from "@/svgs/technologies/K6";
import { MinIO } from "@/svgs/technologies/MinIO";
import { MongoDB } from "@/svgs/technologies/MongoDB";
import { Nginx } from "@/svgs/technologies/Nginx";
import { NodeJs } from "@/svgs/technologies/NodeJs";
import { PostgreSQL } from "@/svgs/technologies/PSQL";
import { Pytest } from "@/svgs/technologies/Pytest";
import { Python } from "@/svgs/technologies/Python";
import { ReactIcon } from "@/svgs/technologies/ReactIcon";
import { Redis } from "@/svgs/technologies/Redis";
import { Ruff } from "@/svgs/technologies/Ruff";
import { SQLAlchemy } from "@/svgs/technologies/SQLAlchemy";
import { TailwindCss } from "@/svgs/technologies/TailwindCss";
import { Vite } from "@/svgs/technologies/Vite";
import type { Skill } from "@/types/common";

export const mySkills: Skill[] = [
  { name: "Python", icon: Python },
  { name: "Java", icon: Java },
  { name: "JavaScript", icon: JavaScript },
  { name: "FastAPI", icon: FastAPI },
  { name: "SQLAlchemy", icon: SQLAlchemy },
  { name: "PostgreSQL", icon: PostgreSQL },
  { name: "Redis", icon: Redis },
  { name: "MongoDB", icon: MongoDB },
  { name: "MinIO", icon: MinIO },
  { name: "Node.js", icon: NodeJs },
  { name: "Express.js", icon: ExpressJs },
  { name: "Nginx", icon: Nginx },
  { name: "Docker", icon: Docker },
  { name: "React.js", icon: ReactIcon },
  { name: "Tailwind CSS", icon: TailwindCss },
  { name: "Vite", icon: Vite },
  { name: "HTML", icon: HTML },
];

export type SkillGroup = { title: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  { title: "Languages", items: ["Java", "Python", "JavaScript", "SQL"] },
  {
    title: "Backend",
    items: [
      "FastAPI",
      "REST APIs",
      "SQLAlchemy",
      "Alembic",
      "HMAC Authentication",
      "Node.js",
      "Express.js",
      "Redis",
      "Nginx",
    ],
  },
  { title: "Databases & Storage", items: ["PostgreSQL", "MongoDB", "MinIO"] },
  {
    title: "Frontend",
    items: ["React.js", "HTML/CSS", "Tailwind CSS", "Vite"],
  },
  {
    title: "Tools & DevOps",
    items: ["Docker", "Docker Compose", "Git", "pytest", "ruff", "mypy", "k6"],
  },
  {
    title: "Core Subjects",
    items: [
      "Data Structures & Algorithms (DSA)",
      "DBMS",
      "OOP",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

type ToolType = {
  name: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export const tools: ToolType[] = [
  { name: "Docker", icon: Docker },
  { name: "Git", icon: Git },
  { name: "GitHub", icon: Github },
  { name: "pytest", icon: Pytest },
  { name: "ruff", icon: Ruff },
  { name: "k6", icon: K6 },
  { name: "Nginx", icon: Nginx },
  { name: "Redis", icon: Redis },
];
