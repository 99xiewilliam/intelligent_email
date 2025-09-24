import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
	const body = await req.json().catch(() => ({}));
	const { prompt, mail } = body as { prompt?: string; mail?: { id: string; subject: string; preview: string } };
	if (!prompt) return NextResponse.json({ error: "prompt is required" }, { status: 400 });

	// 这里可接入 OpenAI；当前返回 Mock
	const reply = `指令: ${prompt}\n\n$${mail ? `已引用邮件《${mail.subject}》` : "未引用邮件"}`;
	return NextResponse.json({ reply });
}
