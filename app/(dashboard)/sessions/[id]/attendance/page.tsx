"use client";

import BackButtonNav from "@/components/ui/BackButtonNav";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface Player {
  id: number;
  name: string;
  status: "present" | "absent";
}

const players: Player[] = [
  { id: 1, name: "John Doe", status: "absent" },
  { id: 2, name: "Akshay Kumar", status: "present" },
  { id: 3, name: "Sunil Chethri", status: "present" },
  { id: 4, name: "Nivin Paul", status: "absent" },
  { id: 5, name: "Neymar", status: "absent" },
  { id: 6, name: "Ronaldo", status: "present" },
  { id: 7, name: "Messi", status: "absent" },
  { id: 8, name: "Pepe", status: "absent" },
  { id: 9, name: "John Doe", status: "absent" },
  { id: 10, name: "John Doe", status: "absent" },
];

export default function Attendance() {
  return (
    <div className="min-h-screen bg-background text-primary pb-10">
      {/* Header */}
      <BackButtonNav />

<div className="px-5 pt-6">
      {/* Table Header */}
      <div className="grid grid-cols-12 text-sm text-text-secondary pb-2 border-b border-border">
        <div className="col-span-2">No</div>
        <div className="col-span-7">Player Name</div>
        <div className="col-span-3 text-right pr-3">Status</div>
      </div>

      {/* Player Rows */}
      <div className="mt-2 space-y-3">
        {players.map((player) => (
          <div
            key={player.id}
            className="grid grid-cols-12 items-center text-sm"
          >
            <div className="col-span-2 text-text-secondary">{player.id}</div>

            <div className="col-span-7">
              <p>{player.name}</p>
            </div>

            <div className="col-span-3 flex justify-end pr-3">
              <span
                className={`text-sm font-medium ${
                  player.status === "present"
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {player.status === "present" ? "Present" : "Absent"}
              </span>
            </div>
          </div>
        ))}
      </div>
      </div>
    </div>
  );
}
