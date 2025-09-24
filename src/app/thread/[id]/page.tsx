import { notFound } from "next/navigation";

export default function ThreadDetail({ params }: { params: { id: string } }) {
	const { id } = params;
	if (!id) return notFound();
	return (
		<div className="h-screen grid grid-cols-[320px_1fr]">
			<aside className="border-r p-4 overflow-y-auto">
				<h2 className="font-semibold mb-3">相关邮件</h2>
				<ul className="space-y-2">
					{Array.from({ length: 8 }).map((_, i) => (
						<li key={i} className="p-3 rounded hover:bg-gray-50">子线程 {i + 1}</li>
					))}
				</ul>
			</aside>
			<section className="p-6 overflow-y-auto space-y-6">
				<div>
					<h1 className="text-xl font-semibold">线程 #{id} 详情</h1>
					<p className="text-gray-600">主题：示例主题</p>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					<div className="border rounded p-4">
						<h3 className="font-semibold mb-2">AI 摘要</h3>
						<p className="text-sm text-gray-700">这里显示对话摘要与关键点。</p>
					</div>
					<div className="border rounded p-4">
						<h3 className="font-semibold mb-2">行动项</h3>
						<ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
							<li>在周五前发送报告</li>
							<li>安排下周一会议</li>
						</ul>
					</div>
				</div>
			</section>
		</div>
	);
}
