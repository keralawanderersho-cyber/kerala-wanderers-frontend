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
  console.log(res, "javvvv")
  const requests: RequestItem[] = res?.data?.data?.requests || [];

  if (!requests.length) {
    return (
      <div className="mt-26 pb-24 text-center text-gray-500">
        No join requests found
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-3 pb-24">
      {requests.map((item: RequestItem, index) => (
        <ClubCard item={item} dataType="request" key={index} />
      ))}
    </div>
  );
};

export default RequestList;
