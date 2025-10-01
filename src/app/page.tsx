import Image from "next/image";

export default async function Home() {
  const apiBase = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8080";
  const res = await fetch(`${apiBase}/api/stations`, { cache: "no-store" });
  const stations: string[] = await res.json();
  return (
    <main className="min-h-screen p-8 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100">
      <h1 className="text-3xl font-semibold">Delhi Metro – Stations</h1>
      <p className="mt-2 text-sm opacity-75">Powered by your existing Java logic</p>
      <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {stations.map((s) => (
          <li key={s} className="rounded border border-neutral-200 dark:border-neutral-800 p-3 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition">
            {s}
          </li>
        ))}
      </ul>
    </main>
  );
}
