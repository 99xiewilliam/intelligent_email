import { redirect } from "next/navigation";

export default function Home() {
	// 禁用 iOS 点击高亮
	if (typeof document !== "undefined") {
		const meta = document.querySelector('meta[name="format-detection"]');
		if (!meta) {
			const m = document.createElement('meta');
			m.setAttribute('name', 'format-detection');
			m.setAttribute('content', 'telephone=no');
			document.head.appendChild(m);
		}
		document.documentElement.style.setProperty("-webkit-tap-highlight-color", "transparent");
	}
	redirect("/mail");
}
