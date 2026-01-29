"use client";

import { useState } from "react";
import { SOUNDBOARD_CONFIG } from "@/config/soundboard";
import { SoundButton } from "@/components/SoundButton";

export default function Home() {
  const [shaking, setShaking] = useState(false);

  const handlePlay = () => {
    setShaking(true);
    setTimeout(() => setShaking(false), 500);
  };

  return (
    <div
      className={`relative min-h-screen flex flex-col items-center px-4 py-8 md:py-16 z-10 ${
        shaking ? "animate-shake" : ""
      }`}
    >
      {/* Floating background emojis */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-10 text-6xl">
        <span className="absolute top-[10%] left-[5%] animate-float">📢</span>
        <span className="absolute top-[20%] right-[10%] animate-float" style={{ animationDelay: "1s" }}>💀</span>
        <span className="absolute top-[60%] left-[15%] animate-float" style={{ animationDelay: "2s" }}>🔥</span>
        <span className="absolute top-[40%] right-[5%] animate-float" style={{ animationDelay: "3s" }}>😂</span>
        <span className="absolute bottom-[15%] left-[40%] animate-float" style={{ animationDelay: "4s" }}>💯</span>
        <span className="absolute top-[75%] right-[20%] animate-float" style={{ animationDelay: "2.5s" }}>🎺</span>
      </div>

      {/* Header */}
      <header className="text-center mb-8 md:mb-12 z-10">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-yellow-300 title-glow tracking-tight">
          THE SOUNDBOARD
        </h1>
        <p className="mt-3 text-lg md:text-xl text-white/70 italic">
          tap a face. hear a sound. question your life choices.
        </p>
        <div className="mt-2 text-2xl">
          📢 💀 🔥 😂 💯
        </div>
      </header>

      {/* Sound Grid */}
      <main className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8 z-10">
        {SOUNDBOARD_CONFIG.map((config, index) => (
          <SoundButton key={index} {...config} onPlay={handlePlay} />
        ))}
      </main>

      {/* Footer */}
      <footer className="mt-12 text-white/30 text-sm z-10">
        made with zero taste and maximum volume
      </footer>
    </div>
  );
}
