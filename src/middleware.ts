import { NextRequest, NextResponse } from "next/server";
import { getUser } from "@/src/lib/security";

/**
 * Middleware: bloquea rutas protegidas si no hay sesión válida.
 * Evita acceso directo a /curso/[id] y /verificar sin login.
 */
const PROTECTED = ["/curso", "/mis-cursos", "/certificado"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (!PROTECTED.some((p) => pathname.startsWith(p))) return NextResponse.next();
  const token = req.cookies.get("ergolav_session")?.value;
  if (!getUser(token)) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("redirect", pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/curso/:path*", "/mis-cursos/:path*", "/certificado/:path*"] };
