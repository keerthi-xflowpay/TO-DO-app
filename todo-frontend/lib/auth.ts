import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import jwt from 'jsonwebtoken';

const AUTH_SECRET =
  process.env.NEXTAUTH_SECRET || 'dev-secret-change-in-production';

export const authOptions: NextAuthOptions = {
  secret: AUTH_SECRET,
  session: {
    strategy: 'jwt',
  },
  pages: {
    signIn: '/auth/signin',
  },
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const email = credentials?.email?.trim().toLowerCase();
        const password = credentials?.password;

        if (!email || !password || password.length < 4) {
          return null;
        }

        return {
          id: email,
          email,
          name: email.split('@')[0],
        };
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || 'placeholder-client-id',
      clientSecret:
        process.env.GOOGLE_CLIENT_SECRET || 'placeholder-client-secret',
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.userId = user.id || user.email || token.sub;
      }

      const userId = token.userId || token.sub || token.email || 'user';
      token.accessToken = jwt.sign(
        {
          sub: userId,
          email: token.email,
          name: token.name,
        },
        AUTH_SECRET,
        { expiresIn: '7d' },
      );

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.userId || token.sub;
      }
      session.accessToken = token.accessToken;
      return session;
    },
  },
};
