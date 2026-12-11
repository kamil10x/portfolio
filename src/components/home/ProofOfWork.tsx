import Link from "next/link";

import { Award, GraduationCap, Trophy } from "lucide-react";

import { certifications, education, proofOfWork } from "@/config/proofOfWork";
import { skillGroups } from "@/config/skills";
import { ArrowUpRight } from "@/svgs/essentials/ArrowUpRight";
import { LeetCode } from "@/svgs/technologies/LeetCode";

import { Container } from "../common/Container";
import { Heading } from "../common/Heading";
import { Reveal } from "../common/Reveal";
import { SubHeading } from "../common/SubHeading";

const CARD =
  "rounded-2xl border border-dashed border-neutral-300 bg-neutral-50/60 p-4 dark:border-neutral-800 dark:bg-neutral-900/40";

const ProofOfWork = () => {
  const { stats, leetcode, achievement } = proofOfWork;

  return (
    <Container>
      <div className="flex items-end justify-between gap-4">
        <Heading as="h2" Icon={<Trophy />}>
          Proof of Work
        </Heading>
        <SubHeading className="hidden sm:block">
          problems, contests, grades
        </SubHeading>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.08}>
            <div className={CARD}>
              <p className="text-xs tracking-wide text-neutral-500 uppercase">
                {stat.label}
              </p>
              <p className="mt-2 text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-neutral-500">{stat.hint}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <Link
          href={leetcode.profile}
          target="_blank"
          rel="noopener noreferrer"
          className={`${CARD} group flex items-center gap-4 transition-colors hover:border-neutral-400 dark:hover:border-neutral-600`}
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white p-2 shadow-sm ring ring-neutral-200 dark:bg-neutral-950 dark:ring-neutral-800">
            <LeetCode />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-medium">LeetCode profile</span>
            <span className="block text-sm text-neutral-500">
              Live solved count and contest rating above
            </span>
          </span>
          <ArrowUpRight className="size-5 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>

        <Link
          href={leetcode.medal}
          target="_blank"
          rel="noopener noreferrer"
          className={`${CARD} group flex items-center gap-4 transition-colors hover:border-neutral-400 dark:hover:border-neutral-600`}
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-amber-500 ring ring-amber-400/40">
            <Award className="size-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-medium">{achievement}</span>
            <span className="block text-sm text-neutral-500">
              View the LeetCode medal
            </span>
          </span>
          <ArrowUpRight className="size-5 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {education.map((item) => (
          <div key={item.institution} className={CARD}>
            <div className="flex items-center gap-2 text-xs tracking-wide text-neutral-500 uppercase">
              <GraduationCap className="size-4" /> Education
            </div>
            <p className="mt-2 font-medium">{item.institution}</p>
            <p className="text-sm text-neutral-500">{item.degree}</p>
            <p className="mt-2 text-sm text-neutral-500">
              {item.duration} · {item.note}
            </p>
          </div>
        ))}

        {certifications.map((item) => (
          <div key={item.credentialId} className={CARD}>
            <div className="flex items-center gap-2 text-xs tracking-wide text-neutral-500 uppercase">
              <Award className="size-4" /> Certification
            </div>
            <p className="mt-2 font-medium">{item.name}</p>
            <p className="text-sm text-neutral-500">
              {item.issuer} · {item.date}
            </p>
            <p className="mt-2 font-mono text-xs text-neutral-500">
              Credential ID: {item.credentialId}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <h3 className="mb-4 text-sm font-semibold text-neutral-800 dark:text-neutral-200">
          Skills
        </h3>
        <dl className="flex flex-col gap-3">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="flex flex-col gap-2 sm:flex-row sm:items-baseline"
            >
              <dt className="w-44 shrink-0 text-sm text-neutral-500">
                {group.title}
              </dt>
              <dd className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-dashed border-neutral-300 px-2 py-0.5 text-xs text-neutral-700 dark:border-neutral-700 dark:text-neutral-300"
                  >
                    {skill}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Container>
  );
};

export { ProofOfWork };
