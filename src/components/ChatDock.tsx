"use client";

import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";

export type ChatContextMail = {
	id: string;
	subject: string;
	preview: string;
};

export default function ChatDock({ currentMail, variant = "floating" as "floating" | "embedded" }: { currentMail?: ChatContextMail | null; variant?: "floating" | "embedded" }) {
	const [open, setOpen] = useState(true);
	const [input, setInput] = useState("");
	const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([]);
	const [mailContext, setMailContext] = useState<ChatContextMail | null>(currentMail ?? null);
	const [loading, setLoading] = useState(false);
	const dropRef = useRef<HTMLDivElement | null>(null);

	// 提及候选
	const [showMention, setShowMention] = useState(false);
	const [mentionIndex, setMentionIndex] = useState(0);
	const mentionOptions: ChatContextMail[] = [
		...(mailContext ? [mailContext] : []),
		{ id: "current", subject: "当前选中邮件", preview: "引用当前阅读的邮件作为上下文" },
	];

	useEffect(() => { setMailContext(currentMail ?? null); }, [currentMail?.id]);

	useEffect(() => {
		const el = dropRef.current;
		if (!el) return;
		el.addEventListener("dragover", (e) => { e.preventDefault(); el.classList.add("ring-2"); });
		el.addEventListener("dragleave", () => { el.classList.remove("ring-2"); });
		el.addEventListener("drop", (e: DragEvent) => {
			e.preventDefault();
			el.classList.remove("ring-2");
			try {
				const data = e.dataTransfer?.getData("application/json");
				if (data) {
					const parsed = JSON.parse(data) as ChatContextMail;
					setMailContext(parsed);
					insertMention(parsed);
				}
			} catch {}
		});
	}, []);

	function insertMention(mail: ChatContextMail) {
		const tag = `@${mail.subject}`;
		setInput((v) => (v.endsWith(" ") || v.length === 0 ? v + tag + " " : v + " " + tag + " "));
		setShowMention(false);
	}

	async function ask(prompt: string) {
		if (!prompt) return;
		setMessages((m) => [...m, { role: "user", content: prompt }]);
		setLoading(true);
		const r = await fetch("/api/ai/command", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt, mail: mailContext }) });
		const data = await r.json().catch(() => ({}));
		setMessages((m) => [...m, { role: "assistant", content: data?.reply ?? "[Mock] 已处理。" }]);
		setLoading(false);
	}

	async function onSend() {
		const text = input.trim();
		if (!text) return;
		setInput("");
		await ask(text);
	}

	return (
		<div className={variant === "embedded" ? "card p-0 h-full flex flex-col" : "card p-3 shadow-xl"}>
			<div className="toolbar">
				<div className="title">AI 对话</div>
				<div className="flex-1" />
				<div className="chip" onClick={() => ask("总结当前邮件")}>总结</div>
				<div className="chip" onClick={() => ask("提取行动项")}>行动</div>
				<div className="chip" onClick={() => ask("生成回复草稿")}>草稿</div>
			</div>
			<div className="p-3 space-y-3 flex-1 flex flex-col">
				{mailContext ? (
					<div className="text-xs subtle border rounded px-2 py-1">@上下文：{mailContext.subject}</div>
				) : (
					<div ref={dropRef} className="text-xs subtle border rounded px-2 py-1">拖拽邮件到此或输入 @ 使用当前邮件</div>
				)}
				<div className="border rounded p-2 bg-white/2 space-y-2 overflow-auto" style={{ minHeight: 120, flex: 1 }}>
					{messages.map((m, i) => (
						<div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
							<span className={`msg ${m.role === "user" ? "me" : ""}`}>{m.content}</span>
						</div>
					))}
					{loading && <div className="text-xs subtle">处理中…</div>}
				</div>
				<div className="relative">
					<input
						className="input flex-1 px-3 w-full"
						placeholder="和 AI 对话，输入@选择上下文或拖拽邮件…"
						value={input}
						onChange={(e) => {
							const v = e.target.value;
							setInput(v);
							setShowMention(v.endsWith("@"));
						}}
						onKeyDown={(e) => {
							if (showMention) {
								if (e.key === "ArrowDown") { e.preventDefault(); setMentionIndex((i) => (i + 1) % mentionOptions.length); }
								if (e.key === "ArrowUp") { e.preventDefault(); setMentionIndex((i) => (i - 1 + mentionOptions.length) % mentionOptions.length); }
								if (e.key === "Enter") { e.preventDefault(); insertMention(mentionOptions[mentionIndex]); }
							}
							if (e.key === "Enter" && !e.shiftKey && !showMention) { e.preventDefault(); onSend(); }
						}}
					/>
					<button className="btn btn-tonal btn-sm btn-static absolute right-2 top-1/2 -translate-y-1/2" onClick={onSend}><Send size={14} /></button>
					{showMention && (
						<div className="absolute left-2 bottom-[48px] z-10 bg-white border rounded shadow-md w-[92%] max-h-[180px] overflow-auto">
							{mentionOptions.map((m, i) => (
								<div key={m.id + i} className={`px-3 py-2 cursor-pointer ${i === mentionIndex ? "bg-black/5" : ""}`} onMouseDown={(e) => { e.preventDefault(); insertMention(m); }}>
									<div className="text-sm">{m.subject}</div>
									<div className="text-xs subtle truncate">{m.preview}</div>
								</div>
							))}
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
