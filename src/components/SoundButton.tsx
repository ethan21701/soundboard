"use client";

import { useState } from "react";
import Image from "next/image";
import { playSound } from "@/lib/playSound";
import type { SoundButtonConfig } from "@/config/soundboard";

export function SoundButton({
  name,
  photo,
  sound,
  color = "#00ff00",
  onPlay,
}: SoundButtonConfig & { onPlay: () => void }) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleClick = () => {
    playSound(sound);
    onPlay();
    setIsPlaying(true);
    setTimeout(() => setIsPlaying(false), 500);
  };

  return (
    <button
      onClick={handleClick}
      className="group flex flex-col items-center gap-2 transition-transform duration-200 hover:scale-110 cursor-pointer"
    >
      <div
        className={`relative h-28 w-28 md:h-36 md:w-36 overflow-hidden rounded-full border-4 transition-all duration-200 ${
          isPlaying ? "animate-boing" : "group-hover:animate-wiggle"
        }`}
        style={{
          borderColor: color,
          boxShadow: isPlaying
            ? `0 0 20px ${color}, 0 0 40px ${color}, 0 0 60px ${color}`
            : `0 0 8px ${color}80`,
        }}
      >
        <Image
          src={photo}
          alt={name}
          fill
          className="object-cover"
          unoptimized
        />
      </div>
    </button>
  );
}
