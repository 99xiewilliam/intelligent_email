"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
	const [theme, setTheme] = useState<"dark" | "light">("dark");

	useEffect(() => {
		const stored = localStorage.getItem("ec-theme");
		if (stored === "light" || stored === "dark") {
			setTheme(stored);
			document.documentElement.classList.toggle("theme-dark", stored === "dark");
			document.documentElement.classList.toggle("theme-light", stored === "light");
		} else {
			document.documentElement.classList.add("theme-dark");
		}
	}, []);

	useEffect(() => {
		localStorage.setItem("ec-theme", theme);
		document.documentElement.classList.toggle("theme-dark", theme === "dark");
		document.documentElement.classList.toggle("theme-light", theme === "light");
	}, [theme]);

	return (
		<button
			className="btn btn-ghost px-3 flex items-center gap-2"
			onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
			title={theme === "dark" ? "切换到亮色" : "切换到深色"}
		>
			{theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
			<span className="text-sm opacity-80">{theme === "dark" ? "亮" : "暗"}</span>
		</button>
	);
}
