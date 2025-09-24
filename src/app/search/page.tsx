"use client";

import { useState } from "react";

export default function SearchPage() {
	const [q, setQ] = useState("");
	const [loading, setLoading] = useState(false);
	const [results, setResults] = useState<{ id: string; title: string; snippet: string }[]>([]);

	async function onSearch() {
		setLoading(true);
		await new Promise((r) => setTimeout(r, 600));
		setResults(
			Array.from({ length: 5 }).map((_, i) => ({
				id: `${i}`,
				title: `相关邮件 ${i + 1}`,
				snippet: `与“${q}”相关的内容摘要片段...`,
			}))
		);
		setLoading(false);
	}

	return (
		<div className="min-h-screen p-6 space-y-4">
			<div className="flex gap-2">
				<input className="border rounded px-3 h-10 w-full" placeholder="用自然语言搜索…" value={q} onChange={(e) => setQ(e.target.value)} />
				<button className="h-10 px-4 rounded bg-black text-white" onClick={onSearch} disabled={loading}>
					{loading ? "搜索中…" : "搜索"}
				</button>
			</div>
			<ul className="space-y-3">
				{results.map((r) => (
					<li key={r.id} className="border rounded p-3">
						<div className="font-medium">{r.title}</div>
						<div className="text-sm text-gray-600">{r.snippet}</div>
					</li>
				))}
			</ul>
		</div>
	);
}
