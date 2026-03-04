import { NextRequest, NextResponse } from "next/server";
import { getAddressProvider } from "@/lib/address-provider";

export async function GET(req: NextRequest) {
  const placeId = req.nextUrl.searchParams.get("placeId") || "";
  const provider = getAddressProvider();
  const details = await provider.details(placeId);
  return NextResponse.json(details || {});
}
