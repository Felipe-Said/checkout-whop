import { NextRequest, NextResponse } from "next/server";
import { detectLocale } from "@/lib/i18n";

export function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const locale = detectLocale(req.headers.get("accept-language"), req.geo?.country);
  if (!req.cookies.get("locale")) {
    res.cookies.set("locale", locale, { path: "/", sameSite: "lax" });
  }
  return res;
}

export const config = {
  matcher: ["/checkout/:path*", "/admin/:path*"]
};
