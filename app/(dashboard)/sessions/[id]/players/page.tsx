"use client";

import BackButtonNav from "@/components/ui/BackButtonNav";
import { ArrowLeft, MoreVertical, Plus } from "lucide-react";

export default function Players() {
  const players = [
    { id: 1, name: "John Doe", age: 14, pos: "MF" },
    { id: 2, name: "John Doe", age: 14, pos: "GK" },
    { id: 3, name: "John Doe", age: 14, pos: "MF" },
    { id: 4, name: "John Doe", age: 14, pos: "MF" },
    { id: 5, name: "John Doe", age: 14, pos: "MF" },
    { id: 6, name: "John Doe", age: 14, pos: "MF" },
    { id: 7, name: "John Doe", age: 14, pos: "MF" },
    { id: 8, name: "John Doe", age: 14, pos: "MF" },
    { id: 9, name: "John Doe", age: 14, pos: "MF" },
  ];

  return (
    <div className="min-h-screen bg-background text-primary pb-28">

      {/* Header */}
      <BackButtonNav />

<div className="px-5 mt-4">
      {/* Table Container */}


<div className="overflow-hidden ">

  {/* Table Header */}
  <div className="grid grid-cols-5 px-3 py-3 text-xs text-text-muted border-b border-border">
    <span>No</span>
    <span>Player Name</span>
    <span className="ml-5">Age</span>
    <span>Posit.</span>
    <span className="text-right">Action</span>
  </div>

  {/* Rows */}
  {players.map((p, index) => (
    <div
      key={p.id}
      className="grid grid-cols-5 px-3 py-3 text-sm border-b border-border last:border-0"
    >
      <span className="text-text-secondary">{index + 1}</span>
      <span className="text-primary">{p.name}</span>
      <span className="text-text-secondary ml-5">{p.age}</span>
      <span className="text-text-secondary">{p.pos}</span>

      <button className="text-red-500 text-right font-medium">
        Reject
      </button>
    </div>
  ))}
</div>

      {/* Bottom Button */}
     
        <button className="w-full bg-transparent border mt-5 border-brand text-brand rounded-2xl py-4 flex items-center justify-center gap-2 text-base font-medium">
          <Plus className="w-5 h-5" />
          Add Players
        </button>

      </div>

    </div>
  );
}
