import { NextResponse, type NextRequest } from "next/server";
import { isGalleryOpen } from "@/lib/gallery";

/** Until the reveal time, /gallery behaves exactly like a page that doesn't exist. */
export function proxy(request: NextRequest) {
  if (!isGalleryOpen()) {
    return NextResponse.rewrite(new URL("/__not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/gallery", "/gallery/:path*"],
};
