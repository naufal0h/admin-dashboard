import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { getAggregatedStats } from "@/services/statsService";

export async function GET(req) {
  await connectDB();

  const { searchParams } = new URL(req.url);
  const filter = searchParams.get("filter") || "daily";

  const data = await getAggregatedStats(filter);

  return NextResponse.json({
    data, // ✅ PENTING: WRAP KE data
  });
}
