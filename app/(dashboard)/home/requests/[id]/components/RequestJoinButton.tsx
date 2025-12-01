"use client";

import { useTransition } from "react";
import { requestToJoinClub } from "@/app/actions/requestAction";

export default function RequestJoinButton({ clubId }: { clubId: string }) {
  const [pending, startTransition] = useTransition();

  const handleJoinRequest = () => {
    startTransition(async () => {
      const response = await requestToJoinClub(clubId);

      if (response.success) {
        alert("Join request sent successfully!");
      } else {
        alert(response.message || "Failed to send request");
      }
    });
  };

  return (
    <button
      onClick={handleJoinRequest}
      disabled={pending}
      className="
        w-full py-3 mt-5 rounded-xl bg-brand text-white
        text-[15px] font-semibold shadow-lg
        border border-border active:scale-[0.98] transition
        disabled:opacity-50
      "
    >
      {pending ? "Requesting..." : "Request to Join"}
    </button>
  );
}
