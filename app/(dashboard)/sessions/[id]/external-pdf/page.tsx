"use client";

import BackButtonNav from "@/components/ui/BackButtonNav";
import { MoreVertical } from "lucide-react";

export default function ExternalPDFFiles() {
  const files = [
    {
      id: 1,
      tag: "Technical",
      title: "Inside the Practice Field",
      subtitle: "Fun Games",
    },
    {
      id: 2,
      tag: "Technical",
      title: "Inside the Practice Field",
      subtitle: "Fun Games",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-primary pb-10">

      {/* Header */}
      <BackButtonNav />

      <div className="px-4 pt-4">

        {/* PDF Cards */}
        <div className="flex flex-col gap-4">
          {files.map((file) => (
            <div
              key={file.id}
              className="w-full bg-surface border border-border rounded-xl p-4 flex items-start gap-4"
            >
              {/* PDF Icon */}
              <div className="w-14 h-14 bg-input rounded-lg flex items-center justify-center">
                <span className="text-xs font-semibold text-secondary">PDF</span>
              </div>

              {/* Text Section */}
              <div className="flex-1">
                {/* Tag */}
                <div className="mb-1">
                  <span className="bg-brand/20 text-brand text-[10px] px-2 py-0.5 rounded-md font-medium">
                    {file.tag}
                  </span>
                </div>

                {/* Title */}
                <p className="text-[15px] font-semibold text-primary leading-tight">
                  {file.title}
                </p>

                {/* Subtitle */}
                <p className="text-[12px] text-secondary">
                  {file.subtitle}
                </p>
              </div>

              {/* Menu Icon */}
              <MoreVertical className="w-5 h-5 text-secondary" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
