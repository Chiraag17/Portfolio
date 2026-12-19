import { NextResponse, type NextRequest } from "next/server";
import { projects } from "@/lib/content";

const projectPaths = new Set(projects.map(({ slug }) => `/projects/${slug}`));

export function proxy(request: NextRequest) {
  let pathname: string;
  try {
    pathname = decodeURIComponent(request.nextUrl.pathname).replace(/\/$/, "");
  } catch {
    pathname = "";
  }

  if (projectPaths.has(pathname)) return NextResponse.next();

  const destination = request.nextUrl.clone();
  destination.pathname = "/_not-found";
  return NextResponse.rewrite(destination, {
    status: 404,
    headers: { "X-Robots-Tag": "noindex" },
  });
}

export const config = { matcher: "/projects/:path*" };
