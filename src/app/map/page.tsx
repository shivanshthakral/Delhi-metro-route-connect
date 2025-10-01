"use client";
import { MapContainer, TileLayer, Marker, Polyline, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useMemo, useState } from "react";

// Simple fake coordinates layout: arrange nodes in a circle since no geo data provided.
function circleLayout(names: string[]) {
	const n = names.length;
	const r = 0.05; // degrees
	const center = { lat: 28.6139, lng: 77.2090 }; // Delhi approx
	const map: Record<string, { lat: number; lng: number }> = {};
	names.forEach((name, i) => {
		const a = (2 * Math.PI * i) / n;
		map[name] = { lat: center.lat + r * Math.sin(a), lng: center.lng + r * Math.cos(a) };
	});
	return map;
}

export default function MapPage() {
	const apiBase = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8080";
	const [stations, setStations] = useState<string[]>([]);
	const [edges, setEdges] = useState<[string, string, number][]>([] as any);

	useEffect(() => {
		fetch(`${apiBase}/api/stations`).then(r => r.json()).then(setStations);
		fetch(`${apiBase}/api/map`).then(r => r.json()).then(setEdges);
	}, []);

	const coords = useMemo(() => circleLayout(stations), [stations]);

	return (
		<div className="h-[70vh]">
			<MapContainer center={[28.6139, 77.2090]} zoom={12} style={{ height: "100%", width: "100%" }}>
				<TileLayer
					url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
					attribution="&copy; OpenStreetMap contributors"
				/>
				{edges.map(([a,b], idx) => (
					coords[a] && coords[b] ? (
						<Polyline key={idx} positions={[[coords[a].lat, coords[a].lng],[coords[b].lat, coords[b].lng]]} color="#0078D7" />
					) : null
				))}
				{stations.map((s) => (
					coords[s] ? (
						<Marker key={s} position={[coords[s].lat, coords[s].lng]}>
							<Popup>{s}</Popup>
						</Marker>
					) : null
				))}
			</MapContainer>
		</div>
	);
}
