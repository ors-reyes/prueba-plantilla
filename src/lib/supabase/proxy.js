import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";

// Rutas que exigen sesión. Los grupos como (private) no aparecen en la URL,
// por eso hay que listar aquí los prefijos reales.
const PRIVATE_PREFIXES = ["/panel"];
const LOGIN_PATH = "/acceso";
const HOME_PRIVATE = "/panel";

function isPrivate(pathname) {
  return PRIVATE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

// Crea una redirección conservando las cookies (y cabeceras de caché)
// que Supabase haya escrito durante la revisión de la sesión.
function redirectTo(request, pathname, supabaseResponse) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  url.search = "";

  const response = NextResponse.redirect(url);
  supabaseResponse.cookies.getAll().forEach((cookie) => {
    response.cookies.set(cookie);
  });
  for (const header of ["cache-control", "expires", "pragma"]) {
    const value = supabaseResponse.headers.get(header);
    if (value) response.headers.set(header, value);
  }
  return response;
}

export async function updateSession(request) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Verifica el token y, si hace falta, lo refresca.
  const { data } = await supabase.auth.getClaims();
  const isLoggedIn = Boolean(data?.claims);
  const { pathname } = request.nextUrl;

  if (!isLoggedIn && isPrivate(pathname)) {
    return redirectTo(request, LOGIN_PATH, supabaseResponse);
  }

  if (isLoggedIn && pathname === LOGIN_PATH) {
    return redirectTo(request, HOME_PRIVATE, supabaseResponse);
  }

  return supabaseResponse;
}