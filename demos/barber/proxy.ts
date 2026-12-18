import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

// Keep the Supabase session fresh (refreshed tokens are written back to cookies).
export async function proxy(req: NextRequest) {
  let res = NextResponse.next({ request: req });
  // Without Supabase configured (a fresh Vercel project, say) the session refresh is skipped instead of throwing a bare
  // "Internal Server Error" for every route; pages then show their own "That didn't load" state.
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anon) return res;
  try {
    const supabase = createServerClient(url, anon, {
      cookies: {
        getAll: () => req.cookies.getAll(),
        setAll: (list) => {
          list.forEach(({ name, value }) => req.cookies.set(name, value));
          res = NextResponse.next({ request: req });
          list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
        },
      },
    });
    const { data } = await supabase.auth.getUser();
    // Open demo: the studio loads straight in as the shop owner instead of the sign-in page. The demo accounts and
    // password are synthetic and published (see lib/actions/demo.ts); this never runs outside DEMO_MODE=1.
    // A customer session (Casey, Riley) is swapped for the owner too, so /studio never bounces to /account or the sign-in page.
    const isCustomer = !!data.user?.email?.endsWith('@customers.halden-demo.test');
    if ((!data.user || isCustomer) && process.env.DEMO_MODE === '1' && req.nextUrl.pathname.startsWith('/studio')) {
      await supabase.auth.signInWithPassword({ email: 'owner@halden-demo.test', password: 'halden-demo-login' });
    }
  } catch (e) {
    console.error('proxy: Supabase session refresh failed', e instanceof Error ? e.message : e);
  }
  return res;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|ico|woff2|txt|xml)$).*)'],
};
