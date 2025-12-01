import Image from "next/image";
import BackButtonNav from "@/components/ui/BackButtonNav";
import { viewPlayerProfile } from "@/app/actions/profileActions";

export default async function PlayerProfile({ id }: { id: string }) {
  const response = await viewPlayerProfile(id);

  if (!response.success || !response.data) {
    return (
      <div className="h-screen flex items-center justify-center text-red-400">
        Failed to load profile.
      </div>
    );
  }

  const player = response.data;

  const formattedDOB = new Date(player.dateOfBirth).toLocaleDateString(
    "en-US",
    {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <div className="h-screen bg-background text-white font-sans flex flex-col">

      {/* ---- Header ---- */}
      <div className="sticky top-0 z-50 bg-background">
        <BackButtonNav />
      </div>

      {/* ---- Content ---- */}
      <div className="overflow-y-auto h-full pb-10">
        <div className="px-6 mt-6">

          {/* Profile Picture */}
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-full overflow-hidden">
              <Image
                src={player.profilePictureUrl}
                alt={player.fullName}
                width={96}
                height={96}
                className="object-cover w-full h-full"
              />
            </div>

            <p className="text-[18px] font-semibold mt-3">
              {player.fullName}
            </p>
          </div>

          {/* Info Section */}
          <div className="mt-8 space-y-6">

            {/* Gender + DOB */}
            <div className="flex justify-between text-[14px]">
              <div>
                <p className="text-text-secondary">Gender</p>
                <p className="mt-1">{player.gender}</p>
              </div>

              <div>
                <p className="text-text-secondary">DOB</p>
                <p className="mt-1">{formattedDOB}</p>
              </div>
            </div>

            {/* Position */}
            <div>
              <p className="text-text-secondary text-[14px]">Position</p>
              <p className="mt-1 text-[14px] capitalize">{player.position}</p>
            </div>

            {/* Foot */}
            <div>
              <p className="text-text-secondary text-[14px]">Foot Dominance</p>
              <p className="mt-1 text-[14px] capitalize">
                {player.footDominance}
              </p>
            </div>

            {/* Body Type */}
            <div>
              <p className="text-text-secondary text-[14px]">Body Type</p>
              <p className="mt-1 text-[14px]">{player.bodyType}</p>
            </div>

            {/* Height */}
            <div>
              <p className="text-text-secondary text-[14px]">Height</p>
              <p className="mt-1 text-[14px]">{player.height} cm</p>
            </div>

            {/* Club (If needed) */}
            <div>
              <p className="text-text-secondary text-[14px]">Current Club ID</p>
              <p className="mt-1 text-[14px]">{player.clubId || "N/A"}</p>
            </div>

          </div>
        </div>

        {/* ---- Buttons (Approve/Reject) ---- */}
        <div className="flex items-center gap-4 px-6 mt-10 mb-6">
          <button
            className="
              flex-1 py-3 rounded-xl 
              border border-border 
              bg-[#1A1A1D]
              text-[15px] font-semibold
              text-white
              active:scale-[0.97] transition
            "
          >
            Reject
          </button>

          <button
            className="
              flex-1 py-3 rounded-xl 
              bg-brand text-white
              text-[15px] font-semibold
              active:scale-[0.97] transition
            "
          >
            Approve
          </button>
        </div>

      </div>
    </div>
  );
}
