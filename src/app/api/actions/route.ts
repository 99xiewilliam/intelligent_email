import { NextRequest, NextResponse } from "next/server";
import { useOpenAI } from "@/lib/env";

export async function POST(req: NextRequest) {
	const body = await req.json().catch(() => ({}));
	const { text } = body as { text?: string };
	if (!text) return NextResponse.json({ error: "text is required" }, { status: 400 });

	if (useOpenAI()) {
		try {
			const apiKey = process.env.OPENAI_API_KEY!;
			const r = await fetch("https://api.openai.com/v1/chat/completions", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${apiKey}`,
				},
				body: JSON.stringify({
					model: "gpt-4o-mini",
					messages: [
						{ role: "system", content: "从邮件中提取行动项（任务、责任人、截止日期）。JSON 返回。" },
						{ role: "user", content: text.slice(0, 8000) },
					],
					temperature: 0.2,
				})
			});
			const data = await r.json();
			const raw = data?.choices?.[0]?.message?.content ?? "[]";
			return NextResponse.json({ actions: raw });
		} catch (e) {
			return NextResponse.json({ actions: [] });
		}
	}

	// Mock
	return NextResponse.json({
		actions: [
			{ title: "发送报告", assignee: "我", due: "本周五" },
			{ title: "确认会议时间", assignee: "对方", due: "下周一" },
		],
	});
}
