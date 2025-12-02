import ClubRequestProfile from "./components/ClubRequestProfile";
import UserRequestProfile from "./components/UserRequestProfile";
import { headers } from "next/headers";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function RequestProfile({ params }: PageProps) {
  const headerList = await headers();
  const userType = headerList.get("x-user-role");

  // Await params before accessing its properties
  const { id } = await params;

  return (
    <div>
      {userType === "player" ? (
        <ClubRequestProfile id={id} />
      ) : userType === "coach" ? (
        <ClubRequestProfile id={id} />
      ) : userType === "club" ? (
        <UserRequestProfile id={id} />
      ) : (
        <></>
      )}
    </div>
  );
}