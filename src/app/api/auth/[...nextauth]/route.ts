import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import AzureADProvider from "next-auth/providers/azure-ad";
import Credentials from "next-auth/providers/credentials";
import { env, isDemoMode } from "@/lib/env";

const providers = [] as any[];

if (env.server.GOOGLE_CLIENT_ID && env.server.GOOGLE_CLIENT_SECRET) {
	providers.push(
		GoogleProvider({
			clientId: env.server.GOOGLE_CLIENT_ID,
			clientSecret: env.server.GOOGLE_CLIENT_SECRET,
		})
	);
}

if (
	env.server.AZURE_AD_CLIENT_ID &&
	env.server.AZURE_AD_CLIENT_SECRET &&
	env.server.AZURE_AD_TENANT_ID
) {
	providers.push(
		AzureADProvider({
			clientId: env.server.AZURE_AD_CLIENT_ID,
			clientSecret: env.server.AZURE_AD_CLIENT_SECRET,
			tenantId: env.server.AZURE_AD_TENANT_ID,
		})
	);
}

if (providers.length === 0 && isDemoMode()) {
	providers.push(
		Credentials({
			name: "Demo",
			credentials: {
				email: { label: "Email", type: "email", value: "demo@example.com" },
			},
			async authorize(credentials) {
				return { id: "demo-user", name: "Demo User", email: credentials?.email ?? "demo@example.com" } as any;
			},
		})
	);
}

const handler = NextAuth({
	providers,
	session: { strategy: "jwt" },
	secret: env.server.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };
