"use client";

import BackButtonNav from "@/components/ui/BackButtonNav";
import { ChevronRight } from "lucide-react";

export default function Evaluation() {
  const items = [
    {
      title: "Session Evaluation",
      subtitle: "Evaluate the session",
    },
    {
      title: "Key Note of Players",
      subtitle: "Note of Players",
    },
    {
      title: "Additional Notes",
      subtitle: "If there is any",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-primary pb-10">

      {/* Header */}
      <BackButtonNav />

      <div className="px-4 pt-4">

        {/* Item Cards */}
        <div className="flex flex-col gap-4">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="bg-surface border border-border rounded-xl p-4 flex items-center justify-between"
            >
              <div>
                <p className="text-[15px] font-semibold text-primary">
                  {item.title}
                </p>
                <p className="text-[12px] text-secondary">
                  {item.subtitle}
                </p>
              </div>

              <ChevronRight className="w-5 h-5 text-secondary" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
