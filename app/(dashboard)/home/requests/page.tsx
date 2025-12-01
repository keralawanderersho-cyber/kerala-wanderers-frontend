import ClubRequest from "./components/ClubRequest";
import UserRequest from "./components/UserRequest";
import { headers } from "next/headers";


interface UserRequestProps {
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
}


export default async function Requests({ searchParams }: UserRequestProps) {
  const params = await searchParams;

  const headerList = await headers();
  const userType = headerList.get("x-user-role");

  return (
    <div>
      {(userType == "player" || userType == "coach") ? (
        <UserRequest search={params.search as string}/>
      ) : userType == "club" ? (
        <ClubRequest filter={params.filter as string}/>
      ) : (
        <></>
      )}
    </div>
  );
}
