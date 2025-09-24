import Link from "next/link";

export default function InboxPage() {
	return (
		<div className="h-screen grid grid-cols-[320px_1fr]">
			<aside className="border-r p-4 overflow-y-auto">
				<div className="flex items-center justify-between mb-4">
					<h2 className="font-semibold">收件箱</h2>
					<Link href="/search" className="text-sm text-blue-600">搜索</Link>
				</div>
				<ul className="space-y-2">
					{Array.from({ length: 10 }).map((_, i) => (
						<li key={i} className="p-3 rounded hover:bg-gray-50">
							<Link href={`/thread/${i}`}>示例邮件主题 {i + 1}</Link>
						</li>
					))}
				</ul>
			</aside>
			<section className="p-6 overflow-y-auto">
				<h1 className="text-xl font-semibold mb-2">欢迎使用 Email Copilot</h1>
				<p className="text-gray-600">请选择左侧的邮件查看详情、摘要与行动项。</p>
			</section>
		</div>
	);
}
