import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { Manrope } from "next/font/google";
import { Sora } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "@/components/SessionProvider";

const uiFont = Manrope({
	variable: "--font-ui",
	subsets: ["latin"],
	display: "swap",
});

const displayFont = Sora({
	variable: "--font-display",
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	display: "swap",
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Email Copilot",
	description: "智能邮件指挥中心",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="zh" className="theme-dark">
			<body
				className={`${uiFont.variable} ${displayFont.variable} ${geistMono.variable} antialiased`}
			>
				<div className="fixed inset-0 -z-10">
					<div className="absolute inset-0 opacity-60 bg-grad-1" />
					<div className="absolute inset-0 opacity-40 bg-grad-2" />
				</div>
				<SessionProvider>
					<div className="mx-auto max-w-[1600px]">
						{children}
					</div>
				</SessionProvider>
			</body>
		</html>
	);
}
