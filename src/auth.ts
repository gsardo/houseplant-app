import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

// STUB: single hard-coded user until real auth (e.g. Google) is specced.
const STUB_USER = { id: "user-1", name: "user", password: "pa55word" };

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        username: { label: "Username" },
        password: { label: "Password", type: "password" },
      },
      authorize(credentials) {
        if (
          credentials?.username === STUB_USER.name &&
          credentials?.password === STUB_USER.password
        ) {
          return { id: STUB_USER.id, name: STUB_USER.name };
        }
        return null;
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  callbacks: {
    jwt({ token, user }) {
      if (user?.id) token.sub = user.id;
      return token;
    },
    session({ session, token }) {
      if (token.sub) session.user.id = token.sub;
      return session;
    },
  },
});
