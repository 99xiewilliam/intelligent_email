"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, Star, Inbox, Send, FileText, Sparkles, Plus, ArrowLeft, Reply, ReplyAll, Share2 } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import ChatDock from "@/components/ChatDock";

type MailItem = {
	id: string;
	subject: string;
	sender: string;
	preview: string;
	date: string;
	unread?: boolean;
};

const mockFolders = [
	{ id: "inbox", name: "收件箱", icon: Inbox },
	{ id: "starred", name: "星标", icon: Star },
	{ id: "sent", name: "已发送", icon: Send },
	{ id: "drafts", name: "草稿", icon: FileText },
];

function useMockMails(folder: string) {
	return useMemo<MailItem[]>(() => {
		return Array.from({ length: 24 }).map((_, i) => ({
			id: `${folder}-${i}`,
			subject: `示例主题 ${i + 1}`,
			sender: i % 3 === 0 ? "Zhang" : i % 3 === 1 ? "Lee" : "Chan",
			preview: "这是预览片段，展示邮件的部分正文……",
			date: "今天",
			unread: i % 5 === 0,
		}));
	}, [folder]);
}

export default function MailPage() {
	const [currentFolder, setCurrentFolder] = useState("inbox");
	const mails = useMockMails(currentFolder);
	const [selectedId, setSelectedId] = useState<string | null>(mails[0]?.id ?? null);
	const selectedMail = mails.find((m) => m.id === selectedId) ?? null;

	// 中栏：阅读/写信模式
	const [mode, setMode] = useState<"read" | "compose">("read");
	const [to, setTo] = useState("");
	const [cc, setCc] = useState("");
	const [subject, setSubject] = useState("");
	const [body, setBody] = useState("");

	useEffect(() => {
		// 每次选择邮件回到阅读模式
		setMode("read");
	}, [selectedId]);

	return (
		<div className="min-h-screen p-4 md:p-6">
			<div className="glass rounded-2xl p-3 md:p-4 border">
				{/* 顶栏 */}
				<header className="flex items-center gap-3 md:gap-4 px-2 md:px-3 py-2">
					<div className="h2 font-semibold">Email Copilot</div>
					<div className="flex-1" />
					<div className="relative w-[200px] md:w-[320px]">
						<input className="input w-full pl-10 pr-3" placeholder="搜索…" />
						<Search className="absolute left-3 top-1/2 -translate-y-1/2" size={18} />
					</div>
					<ThemeToggle />
				</header>

				{/* 三栏布局：左列表 / 中正文写信 / 右 AI 面板 */}
				<div className="grid grid-cols-1 md:grid-cols-[300px_1fr_380px] gap-3 md:gap-4 p-2 md:p-3">
					{/* 左：邮件列表 */}
					<aside className="card p-2 md:p-3 overflow-auto h-[calc(100vh-160px)] md:h-[calc(100vh-170px)] lift">
						<nav className="space-y-1">
							{mails.map((m) => (
								<button
									key={m.id}
									className={`item-row w-full text-left px-3 py-2 rounded-lg ${selectedId === m.id ? "bg-white/5" : "hover:bg-white/5"}`}
									onClick={() => setSelectedId(m.id)}
								>
									<div className="flex items-center justify-between">
										<div className="font-medium truncate pr-4">{m.subject}</div>
										<div className="text-xs subtle">{m.date}</div>
									</div>
									<div className="text-sm subtle truncate">{m.preview}</div>
									<div className="text-xs subtle">{m.sender}</div>
								</button>
							))}
						</nav>
					</aside>

					{/* 中：阅读/写信 */}
					<section className="grid grid-rows-[auto_1fr_auto] card overflow-hidden h-[calc(100vh-160px)] md:h-[calc(100vh-170px)] lift">
						{/* 工具条：标题 + 动作组 */}
						<div className="border-b px-5 py-3 flex items-center justify-between">
							<div className="h2 truncate">{mode === "read" ? (selectedMail?.subject ?? "未选择邮件") : (subject || "新邮件")}</div>
							<div className="flex items-center gap-2">
								{mode === "compose" ? (
									<button className="btn btn-ghost btn-sm btn-static" onClick={() => setMode("read")}><ArrowLeft size={14} /> 返回阅读</button>
								) : (
									<>
										<button className="btn btn-ghost btn-sm btn-static"><Reply size={14} /> 回复</button>
										<button className="btn btn-ghost btn-sm btn-static"><ReplyAll size={14} /> 全部回复</button>
										<button className="btn btn-ghost btn-sm btn-static"><Share2 size={14} /> 转发</button>
										<button className="btn btn-tonal btn-sm btn-static"><Sparkles size={14} /> 总结</button>
										<button className="btn btn-primary btn-sm btn-static" onClick={() => { setMode("compose"); setTo(""); setCc(""); setSubject(""); setBody(""); }}><Plus size={14} /> New Email</button>
									</>
								)}
							</div>
						</div>

						{/* 主体：阅读 or 写信 */}
						<div className="overflow-auto p-5">
							{mode === "read" ? (
								selectedMail ? (
									<div className="space-y-2 max-w-[820px]">
										<div className="text-sm subtle">来自：{selectedMail.sender} · {selectedMail.date}</div>
										<p className="text-[15px] leading-7 opacity-90">{selectedMail.preview.repeat(10)}</p>
									</div>
								) : (
									<div className="text-sm subtle">请选择一封邮件</div>
								)
							) : (
								<div className="space-y-3 max-w-[820px]">
									<div className="flex items-center gap-2">
										<input className="input flex-1 px-3" placeholder="To" value={to} onChange={(e) => setTo(e.target.value)} />
										<input className="input flex-1 px-3" placeholder="Cc" value={cc} onChange={(e) => setCc(e.target.value)} />
									</div>
									<input className="input w-full px-3" placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
									<textarea className="border rounded w-full p-3 min-h-[300px]" placeholder="Type / to insert files and more" value={body} onChange={(e) => setBody(e.target.value)} />
								</div>
							)}
						</div>

						{/* 底部：阅读模式为快速回复输入；写信模式为发送栏 */}
						<div className="border-t p-3 flex items-center gap-2">
							{mode === "compose" ? (
								<button className="btn btn-primary btn-sm btn-static"><Send size={14} /> 发送</button>
							) : (
								<>
									<input className="input flex-1 px-3" placeholder="快速回复…（占位）" />
									<button className="btn btn-primary btn-sm btn-static">发送</button>
								</>
							)}
						</div>
					</section>

					{/* 右：AI 对话（嵌入式） */}
					<aside className="card overflow-hidden h-[calc(100vh-160px)] md:h-[calc(100vh-170px)] lift p-0">
						<ChatDock currentMail={selectedMail ? { id: selectedMail.id, subject: selectedMail.subject, preview: selectedMail.preview } : null} variant="embedded" />
					</aside>
				</div>
			</div>
		</div>
	);
}
