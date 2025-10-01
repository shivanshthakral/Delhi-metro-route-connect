"use client";
import { useEffect, useState } from "react";

export default function RoutesPage() {
	const [stations, setStations] = useState<string[]>([]);
	const [src, setSrc] = useState("");
	const [dst, setDst] = useState("");
	const [mode, setMode] = useState<"distance"|"time">("distance");
	const [result, setResult] = useState<any>(null);
	const apiBase = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8080";

	useEffect(() => {
		fetch(`${apiBase}/api/stations`).then(r => r.json()).then(setStations);
	}, []);

	async function findRoute() {
		setResult(null);
		const res = await fetch(`${apiBase}/api/route`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ source: src, destination: dst, mode })
		});
		const data = await res.json();
		setResult(data);
	}

	return (
		<div>
			<h1 className="text-2xl font-semibold">Find Route</h1>
			<div className="mt-4 grid gap-3 sm:grid-cols-3">
				<select value={src} onChange={e => setSrc(e.target.value)} className="rounded border px-3 py-2 border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900">
					<option value="">Source station</option>
					{stations.map(s => <option key={s} value={s}>{s}</option>)}
				</select>
				<select value={dst} onChange={e => setDst(e.target.value)} className="rounded border px-3 py-2 border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900">
					<option value="">Destination station</option>
					{stations.map(s => <option key={s} value={s}>{s}</option>)}
				</select>
				<div className="flex gap-2">
					<select value={mode} onChange={e => setMode(e.target.value as any)} className="rounded border px-3 py-2 border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900">
						<option value="distance">Shortest Distance</option>
						<option value="time">Shortest Time</option>
					</select>
					<button onClick={findRoute} className="rounded bg-blue-600 text-white px-4">Find</button>
				</div>
			</div>
			{result && (
				<div className="mt-6 rounded border border-neutral-200 dark:border-neutral-800 p-4">
					{result.distanceKm !== undefined && <div className="mb-2">Distance: <b>{result.distanceKm} km</b></div>}
					{result.timeMinutes !== undefined && <div className="mb-2">Time: <b>{result.timeMinutes} minutes</b></div>}
					<div className="text-sm opacity-80">Path:</div>
					<pre className="mt-2 whitespace-pre-wrap text-sm">{JSON.stringify(result.path, null, 2)}</pre>
				</div>
			)}
		</div>
	);
}
