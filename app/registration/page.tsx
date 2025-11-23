import Club from "./components/club/Club";
import Coach from "./components/coach/Coach";
import Player from "./components/player/Player";
import { headers } from "next/headers";


export default async function Registration() {
  const headerList = await headers();
  const userType = headerList.get("x-user-role");
  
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
