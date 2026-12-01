import { NextResponse, type NextRequest } from 'next/server';

/**
 * Blog pagination lives at /blog/page-N. The old query form (/blog?page=N)
 * and /blog/page-1 redirect to the clean URL with the query stripped.
 * This runs only on the paths in `config.matcher`.
 */
export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  if (pathname === '/blog/page-1') {
    return NextResponse.redirect(new URL('/blog', request.url), 308);
  }
  const page = searchParams.get('page');
  if (pathname === '/blog' && page !== null) {
    const n = Number(page);
    const target = Number.isInteger(n) && n >= 2 ? `/blog/page-${n}` : '/blog';
    return NextResponse.redirect(new URL(target, request.url), 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/blog', '/blog/page-1'],
};
