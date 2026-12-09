import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const match = request.nextUrl.pathname.match(/^\/areas\/([a-z0-9-]+)-(\d{6})\/?$/);
  if (!match) return NextResponse.next();
  const [, oldSlug, pin] = match;
  const newSlug = oldSlug === "chennai-chennai" && pin === "600001" ? "chennai-gpo-chennai" : oldSlug;
  const destination = request.nextUrl.clone();
  destination.pathname = `/areas/${newSlug}`;
  return NextResponse.redirect(destination, 308);
}

export const config = { matcher: "/areas/:path*" };
