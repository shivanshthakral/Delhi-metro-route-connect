import "./globals.css";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import Link from "next/link";
import ThemeToggle from "../components/ThemeToggle";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
	title: "Delhi Metro",
	description: "Modern Delhi Metro web app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body className={inter.className}>
				<ThemeProvider attribute="class" defaultTheme="system" enableSystem>
					<header className="sticky top-0 z-20 backdrop-blur bg-white/70 dark:bg-neutral-900/70 border-b border-neutral-200 dark:border-neutral-800">
						<nav className="mx-auto max-w-6xl flex items-center justify-between px-4 py-3">
							<div className="font-semibold">Delhi Metro</div>
							<ul className="flex gap-4 text-sm">
								<li><Link href="/">Home</Link></li>
								<li><Link href="/map">Map</Link></li>
								<li><Link href="/stations">Stations</Link></li>
								<li><Link href="/routes">Routes</Link></li>
							</ul>
							<ThemeToggle />
						</nav>
					</header>
					<main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
				</ThemeProvider>
			</body>
		</html>
	);
}

// client toggle moved to components
