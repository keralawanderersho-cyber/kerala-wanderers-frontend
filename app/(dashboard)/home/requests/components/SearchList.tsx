"use client";

import { useEffect, useState } from "react";
import ClubCard from "./ui/ClubCard";
import { searchClubs } from "@/app/actions/requestAction";

interface SearchListProps {
  search: string;
}

export default function SearchList({ search }: SearchListProps) {
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(false);

  console.log(search, "kakakakakak.");
  useEffect(() => {
    async function fetchData() {
      if (!search || search.trim().length === 0) {
        setClubs([]);
        return;
      }

      setLoading(true);

      const res = await searchClubs(search);

      console.log(res, "search ress");

      if (res.success) {
        setClubs(res.data.results ?? []);
      } else {
        setClubs([]);
      }

      setLoading(false);
    }

    fetchData();
  }, [search]);

  return (
    <div className="mt-6 space-y-3 pb-24 bg-yellow-300">
      {/* Loader */}
      {loading && (
        <p className="text-center text-sm text-gray-400">Searching...</p>
      )}

      {/* No results */}
      {!loading && clubs.length === 0 && search.length > 0 && (
        <p className="text-center text-sm text-gray-400">No clubs found</p>
      )}

      {/* Results */}
      {clubs.map((item, i) => (
        <ClubCard key={i} item={item} />
      ))}
    </div>
  );
}
