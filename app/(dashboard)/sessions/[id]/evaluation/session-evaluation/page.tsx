"use client";

import BackButtonNav from "@/components/ui/BackButtonNav";

export default function SessionEvaluation() {
  const evaluations = [
    {
      title: "Coach",
      text: `The 30 days Running Challenge" provides an opportunity for participants to challenge
themselves and push their limits, while also building a sense of community with other
runners.`,
    },
    {
      title: "Content",
      text: `The 30 days Running Challenge" provides an opportunity for participants to challenge
themselves and push their limits, while also building a sense of community with other
runners.`,
    },
    {
      title: "Progress",
      text: `The 30 days Running Challenge" provides an opportunity for participants to challenge
themselves and push their limits, while also building a sense of community with other
runners.`,
    }
  ];

  return (
    <div className="min-h-screen bg-background text-primary pb-4">

      {/* Header */}
      <BackButtonNav />

      {/* Scrollable Content */}
      <div className="h-[calc(100vh-80px)] px-4 pt-4 overflow-y-auto">

        <div className="flex flex-col gap-4 pb-10">
          {evaluations.map((item, index) => (
            <div
              key={index}
              className="bg-surface border border-border rounded-xl p-4"
            >
              <p className="text-[15px] font-semibold text-primary mb-2">
                {item.title}
              </p>

              <p className="text-[13px] leading-relaxed text-secondary whitespace-pre-line">
                {item.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
