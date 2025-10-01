"use client";

import { useTheme } from "next-themes";

export default function ThemeToggle() {
	const { theme, setTheme } = useTheme();
	const isDark = theme === "dark";
	return (
		<button
			onClick={() => setTheme(isDark ? "light" : "dark")}
			className="rounded border border-neutral-200 dark:border-neutral-700 px-3 py-1 text-sm"
		>
			{isDark ? "Light" : "Dark"}
		</button>
	);
}


