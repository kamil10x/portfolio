import { CSS } from "@/svgs/technologies/CSS";
import { Docker } from "@/svgs/technologies/Docker";
import { ExpressJs } from "@/svgs/technologies/ExpressJs";
import { FastAPI } from "@/svgs/technologies/FastAPI";
import { Firebase } from "@/svgs/technologies/Firebase";
import { Git } from "@/svgs/technologies/Git";
import { Github } from "@/svgs/technologies/Github";
import { HTML } from "@/svgs/technologies/Html";
import { Java } from "@/svgs/technologies/Java";
import { JavaScript } from "@/svgs/technologies/JavaScript";
import { K6 } from "@/svgs/technologies/K6";
import { MaterialUI } from "@/svgs/technologies/MaterialUI";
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
import type { StacksProps } from "@/types/projects";

/** `aliases` let MDX use names such as "Python 3.13" or "MongoDB Atlas". */
const technologies: (StacksProps & { aliases?: string[] })[] = [
  { name: "CSS", Icon: <CSS /> },
  { name: "Docker", Icon: <Docker />, aliases: ["docker compose"] },
  { name: "Express.js", Icon: <ExpressJs /> },
  { name: "FastAPI", Icon: <FastAPI /> },
  { name: "Firebase", Icon: <Firebase />, aliases: ["firebase auth"] },
  { name: "Git", Icon: <Git /> },
  { name: "GitHub", Icon: <Github /> },
  { name: "HTML", Icon: <HTML /> },
  { name: "Java", Icon: <Java /> },
  { name: "JavaScript", Icon: <JavaScript /> },
  { name: "k6", Icon: <K6 /> },
  { name: "Material UI", Icon: <MaterialUI /> },
  { name: "MinIO", Icon: <MinIO /> },
  { name: "MongoDB", Icon: <MongoDB />, aliases: ["mongodb atlas"] },
  { name: "Nginx", Icon: <Nginx /> },
  { name: "Node.js", Icon: <NodeJs /> },
  { name: "PostgreSQL", Icon: <PostgreSQL /> },
  { name: "pytest", Icon: <Pytest /> },
  { name: "Python", Icon: <Python /> },
  { name: "React", Icon: <ReactIcon />, aliases: ["react.js"] },
  { name: "Redis", Icon: <Redis /> },
  { name: "ruff", Icon: <Ruff /> },
  { name: "SQLAlchemy", Icon: <SQLAlchemy /> },
  { name: "Tailwind CSS", Icon: <TailwindCss /> },
  { name: "Vite", Icon: <Vite /> },
];

// "Python 3.13" -> "python", "Redis 7 (Lua + Streams + AOF)" -> "redis"
const normalize = (name: string) =>
  name
    .toLowerCase()
    .replace(/\(.*\)/, "")
    .trim()
    .replace(/\s+[\d.]+$/, "");

export function getStacks(names: string[]): StacksProps[] {
  return names.flatMap((name) => {
    const key = normalize(name);
    const technology = technologies.find(
      (item) => item.name.toLowerCase() === key || item.aliases?.includes(key)
    );

    return technology ? [{ name: technology.name, Icon: technology.Icon }] : [];
  });
}
