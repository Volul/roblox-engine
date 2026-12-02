import { useState } from "react";
import MoviePlayer from "./components/MoviePlayer";
import CharacterLab from "./components/CharacterLab";

export default function App() {
  const [tab, setTab] = useState<"movie" | "lab">("movie");
  return (
    <div className="min-h-screen bg-[#0d0b20] text-white" style={{ fontFamily: "Fredoka, 'Trebuchet MS', 'Segoe UI', system-ui, sans-serif" }}>
      <div className="pointer-events-none fixed inset-0 -z-0 bg-[radial-gradient(ellipse_at_top,rgba(255,170,70,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(160,90,255,0.16),transparent_55%)]" />
      <div className="relative mx-auto max-w-5xl px-4 pb-16 pt-8 sm:px-6">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-1 text-xs font-bold uppercase tracking-[0.3em] text-amber-300/80">A 3D short film · 1:00</div>
            <h1 className="bg-gradient-to-b from-amber-100 to-amber-400 bg-clip-text text-4xl font-extrabold text-transparent sm:text-5xl">
              The Price of a Wish
            </h1>
            <p className="mt-2 max-w-xl text-sm text-white/60">
              Every birthday in this town you get one wish — and the person who loves you most pays for it. Built entirely in 3D, in the browser, with
              blocky Roblox-style characters.
            </p>
          </div>
          <nav className="flex rounded-full bg-white/5 p-1 ring-1 ring-white/10">
            {(
              [
                ["movie", "🎬 Movie"],
                ["lab", "🧱 Character Lab"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  tab === id ? "bg-amber-300 text-[#2a1408]" : "text-white/60 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </header>

        <div className={tab === "movie" ? "" : "hidden"}>
          <MoviePlayer />
        </div>
        {tab === "lab" && <CharacterLab />}
      </div>
    </div>
  );
}
