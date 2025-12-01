"use client";

import { useRouter, useSearchParams } from "next/navigation";

const FILTERS = ["All", "Coach", "Player"];

export default function ClubRequestFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentFilter = searchParams.get("filter") || "All";

  const handleFilterClick = (filter: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (filter === "All") {
      params.delete("filter"); 
    } else {
      params.set("filter", filter.toLowerCase());
    }

    router.push(`?${params.toString()}`);
  };

  return (
    <div className="mt-4 px-4 flex items-center gap-3 overflow-x-auto no-scrollbar">
      {FILTERS.map((item) => {
        const isActive =
          (item === "All" && currentFilter === "All") ||
          currentFilter === item.toLowerCase();

        return (
          <button
            key={item}
            onClick={() => handleFilterClick(item)}
            className={`px-5 py-2 text-sm rounded-full transition shadow-sm
              ${
                isActive
                  ? "bg-brand text-white shadow-md"
                  : "border border-border text-text-secondary"
              }
            `}
          >
            {item}
          </button>
        );
      })}
    </div>
  );
}
