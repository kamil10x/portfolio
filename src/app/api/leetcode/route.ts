import { NextResponse } from "next/server";

import { getLeetCodeData } from "@/lib/leetcode";

export async function GET() {
  try {
    const data = await getLeetCodeData();

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("LeetCode proxy error:", error);

    return NextResponse.json(
      { error: "Failed to fetch LeetCode activity" },
      { status: 502 }
    );
  }
}
