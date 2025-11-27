import Club from "./components/club/Club";
import Coach from "./components/coach/Coach";
import Player from "./components/player/Player";
import { headers } from "next/headers";

// type UserType = "player" | "coach" | "club";


export default async function Registration() {
  const headerList = await headers();
  const userType = headerList.get("x-user-role");
  // const userType = "club" as UserType

  return (
    <div>
      {userType == "player" ? (
        <Player />
      ) : userType == "coach" ? (
        <Coach />
      ) : userType == "club" ? (
        <Club />
      ) : (
        <></>
      )}
    </div>
  );
}
