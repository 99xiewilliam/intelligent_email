import { NextRequest, NextResponse } from "next/server";
import { useOpenAI } from "@/lib/env";

export async function POST(req: NextRequest) {
	const body = await req.json().catch(() => ({}));
	const { instruction, threadContext } = body as { instruction?: string; threadContext?: string };
	if (!instruction) return NextResponse.json({ error: "instruction is required" }, { status: 400 });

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
						{ role: "system", content: "你是专业的商务邮件写作助手，输出清晰、礼貌、简洁的中文邮件草稿。" },
						{ role: "user", content: `指令: ${instruction}\n\n上下文: ${threadContext ?? "(无)"}` },
					],
					temperature: 0.3,
				})
			});
			const data = await r.json();
			const draft = data?.choices?.[0]?.message?.content ?? "";
			return NextResponse.json({ draft });
		} catch (e) {
			return NextResponse.json({ draft: "[OpenAI 暂不可用，以下为占位草稿]\n\n您好，基于您的指令已生成占位草稿。" });
		}
	}

	// Mock
	return NextResponse.json({
		draft: `您好，\n\n关于您提出的事项：\n1) 我们将于本周五前完成报告并发送给您。\n2) 如需协调会议时间，建议下周一上午10:00（可调整）。\n\n如有其他需求，请随时告知。\n\n此致\n敬礼`,
	});
}
