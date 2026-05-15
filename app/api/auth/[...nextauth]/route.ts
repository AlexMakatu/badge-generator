import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import allowedUsersData from "../../../guest-badge-generator/allowed-user.json";

const allowedUsers = allowedUsersData as string[];

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  callbacks: {
    async signIn({ profile }) {
      return allowedUsers.includes(profile?.email ?? "");
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };
