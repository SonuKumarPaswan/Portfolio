"use client";

import { useEffect, useState } from "react";
import {
  playHoverSound,
  playClickSound,
  setSoundMuted,
  setSoundType,
} from "@/utils/sound";

export default function SoundHover() {
  const [muted, setMuted] = useState(false);
  const [type, setType] = useState<"soft" | "pop" | "glass">("soft");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const els = document.querySelectorAll("a, button, h1, h2, h3, [data-sound]");
    const onEnter = () => playHoverSound();
    const onClick = () => playClickSound();

    els.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("click", onClick);
    });

    return () => {
      els.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("click", onClick);
      });
    };
  }, []);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
  };

  const changeType = (t: "soft" | "pop" | "glass") => {
    setType(t);
    setSoundType(t);
    setOpen(false);
    // Preview sunne ke liye
    setTimeout(() => playHoverSound(), 50);
  };

  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col items-end gap-2">
      {open && (
        <div className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-black/90 p-2 shadow-2xl backdrop-blur-md">
          {(
            [
              { id: "soft", label: "Soft - Professional" },
              { id: "pop", label: "Pop - Fun" },
              { id: "glass", label: "Glass - Premium" },
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              onClick={() => changeType(s.id)}
              className={`rounded-xl px-4 py-2 text-left text-xs whitespace-nowrap transition ${
                type === s.id
                  ? "bg-violet-600 text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}

      <div className="flex gap-2">
        <button
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-sm shadow-xl backdrop-blur-md"
          title="Sound style badlo"
        >
          🎵
        </button>

        <button
          onClick={toggleMute}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-xl shadow-xl backdrop-blur-md"
          title={muted ? "Sound On karo" : "Sound Off karo"}
        >
          {muted ? "🔇" : "🔊"}
        </button>
      </div>
    </div>
  );
}