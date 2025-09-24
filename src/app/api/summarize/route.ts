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
						{ role: "system", content: "你是邮件摘要助手，请提炼关键信息与待办。" },
						{ role: "user", content: text.slice(0, 8000) },
					],
					temperature: 0.2,
				})
			});
			const data = await r.json();
			const summary = data?.choices?.[0]?.message?.content ?? "";
			return NextResponse.json({ summary });
		} catch (e) {
			return NextResponse.json({ summary: "[OpenAI 暂不可用，返回占位摘要]" });
		}
	}

	// Mock
	return NextResponse.json({ summary: "这是一段示例摘要：该线程讨论了项目进度与周五交付的报告。" });
}
