"use client";

import { type ReactElement, useEffect, useRef, useState } from "react";

import { useTheme } from "next-themes";
import Link from "next/link";

import { leetcodeConfig } from "@/config/leetcode";
import { ActivityCalendar, type Contribution } from "@/lib/github";
import type { LeetCodeData } from "@/lib/leetcode";
import { useScrollToLatest } from "@/lib/useScrollToLatest";
import { ArrowUpRight } from "@/svgs/essentials/ArrowUpRight";
import { LeetCode as LeetCodeSvg } from "@/svgs/socials/LeetCode";

import { Container } from "../common/Container";
import { Heading } from "../common/Heading";
import { Button } from "../ui/button";

const GAP = 3;
const MIN_SIZE = 11;
const MAX_SIZE = 22;

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

type TooltipState = {
  date: string;
  count: number;
  left: number;
  top: number;
};

const isLeetCodeData = (value: unknown): value is LeetCodeData =>
  typeof value === "object" &&
  value !== null &&
  Array.isArray((value as LeetCodeData).contributions) &&
  typeof (value as LeetCodeData).solved?.all === "number";

const LeetCodeActivity = () => {
  const { resolvedTheme } = useTheme();
  const [data, setData] = useState<LeetCodeData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [blockSize, setBlockSize] = useState(16);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const { profileLink, username, subtitle, errorState, theme } = leetcodeConfig;

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const response = await fetch("/api/leetcode");
        if (!response.ok) {
          throw new Error(`LeetCode API returned: ${response.status}`);
        }

        const json: unknown = await response.json();
        if (!isLeetCodeData(json) || json.contributions.length === 0) {
          throw new Error("Invalid LeetCode response");
        }

        if (!cancelled) setData(json);
      } catch (error) {
        console.error("Failed to fetch LeetCode activity:", error);
        if (!cancelled) setHasError(true);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const contributions = data?.contributions ?? [];

  useScrollToLatest(wrapperRef, data);

  // Fit the circles to the available width
  useEffect(() => {
    const el = wrapperRef.current;
    const days = data?.contributions ?? [];
    if (!el || days.length === 0) return;

    const firstDay = new Date(`${days[0].date}T00:00:00`).getDay();
    const weeks = Math.ceil((firstDay + days.length) / 7);

    const fit = () => {
      const width = el.clientWidth - 10;
      const size = Math.floor((width - (weeks - 1) * GAP) / weeks);
      setBlockSize(Math.max(MIN_SIZE, Math.min(MAX_SIZE, size)));
    };

    fit();

    const observer = new ResizeObserver(fit);
    observer.observe(el);

    return () => observer.disconnect();
  }, [data]);

  const renderBlock = (block: ReactElement, activity: Contribution) => {
    const { x, y, width, height, rx } = block.props as {
      x: number | string;
      y: number | string;
      width: number | string;
      height: number | string;
      rx?: number | string;
    };

    const cx = Number(x) + Number(width) / 2;
    const cy = Number(y) + Number(height) / 2;
    const label = activity.count > 0 ? String(activity.count) : "";
    const fontSize = Math.max(
      6,
      Math.round(blockSize * (label.length > 1 ? 0.45 : 0.52))
    );

    const showTooltip = (e: React.MouseEvent<SVGGElement>) => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const target = e.currentTarget.getBoundingClientRect();
      const box = wrapper.getBoundingClientRect();
      const rawLeft = target.left - box.left + target.width / 2;

      setTooltip({
        date: formatDate(activity.date),
        count: activity.count,
        left: Math.max(90, Math.min(box.width - 90, rawLeft)),
        top: target.top - box.top,
      });
    };

    return (
      <g
        className="group cursor-pointer"
        onMouseEnter={showTooltip}
        onMouseLeave={() => setTooltip(null)}
        onClick={showTooltip}
      >
        {block}
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          rx={rx}
          fill="none"
          strokeWidth={1}
          className="stroke-transparent transition-colors duration-150 group-hover:stroke-neutral-900 dark:group-hover:stroke-white"
          style={{ pointerEvents: "none" }}
        />
        {label && (
          <text
            x={cx}
            y={cy}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={fontSize}
            fontWeight={700}
            fill={activity.level >= 3 ? "#2a1600" : "#ffffff"}
            style={{ pointerEvents: "none", userSelect: "none" }}
          >
            {label}
          </text>
        )}
      </g>
    );
  };

  const themeColors = theme[resolvedTheme === "dark" ? "dark" : "light"];
  const submissions = contributions.reduce((sum, day) => sum + day.count, 0);

  const stats = data
    ? [
        {
          label: "Problems solved",
          value: data.solved.all.toLocaleString(),
          hint: `${data.solved.easy} easy · ${data.solved.medium} med · ${data.solved.hard} hard`,
        },
        {
          label: "Contest rating",
          value: data.contest ? data.contest.rating.toLocaleString() : "—",
          hint: data.contest
            ? `${data.contest.attended} contests · top ${data.contest.topPercentage}%`
            : "No contests yet",
        },
        {
          label: "Max streak",
          value: data.streak.toLocaleString(),
          hint: "days in a row",
        },
        {
          label: "Submissions",
          value: submissions.toLocaleString(),
          hint: `${data.totalActiveDays} active days`,
        },
      ]
    : [];

  return (
    <Container className="space-y-6">
      <div className="mt-5 mb-1 flex items-end justify-between md:items-center">
        <Heading as="h2" className="flex items-center gap-2">
          <LeetCodeSvg className="size-7" />
          LeetCode Activity
        </Heading>

        <Link
          href={profileLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-1 text-[12px] font-medium md:text-lg"
        >
          <span className="relative">
            View Profile
            <span className="absolute bottom-0 left-0 h-0.5 w-full origin-right scale-x-0 bg-current transition-all duration-200 ease-out group-hover:origin-left group-hover:scale-x-100" />
          </span>
          <ArrowUpRight className="size-3 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:scale-150 md:size-4" />
        </Link>
      </div>

      <p className="mb-1">
        <b>{username}</b>&apos;s {subtitle}
      </p>

      {isLoading && (
        <div className="flex items-center justify-center py-16">
          <div className="text-center">
            <div className="mx-auto mb-4 size-8 animate-spin rounded-full border-2 border-amber-500 border-t-transparent" />
            <p className="text-muted-foreground text-sm">
              {leetcodeConfig.loadingDescription}
            </p>
          </div>
        </div>
      )}

      {!isLoading && hasError && (
        <div className="text-muted-foreground border-border rounded-xl border-2 border-dashed p-8 text-center">
          <div className="bg-muted mx-auto mb-4 flex size-16 items-center justify-center rounded-full">
            <LeetCodeSvg className="size-8" />
          </div>
          <p className="mb-2 font-medium">{errorState.title}</p>
          <p className="mb-4 text-sm">{errorState.description}</p>
          <Button variant="outline">
            <Link
              href={profileLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <LeetCodeSvg className="size-4" />
              {errorState.buttonText}
            </Link>
          </Button>
        </div>
      )}

      {!isLoading && !hasError && data && (
        <div className="mt-5 w-full space-y-5">
          <div className="divide-border/60 grid grid-cols-2 divide-x divide-y sm:grid-cols-4 sm:divide-y-0">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`px-4 py-3 ${index === 0 ? "sm:pl-0" : ""} ${index === stats.length - 1 ? "sm:pr-0" : ""}`}
              >
                <p className="text-muted-foreground text-xs">{stat.label}</p>
                <p className="mt-2 text-2xl font-semibold tracking-tight">
                  {stat.value}
                </p>
                <p className="text-muted-foreground mt-1 text-[11px]">
                  {stat.hint}
                </p>
              </div>
            ))}
          </div>

          <div ref={wrapperRef} className="relative w-full">
            <ActivityCalendar
              data={contributions}
              colorScheme={resolvedTheme === "dark" ? "dark" : "light"}
              maxLevel={4}
              theme={theme}
              blockSize={blockSize}
              blockMargin={GAP}
              blockRadius={10}
              fontSize={12}
              showColorLegend={false}
              showTotalCount={false}
              renderBlock={renderBlock}
              labels={{
                months: [
                  "Jan",
                  "Feb",
                  "Mar",
                  "Apr",
                  "May",
                  "Jun",
                  "Jul",
                  "Aug",
                  "Sep",
                  "Oct",
                  "Nov",
                  "Dec",
                ],
                weekdays: ["", "M", "", "W", "", "F", ""],
              }}
              style={{ color: "rgb(139, 148, 158)", margin: "0 auto" }}
            />

            {tooltip && (
              <div
                role="tooltip"
                className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full rounded-xl bg-white px-4 py-2 text-xs font-medium whitespace-nowrap text-neutral-900 shadow-lg"
                style={{ left: tooltip.left, top: tooltip.top - 8 }}
              >
                {tooltip.date}: {tooltip.count} submission
                {tooltip.count === 1 ? "" : "s"}
              </div>
            )}

            <div className="text-muted-foreground mt-4 flex items-center justify-center gap-3 text-xs">
              <span>Less</span>
              <div className="flex gap-1">
                {themeColors.map((color) => (
                  <span
                    key={color}
                    className="size-3 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <span>More</span>
            </div>
          </div>
        </div>
      )}
    </Container>
  );
};

export { LeetCodeActivity };
