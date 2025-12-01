import ClubCard from "./ui/ClubCard";
import { fetchMyJoinRequests } from "@/app/actions/requestAction";

interface RequestItem {
  clubId: string;
  clubName: string;
  profilePictureUrl: string;
  requestedAt: string;
  status: "pending" | "approved" | "rejected" | string;
}

const RequestList = async () => {
  const res = await fetchMyJoinRequests();
  const requests: RequestItem[] = res?.data?.requests || [];

  return (
    <div className="mt-6 space-y-3 pb-24">
      {requests.map((item: RequestItem, index) => (
        <ClubCard item={item} key={index} />
      ))}
    </div>
  );
};

export default RequestList;
