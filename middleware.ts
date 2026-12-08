// میدل‌ور: اگر آدرس با /en یا /fa شروع نشود، کاربر را بر اساس زبان مرورگر به نسخه مناسب هدایت می‌کند
import { NextRequest, NextResponse } from "next/server";
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (/^\/(en|fa)(\/|$)/.test(pathname)) return;
  const pref = req.headers.get("accept-language")?.toLowerCase().startsWith("fa") ? "fa" : "en";
  return NextResponse.redirect(new URL(`/${pref}${pathname === "/" ? "" : pathname}`, req.url));
}
export const config = { matcher: ["/((?!_next|fonts|projects|.*\\..*).*)"] };
