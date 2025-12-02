import Image from "next/image";
import BackButtonNav from "@/components/ui/BackButtonNav";
import { viewClubProfile } from "@/app/actions/profileActions";
import RequestJoinButton from "./RequestJoinButton";

// interface ClubResponse {
//   success: boolean;
//   message: string;
//   club: {
//     publicId: string;
//     profilePictureUrl: string;
//     clubName: string;
//     state: string;
//     district: string;
//     city: string;
//     pin: number;
//     location: {
//       type: string;
//       coordinates: [number, number];
//     };
//     facilities: string[];
//   };
// }

export default async function ClubRequestProfile({ id }: { id: string }) {
  // Call the function with the id
  const clubData = await viewClubProfile(id);

  console.log(clubData, "this is the club profile data...")

  // Handle error state
  if (!clubData.success || !clubData.data) {
    return (
      <div className="min-h-screen bg-background text-white font-sans relative">
        <BackButtonNav />
        <div className="flex items-center justify-center h-screen px-5">
          <p className="text-center text-text-secondary">
            {clubData.message || "Failed to load club profile"}
          </p>
        </div>
      </div>
    );
  }

  const club = clubData.data;

  return (
    <div className="min-h-screen bg-background text-white font-sans relative">
      {/* Header */}
      <BackButtonNav />

      {/* ---- Scrollable Area ---- */}
      <div className="overflow-y-auto h-screen pb-44 px-5">
        {/* Club Logo + Name */}
        <div className="flex flex-col items-center mt-6">
          <div className="w-24 h-24 rounded-2xl bg-black border border-border overflow-hidden">
            <Image
              src={club.profilePictureUrl}
              alt={club.clubName}
              width={100}
              height={100}
              className="object-cover w-full h-full"
            />
          </div>

          <h1 className="text-xl font-semibold mt-4">{club.clubName}</h1>
        </div>

        {/* Club Info Card */}
        <div className="bg-surface p-5 mt-6 rounded-2xl border border-border shadow-lg">
          <h2 className="text-md font-semibold mb-4">Location Details</h2>

          <div className="grid grid-cols-2 gap-y-3">
            <p className="text-text-secondary text-sm">
              <span className="text-white font-medium">State:</span>{" "}
              {club.state}
            </p>

            <p className="text-text-secondary text-sm">
              <span className="text-white font-medium">District:</span>{" "}
              {club.district}
            </p>

            <p className="text-text-secondary text-sm">
              <span className="text-white font-medium">City:</span> {club.city}
            </p>

            <p className="text-text-secondary text-sm">
              <span className="text-white font-medium">PIN:</span> {club.pin}
            </p>
          </div>
        </div>

        {/* Facilities */}
        <div className="bg-surface p-5 mt-5 rounded-2xl border border-border shadow-lg">
          <h2 className="text-md font-semibold mb-4">Facilities</h2>

          <div className="flex flex-wrap gap-2">
            {club.facilities.map((facility: string, index: number) => (
              <span
                key={index}
                className="
      text-text-secondary text-[13px] 
      bg-[#1A1A1D] px-3 py-2 rounded-xl 
      border border-[#2A2A2E]
    "
              >
                {facility}
              </span>
            ))}
          </div>
        </div>

<RequestJoinButton clubId={id}/>
      </div>
    </div>
  );
}
