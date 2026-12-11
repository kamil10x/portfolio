import { cacheLife } from "next/cache";

import "server-only";

import { leetcodeConfig } from "@/config/leetcode";

import type { Contribution } from "./github";

export type LeetCodeData = {
  contributions: Contribution[];
  solved: { all: number; easy: number; medium: number; hard: number };
  contest: { rating: number; attended: number; topPercentage: number } | null;
  streak: number;
  totalActiveDays: number;
};

type GraphQLResponse = {
  data?: {
    matchedUser: {
      submitStatsGlobal: {
        acSubmissionNum: { difficulty: string; count: number }[];
      };
      userCalendar: {
        streak: number;
        totalActiveDays: number;
        submissionCalendar: string;
      };
    } | null;
    userContestRanking: {
      rating: number;
      attendedContestsCount: number;
      topPercentage: number;
    } | null;
  };
};

const QUERY = `query portfolio($username: String!) {
  matchedUser(username: $username) {
    submitStatsGlobal { acSubmissionNum { difficulty count } }
    userCalendar { streak totalActiveDays submissionCalendar }
  }
  userContestRanking(username: $username) {
    rating attendedContestsCount topPercentage
  }
}`;

const toUtcDate = (date: Date) => date.toISOString().slice(0, 10);

// LeetCode keys the calendar by UTC midnight (unix seconds). Expand it into
// one entry per day for the last 365 days, zeros included.
function buildYear(calendar: Record<string, number>): Contribution[] {
  const counts = new Map<string, number>();

  for (const [seconds, count] of Object.entries(calendar)) {
    const day = toUtcDate(new Date(Number(seconds) * 1000));
    counts.set(day, (counts.get(day) ?? 0) + Number(count));
  }

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);

  const days: { date: string; count: number }[] = [];
  for (let offset = 364; offset >= 0; offset--) {
    const date = new Date(today);
    date.setUTCDate(today.getUTCDate() - offset);
    const key = toUtcDate(date);
    days.push({ date: key, count: counts.get(key) ?? 0 });
  }

  const max = Math.max(1, ...days.map((day) => day.count));

  return days.map((day) => ({
    ...day,
    level: day.count === 0 ? 0 : Math.min(4, Math.ceil((day.count / max) * 4)),
  }));
}

export async function getLeetCodeData(): Promise<LeetCodeData> {
  "use cache";

  cacheLife("hours");

  const response = await fetch("https://leetcode.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Referer: `https://leetcode.com/u/${leetcodeConfig.username}/`,
      "User-Agent": "Mozilla/5.0 (portfolio activity widget)",
    },
    body: JSON.stringify({
      query: QUERY,
      variables: { username: leetcodeConfig.username },
    }),
  });

  if (!response.ok) {
    throw new Error(`LeetCode returned ${response.status}`);
  }

  const json: GraphQLResponse = await response.json();
  const user = json.data?.matchedUser;

  if (!user) {
    throw new Error("LeetCode user not found");
  }

  const solvedBy = (difficulty: string) =>
    user.submitStatsGlobal.acSubmissionNum.find(
      (item) => item.difficulty === difficulty
    )?.count ?? 0;

  const calendar = JSON.parse(user.userCalendar.submissionCalendar) as Record<
    string,
    number
  >;
  const ranking = json.data?.userContestRanking;

  return {
    contributions: buildYear(calendar),
    solved: {
      all: solvedBy("All"),
      easy: solvedBy("Easy"),
      medium: solvedBy("Medium"),
      hard: solvedBy("Hard"),
    },
    contest: ranking
      ? {
          rating: Math.round(ranking.rating),
          attended: ranking.attendedContestsCount,
          topPercentage: ranking.topPercentage,
        }
      : null,
    streak: user.userCalendar.streak,
    totalActiveDays: user.userCalendar.totalActiveDays,
  };
}
