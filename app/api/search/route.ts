import { NextResponse } from "next/server";

import { getSearchSuggestions, searchContent } from "@/services/search.service";
import type { SearchContentType } from "@/services/search.service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() ?? "";
  const mode = searchParams.get("mode") ?? "suggest";
  const type = (searchParams.get("type") ?? "all") as SearchContentType | "all";
  const region = searchParams.get("region") ?? undefined;

  if (!q) {
    return NextResponse.json({ query: "", results: [], total: 0 });
  }

  if (mode === "search") {
    const response = await searchContent(q, { type, region });
    return NextResponse.json(response);
  }

  const results = await getSearchSuggestions(q, 8);
  return NextResponse.json({ query: q, results, total: results.length });
}
