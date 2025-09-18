import { withAuth } from 'next-auth/middleware';
import { NextRequest } from 'next/server';

export default withAuth(
  function middleware(req: NextRequest) {
    console.log('Middleware executed for:', req.nextUrl.pathname);
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;

        // Admin routes protection
        if (pathname.startsWith('/admin')) {
          return token?.role === 'admin';
        }

        // API admin routes protection
        if (pathname.startsWith('/api/admin')) {
          return token?.role === 'admin';
        }

        // Protected user routes
        if (pathname.startsWith('/profile') ||
            pathname.startsWith('/orders') ||
            pathname.startsWith('/wishlist')) {
          return !!token;
        }

        // API user routes protection
        if (pathname.startsWith('/api/user')) {
          return !!token;
        }

        return true;
      },
    },
  }
);

export const config = {
  matcher: [
    '/admin/:path*',
    '/api/admin/:path*',
    '/profile/:path*',
    '/orders/:path*',
    '/wishlist/:path*',
    '/api/user/:path*'
  ]
};