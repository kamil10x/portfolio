import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import { footerLinks } from "@/config/common";
import { CurrentYear } from "@/config/CurrentYear";
import { instrumentSerif } from "@/config/font";
import { heroConfig } from "@/config/hero";

import { Container } from "./Container";
import { DitherGlobe } from "./DitherGlobe";

const Footer = () => {
  const { socialLinks: socials, name } = heroConfig;

  return (
    <footer className="relative overflow-hidden border-t border-neutral-200 bg-neutral-50/50 dark:border-neutral-800/80 dark:bg-neutral-950">
      {/* Top Hairline Status Bar */}
      <div className="border-b border-neutral-200/80 dark:border-neutral-800/80">
        <Container className="flex flex-col items-center justify-between gap-2 px-5 py-4 font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase sm:flex-row dark:text-neutral-400">
          <span>
            © <CurrentYear /> {name}
          </span>
          <span className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Open to opportunities
          </span>
        </Container>
      </div>

      <Container className="relative z-20 px-5 pt-16 sm:pt-24">
        {/* Centered Editorial Monument */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="font-mono text-xs tracking-[0.25em] text-neutral-500 uppercase dark:text-neutral-400">
            Hiring, or have a project in mind?
          </p>

          <Link
            href="/contact"
            className="group relative mt-4 inline-flex items-center gap-3 text-6xl font-medium tracking-tight text-neutral-900 transition-colors sm:text-8xl md:text-9xl dark:text-neutral-100"
          >
            <span>
              Let&apos;s{" "}
              <span
                className={`${instrumentSerif.className} font-normal italic`}
              >
                talk
              </span>
            </span>
            <ArrowUpRight className="size-9 text-neutral-400 transition-all duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 group-hover:text-neutral-950 sm:size-14 dark:text-neutral-600 dark:group-hover:text-white" />
          </Link>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-neutral-500 sm:text-base dark:text-neutral-400">
            Building resilient backend services, fault-tolerant data pipelines,
            and full-stack apps from Bapatla, India.
          </p>
        </div>

        {/* Centered Navigation & Social Strip */}
        <div className="mt-14 flex flex-col items-center gap-8 border-t border-neutral-200/80 pt-10 sm:mt-16 dark:border-neutral-800/80">
          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {footerLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap items-center justify-center gap-5">
            {socials.map(({ id, name, icon: Icon, value }) => (
              <a
                key={id}
                href={value}
                target={value.startsWith("mailto:") ? undefined : "_blank"}
                rel={
                  value.startsWith("mailto:")
                    ? undefined
                    : "noopener noreferrer"
                }
                aria-label={name}
                title={name}
                className="text-neutral-500 transition-all duration-200 hover:-translate-y-0.5 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
        </div>
      </Container>

      <div className="mt-14 mb-24 sm:mb-32" />

      {/* Analytics Pill + Dithered Earth Horizon */}
      <div className="relative flex w-full flex-col items-center">
        <DitherGlobe
          size="5xl"
          pixelSize={2}
          heightClassName="aspect-[4/1] min-h-40 sm:min-h-52"
          position="relative"
        />
      </div>
    </footer>
  );
};

export { Footer };
