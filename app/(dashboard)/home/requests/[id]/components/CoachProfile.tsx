import Image from "next/image";
import BackButtonNav from "@/components/ui/BackButtonNav";
import { viewCoachProfile } from "@/app/actions/profileActions";

export default async function CoachProfile({ id }: { id: string }) {
  const response = await viewCoachProfile(id);

  if (!response.success || !response.data) {
    return (
      <div className="h-screen flex items-center justify-center text-red-400">
        Failed to load coach profile.
      </div>
    );
  }

  const coach = response.data;

  const formattedDOB = new Date(coach.dateOfBirth).toLocaleDateString(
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
                src={coach.profilePictureUrl}
                alt={coach.fullName}
                width={96}
                height={96}
                className="object-cover w-full h-full"
              />
            </div>

            <p className="text-[18px] font-semibold mt-3">
              {coach.fullName}
            </p>
          </div>

          {/* Info Section */}
          <div className="mt-8 space-y-6">

            {/* Gender + DOB */}
            <div className="flex justify-between text-[14px]">
              <div>
                <p className="text-text-secondary">Gender</p>
                <p className="mt-1">{coach.gender}</p>
              </div>

              <div>
                <p className="text-text-secondary">DOB</p>
                <p className="mt-1">{formattedDOB}</p>
              </div>
            </div>

            {/* Certification Level */}
            <div>
              <p className="text-text-secondary text-[14px]">Certification Level</p>
              <p className="mt-1 text-[14px]">{coach.certificationLevel}</p>
            </div>

            {/* Experience */}
            <div>
              <p className="text-text-secondary text-[14px]">Years of Experience</p>
              <p className="mt-1 text-[14px]">{coach.yearsOfExperience} years</p>
            </div>

            {/* Preferred Age Groups */}
            <div>
              <p className="text-text-secondary text-[14px]">Preferred Age Group</p>
              {/* <div className="flex flex-wrap gap-2 mt-1">
                {coach.preferredAgeGroup.map((age, idx) => (
                  <span
                    key={idx}
                    className="
                      text-[12px] 
                      bg-[#1A1A1D] 
                      border border-border
                      px-3 py-1 rounded-lg
                    "
                  >
                    {age}
                  </span>
                ))}
              </div> */}
            </div>

            {/* Club ID */}
            <div>
              <p className="text-text-secondary text-[14px]">Current Club ID</p>
              <p className="mt-1 text-[14px]">{coach.clubId || "N/A"}</p>
            </div>

            {/* Location */}
            <div>
              <p className="text-text-secondary text-[14px] mb-1">Location</p>
              <p className="text-[14px]">
                {coach.city}, {coach.district}, {coach.state}
              </p>
            </div>

            {/* ID Proof */}
            <div>
              <p className="text-text-secondary text-[14px] mb-2">ID Proof</p>
              <div
                className="
                  w-full
                  bg-[#1A1A1D]
                  border border-border
                  px-4 py-3
                  rounded-xl
                  flex items-center justify-between
                  text-[14px]
                "
              >
                <span className="truncate">{coach.idProofUrl}</span>
                <a
                  href={coach.idProofUrl}
                  target="_blank"
                  className="text-brand font-medium text-[14px]"
                >
                  View
                </a>
              </div>
            </div>

            {/* Resume */}
            <div>
              <p className="text-text-secondary text-[14px] mb-2">Resume</p>
              <div
                className="
                  w-full
                  bg-[#1A1A1D]
                  border border-border
                  px-4 py-3
                  rounded-xl
                  flex items-center justify-between
                  text-[14px]
                "
              >
                <span className="truncate">{coach.resumeUrl}</span>
                <a
                  href={coach.resumeUrl}
                  target="_blank"
                  className="text-brand font-medium text-[14px]"
                >
                  View
                </a>
              </div>
            </div>

            {/* Certificates */}
            <div>
              <p className="text-text-secondary text-[14px] mb-2">Certificates</p>
              <div className="space-y-2">
                {/* {coach.certificatesUrl.map((cert, idx) => (
                  <div
                    key={idx}
                    className="
                      w-full
                      bg-[#1A1A1D]
                      border border-border
                      px-4 py-3
                      rounded-xl
                      flex items-center justify-between
                      text-[14px]
                    "
                  >
                    <span className="truncate">{cert}</span>
                    <a
                      href={cert}
                      target="_blank"
                      className="text-brand font-medium text-[14px]"
                    >
                      View
                    </a>
                  </div>
                ))} */}
              </div>
            </div>

          </div>
        </div>

        {/* ---- Approve / Reject Buttons ---- */}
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
