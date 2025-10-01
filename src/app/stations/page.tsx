"use server";

function getLineColor(code: string) {
	const line = code.split("~")[1] || "";
	if (line.includes("B")) return "bg-blue-600";
	if (line.includes("Y")) return "bg-yellow-500";
	if (line.includes("R")) return "bg-red-600";
	if (line.includes("G")) return "bg-green-600";
	if (line.includes("O")) return "bg-orange-500";
	if (line.includes("P")) return "bg-pink-600";
	return "bg-neutral-500";
}

export default async function StationsPage({ searchParams }: { searchParams: { q?: string } }) {
	const apiBase = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8080";
	const res = await fetch(`${apiBase}/api/stations`, { cache: "no-store" });
	const stations: string[] = await res.json();
	const q = (searchParams.q || "").toLowerCase();
	const filtered = stations.filter(s => s.toLowerCase().includes(q));
	return (
		<div>
			<h1 className="text-2xl font-semibold">Stations</h1>
			<form action="/stations" className="mt-4">
				<input name="q" defaultValue={searchParams.q} placeholder="Search stations..." className="w-full sm:w-80 rounded border px-3 py-2 border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900" />
			</form>
			<div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
				{filtered.map((s) => (
					<div key={s} className="rounded border border-neutral-200 dark:border-neutral-800 p-4">
						<div className="flex items-center justify-between">
							<div>{s.split("~")[0]}</div>
							<span className={`h-2 w-10 rounded ${getLineColor(s)}`}></span>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
