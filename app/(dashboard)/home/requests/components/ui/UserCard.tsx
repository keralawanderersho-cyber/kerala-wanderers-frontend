"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

interface UserCardProps {
  requestId: string;
  fullName: string;
  profilePictureUrl: string;
  requestedAt: string;
  userId: string;
  userType: "player" | "coach";
}

export default function UserCard({
  fullName,
  profilePictureUrl,
  requestedAt,
  userId,
  userType,
}: UserCardProps) {
  const router = useRouter();

  // Format date
  const formattedDate = new Date(requestedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

  const handleView = () => {
    // Example route: /home/requests/12345
    router.push(`/home/requests/${userId}&userType=${userType}`);
  };

  return (
    <div
      className="
        bg-surface 
        border border-border 
        rounded-2xl 
        p-3
        flex items-center justify-between
        shadow-sm
      "
    >
      {/* Left side */}
      <div className="flex items-center gap-3">
        {/* Profile Image */}
        <div className="w-12 h-12 rounded-full overflow-hidden">
          <Image
            src={profilePictureUrl}
            alt={fullName}
            width={48}
            height={48}
            className="object-cover w-full h-full"
          />
        </div>

        {/* Texts */}
        <div>
          <p className="text-white font-semibold text-[15px]">{fullName}</p>
          <p className="text-text-secondary text-[12px] mt-0.5">
            {formattedDate}
          </p>
        </div>
      </div>

      {/* View Button */}
      <button
        onClick={handleView}
        className="text-brand text-[14px] font-medium active:scale-95 transition"
      >
        View
      </button>
    </div>
  );
}
