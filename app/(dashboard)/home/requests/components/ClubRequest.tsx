import CoachesRequest from "./CoachesRequest";
import PlayersRequest from "./PlayersRequest";
import ClubRequestFilter from "./ui/ClubRequestFilter";
import BackButtonNav from "@/components/ui/BackButtonNav";

export default function ClubRequest({ filter }: { filter: string }) {
  return (
    <div className="min-h-screen bg-background text-white font-sans">
      {/* ---- Header ---- */}
      <BackButtonNav />

      {/* ---- Filters Tabs ---- */}
      <ClubRequestFilter />

      {/* Section Title */}
      <p className="px-4 mt-5 text-white font-semibold capitalize">
        {filter || "all"}
      </p>

      {filter === "player" ? (
        <PlayersRequest />
      ) : filter === "coach" ? (
        <CoachesRequest />
      ) : (
        <></>
      )}
    </div>
  );
}
