import { z } from "zod";

const serverSchema = z.object({
	NEXTAUTH_URL: z.string().url().optional(),
	NEXTAUTH_SECRET: z.string().min(1).optional(),

	GOOGLE_CLIENT_ID: z.string().optional(),
	GOOGLE_CLIENT_SECRET: z.string().optional(),

	AZURE_AD_CLIENT_ID: z.string().optional(),
	AZURE_AD_CLIENT_SECRET: z.string().optional(),
	AZURE_AD_TENANT_ID: z.string().optional(),

	OPENAI_API_KEY: z.string().optional(),
	USE_OPENAI: z.string().optional(),
});

const clientSchema = z.object({
	NEXT_PUBLIC_DEMO_MODE: z.string().optional(),
});

export const env = {
	server: serverSchema.parse(process.env),
	client: clientSchema.parse({
		NEXT_PUBLIC_DEMO_MODE: process.env.NEXT_PUBLIC_DEMO_MODE,
	}),
};

export function isDemoMode(): boolean {
	return (env.client.NEXT_PUBLIC_DEMO_MODE ?? "").toLowerCase() === "true";
}

export function useOpenAI(): boolean {
	const flag = (env.server.USE_OPENAI ?? "").toLowerCase() === "true";
	return Boolean(env.server.OPENAI_API_KEY) && flag;
}
