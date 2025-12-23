"use client";

import Map from "@/components/Map";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 p-6">
      <h1 className="text-xl font-bold mb-4">
        순천향대학교 셔틀버스 실시간 지도
      </h1>
      <Map />
    </main>
  );
}
