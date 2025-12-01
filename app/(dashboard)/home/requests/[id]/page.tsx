import ClubRequestProfile from "./components/ClubRequestProfile";
import UserRequestProfile from "./components/UserRequestProfile";
import { headers } from "next/headers";

interface PageProps {
  params: {
    id: string;
  };
}

export default async function RequestProfile({ params }: PageProps) {
  const headerList = await headers();
  const userType = headerList.get("x-user-role");

  const requestId = params.id;

  return (
    <div>
      {userType === "player" ? (
        <ClubRequestProfile id={requestId} />
      ) : userType === "coach" ? (
        <ClubRequestProfile id={requestId} />
      ) : userType === "club" ? (
        <UserRequestProfile id={requestId} />
      ) : (
        <></>
      )}
    </div>
  );
}
