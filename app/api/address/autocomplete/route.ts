import { NextRequest, NextResponse } from "next/server";
import { getAddressProvider } from "@/lib/address-provider";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q") || "";
  const locale = req.nextUrl.searchParams.get("locale") || "en-US";
  const provider = getAddressProvider();
  const suggestions = await provider.autocomplete(q, locale);
  return NextResponse.json({ suggestions });
}
