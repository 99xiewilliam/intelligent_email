"use client";

import { signIn } from "next-auth/react";
import { isDemoMode } from "@/lib/env";

export default function LoginPage() {
	const demo = isDemoMode();
	return (
		<div className="min-h-screen flex items-center justify-center p-6">
			<div className="w-full max-w-md border rounded-lg p-6 space-y-4">
				<h1 className="text-xl font-semibold">登录到 Email Copilot</h1>
				<p className="text-sm text-gray-500">选择你的登录方式：</p>
				<div className="space-y-2">
					<button
						className="w-full h-10 rounded bg-black text-white"
						onClick={() => signIn("google")}
					>
						使用 Google 登录
					</button>
					<button
						className="w-full h-10 rounded bg-blue-600 text-white"
						onClick={() => signIn("azure-ad")}
					>
						使用 Microsoft 登录
					</button>
					{demo && (
						<button
							className="w-full h-10 rounded border"
							onClick={() => signIn("credentials", { email: "demo@example.com" })}
						>
							演示模式进入
						</button>
					)}
				</div>
			</div>
		</div>
	);
}
