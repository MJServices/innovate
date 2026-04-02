import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function proxy(request: NextRequest) {
    let response = NextResponse.next({
        request: {
            headers: request.headers,
        },
    })

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                get(name: string) {
                    return request.cookies.get(name)?.value
                },
                set(name: string, value: string, options: CookieOptions) {
                    request.cookies.set({
                        name,
                        value,
                        ...options,
                    })
                    response = NextResponse.next({
                        request: {
                            headers: request.headers,
                        },
                    })
                    response.cookies.set({
                        name,
                        value,
                        ...options,
                    })
                },
                remove(name: string, options: CookieOptions) {
                    request.cookies.set({
                        name,
                        value: '',
                        ...options,
                    })
                    response = NextResponse.next({
                        request: {
                            headers: request.headers,
                        },
                    })
                    response.cookies.set({
                        name,
                        value: '',
                        ...options,
                    })
                },
            },
        }
    )

    const { data: { user } } = await supabase.auth.getUser()

    // Protected Route Logic
    const isMeetFlowRoute = request.nextUrl.pathname.startsWith('/meetflow')
    const isLoginRoute = request.nextUrl.pathname === '/meetflow/login'
    const isSignupRoute = request.nextUrl.pathname === '/meetflow/signup'

    if (isMeetFlowRoute && !isLoginRoute && !isSignupRoute) {
        if (!user) {
            return NextResponse.redirect(new URL('/meetflow/login', request.url))
        }
    }

    // Redirect authenticated users away from login/signup
    if (user && (isLoginRoute || isSignupRoute)) {
        return NextResponse.redirect(new URL('/meetflow/dashboard', request.url))
    }

    return response
}

export const config = {
    matcher: ['/meetflow/:path*'],
}
