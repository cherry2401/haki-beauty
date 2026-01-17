import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
    pages: {
        signIn: '/tai-khoan',
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const isAdmin = auth?.user?.role === "ADMIN";

            const isOnDashboard = nextUrl.pathname.startsWith('/admin');
            const isOnAccount = nextUrl.pathname.startsWith('/tai-khoan') && nextUrl.pathname !== '/tai-khoan';

            if (isOnDashboard) {
                if (isLoggedIn && isAdmin) return true;
                return false; // Redirect unauthenticated or non-admin to login (or home if logged in but not admin? NextAuth usually redirects to login)
            }

            if (isOnAccount) {
                if (isLoggedIn) return true;
                return false;
            }
            return true;
        },
        jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.role = (user as any).role;
            }
            return token;
        },
        session({ session, token }) {
            if (token && session.user) {
                session.user.id = token.id as string;
                // @ts-ignore
                session.user.role = token.role as string;
            }
            return session;
        },
    },
    providers: [],
} satisfies NextAuthConfig;
