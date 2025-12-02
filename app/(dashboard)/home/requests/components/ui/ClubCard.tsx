import Image from "next/image";
import Link from "next/link";

interface RequestItem {
  clubId: string;
  clubName: string;
  profilePictureUrl: string;
  requestedAt: string;
  status: "pending" | "approved" | "rejected" | string;
}

// ===============================
// ✅ Utility Functions (Typed)
// ===============================
const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const getStatusColor = (status: string): string => {
  switch (status) {
    case "pending":
      return "text-yellow-400";
    case "approved":
      return "text-green-400";
    case "rejected":
      return "text-red-400";
    default:
      return "text-text-secondary";
  }
};

const ClubCard = ({
  item,
  dataType,
}: {
  item: RequestItem;
  dataType: "request" | "search";
}) => {
  return (
    <Link
      href={`/home/requests/${item.clubId}`}
      key={item.clubId}
      className="bg-surface p-4 rounded-2xl border border-border flex items-center gap-4 shadow-md"
    >
      {/* Club Logo */}
      <div className="w-14 h-14 rounded-xl overflow-hidden bg-black border border-border">
        <Image
          src={item.profilePictureUrl}
          alt={item.clubName}
          width={56}
          height={56}
          className="object-cover w-full h-full"
        />
      </div>

      {/* Text Details */}
      <div className="flex-1">
        <p className="font-semibold text-[15px]">{item.clubName}</p>

        {dataType === "request" && (
          <>
            <p className="text-[11px] text-text-secondary mt-0.5">
              Requested on: {formatDate(item.requestedAt)}
            </p>
            <p
              className={`text-[12px] mt-1 font-medium ${getStatusColor(
                item.status
              )}`}
            >
              {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
            </p>
          </>
        )}
      </div>
    </Link>
  );
};

export default ClubCard;
