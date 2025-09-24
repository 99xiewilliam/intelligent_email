"use client";

import { useState } from "react";

export default function DraftAssistantPage() {
	const [instruction, setInstruction] = useState("");
	const [context, setContext] = useState("");
	const [loading, setLoading] = useState(false);
	const [draft, setDraft] = useState("");

	async function generate() {
		if (!instruction.trim()) return;
		setLoading(true);
		setDraft("");
		const r = await fetch("/api/draft", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ instruction, threadContext: context }),
		});
		const data = await r.json();
		setDraft(data?.draft ?? "");
		setLoading(false);
	}

	return (
		<div className="min-h-screen p-6 space-y-4">
			<h1 className="text-xl font-semibold">草稿助手</h1>
			<div className="grid gap-3">
				<textarea className="border rounded p-3 min-h-[100px]" placeholder="用自然语言描述你要写的邮件…" value={instruction} onChange={(e) => setInstruction(e.target.value)} />
				<textarea className="border rounded p-3 min-h-[80px]" placeholder="可选：贴入相关上下文（邮件片段等）" value={context} onChange={(e) => setContext(e.target.value)} />
				<div className="flex gap-2">
					<button className="h-10 px-4 rounded bg-black text-white" onClick={generate} disabled={loading}>
						{loading ? "生成中…" : "生成草稿"}
					</button>
					{draft && (
						<button
							className="h-10 px-4 rounded border"
							onClick={async () => {
								await navigator.clipboard.writeText(draft);
							}}
						>
							复制
						</button>
					)}
				</div>
				{draft && (
					<pre className="border rounded p-3 whitespace-pre-wrap text-sm">{draft}</pre>
				)}
			</div>
		</div>
	);
}
