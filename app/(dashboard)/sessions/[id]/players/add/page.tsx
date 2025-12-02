"use client";

import BackButtonNav from "@/components/ui/BackButtonNav";
import { ArrowLeft, Search, SlidersHorizontal, Check } from "lucide-react";
import { useState } from "react";

export default function SelectPlayers() {
  const players = Array(8).fill({
    id: Math.random(),
    name: "John Doe",
    age: 19,
    pos: "GK",
    img: "/player.png", // replace with actual image
  });

  const [selected, setSelected] = useState<Record<number, boolean>>({});

  const toggleSelect = (i: number) =>
    setSelected((prev) => ({ ...prev, [i]: !prev[i] }));

  return (
    <div className="min-h-screen bg-background text-primary pb-28">
      {/* Header */}
      <BackButtonNav />

      <div className="px-5 pt-2">
        {/* Grid */}
        <div className="grid grid-cols-2 gap-4 mt-6 pb-20">
          {players.map((p, index) => (
            <div
              key={index}
              onClick={() => toggleSelect(index)}
              className="bg-surface border border-border rounded-xl overflow-hidden relative cursor-pointer"
            >
              {/* Player Image */}
              <div className="relative">
                <img src={p.img} className="w-full h-40 object-cover" />

                {/* Checkbox badge */}
                <div
                  className={`absolute top-2 left-2 w-6 h-6 rounded-md flex items-center justify-center border border-white/20 ${
                    selected[index] ? "bg-brand" : "bg-input"
                  }`}
                >
                  {selected[index] && (
                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                  )}
                </div>
              </div>

              {/* Player Info */}
              <div className="px-3 py-2">
                <p className="font-medium">{p.name}</p>

                <div className="flex justify-between text-xs text-text-secondary mt-1">
                  <span>Age: {p.age}</span>
                  <span>Posit: {p.pos}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Button */}
        <button className="w-full bg-brand hover:bg-brand-hover text-white rounded-2xl py-4 text-base font-medium">
          Add Players
        </button>
      </div>
    </div>
  );
}
