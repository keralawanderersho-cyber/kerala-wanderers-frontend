import { fetchCoachJoinRequests } from "@/app/actions/requestAction";
import UserCard from "./ui/UserCard";

export default async function CoachesRequest() {
  const response = await fetchCoachJoinRequests()

  console.log(response, "coach response...")
  const { data, success, message } = response;

  if (!success) {
    return (
      <div className="px-4 mt-4 text-red-400 text-sm">
        Failed to load requests: {message}
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="px-4 mt-4 text-text-secondary text-sm">
        No player join requests found.
      </div>
    );
  }

  return (
    <div className="px-4 mt-3 space-y-4 pb-10">
      {data.map((request) => (
        <UserCard
          key={request.requestId}
          requestId={request.requestId}
          fullName={request.fullName}
          profilePictureUrl={request.profilePictureUrl as string}
          requestedAt={request.requestedAt}
          userId={request.coachId}
          userType="player"
        />
      ))}
    </div>
  );
}
