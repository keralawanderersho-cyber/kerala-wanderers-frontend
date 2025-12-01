"use client";

import { Search, X } from "lucide-react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useState } from "react";

export default function SearchInput({ initialSearch = "" }: { initialSearch?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [value, setValue] = useState(initialSearch ?? "");

  // Handle Enter key (same as NavSearch)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();

      const params = new URLSearchParams(window.location.search);


      if (value.trim()) {
        params.set("search", value.trim());
      } else {
        params.delete("search");
      }

      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    }
  };

  // Clear button
  const handleClear = () => {
    setValue("");

    const params = new URLSearchParams(searchParams.toString());
    params.delete("search");

    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="bg-surface border border-border rounded-xl px-4 py-3 flex items-center gap-3 relative mt-6">

      <Search size={18} className="text-text-secondary" />

      <input
        type="text"
        value={value}
        onKeyDown={handleKeyDown}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search club"
        className="bg-transparent text-white text-sm w-full focus:outline-none placeholder:text-text-muted"
      />

      {value && (
        <button
          onClick={handleClear}
          className="absolute right-3 text-text-muted hover:text-white"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
