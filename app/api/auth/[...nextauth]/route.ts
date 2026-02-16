import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import { compare } from "bcrypt";

export const authOptions = {
  session: { strategy: "jwt" }, // Wajib JWT
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials: any) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        });

        if (!user) return null;

        const isPasswordValid = await compare(credentials.password, user.password);
        if (!isPasswordValid) return null;

        // 👇 KEMBALIKAN DATA LENGKAP TERMASUK ROLE
        return {
          id: String(user.id),
          email: user.email,
          name: user.name,
          role: user.role, // Pastikan di database kolomnya 'role'
        };
      },
    }),
  ],
  callbacks: {
    // 1. Masukkan data User ke dalam Token JWT
    async jwt({ token, user }: any) {
      if (user) {
        token.id = user.id;
        token.role = user.role; // Simpan role di token
      }
      return token;
    },
    // 2. Masukkan data Token ke dalam Session (agar bisa dibaca frontend)
    async session({ session, token }: any) {
      if (session?.user) {
        session.user.id = token.id;
        session.user.role = token.role; // Simpan role di session
      }
      return session;
    },
  },
  pages: { signIn: "/login" },
};

// @ts-ignore
const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };