import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  // Next.js 16 + @supabase/ssr requires getAll / setAll
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const url = request.nextUrl.clone()
  const path = url.pathname

  console.log(`[PROXY] Intercepted path: ${path} | User: ${user ? user.id : 'null'}`);

  const isMeetflowArea = path.startsWith('/meetflow')
  const isAuthRoute = path.startsWith('/meetflow/login') || path.startsWith('/meetflow/signup')

  if (isMeetflowArea) {
    if (!user && !isAuthRoute) {
      url.pathname = '/meetflow/login'
      return NextResponse.redirect(url)
    }

    if (user && isAuthRoute) {
      url.pathname = '/meetflow/dashboard'
      return NextResponse.redirect(url)
    }
  }

  return supabaseResponse
}

export const config = {
  matcher: ['/meetflow/:path*'],
}
