"use client";

import PlayerRegistration from "./PlayerRegistration";
import PlayerPreferences from "./PlayerPreferences";
import PlayerUpload from "./PlayerUpload";
import PlayerConsent from "./PlayerConsent";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { clearImageData } from "@/store/slices/player/playerSlice";
import { useEffect } from "react";

export default function Player() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const dispatch = useDispatch();

  const lastUpdatedPage = useSelector(
    (state: RootState) => state.player.lastUpdatedPage
  );
  const image = useSelector((state: RootState) => state.player.profileImage);

  const step = searchParams.get("step") ?? lastUpdatedPage ?? "registration";

  useEffect(() => {
    // 1. Check if image exists
    if (!image && step !== "upload") return;

    // 2. Check validity (example: image.expiresAt timestamp)
    const isExpired = image?.validity && Date.now() > Number(image.validity);

    if (isExpired) {
      // 3. Remove the image from redux
      dispatch(clearImageData());

      // 4. Move user to intended step
    }
  }, [image, dispatch, router, step]);

  const goTo = (next: string) => {
    router.push(`/registration?step=${next}`, { scroll: false });
  };

  return (
    <div>
      {step === "registration" && (
        <PlayerRegistration onNext={() => goTo("preferences")} />
      )}

      {step === "preferences" && (
        <PlayerPreferences onNext={() => goTo("upload")} />
      )}

      {step === "upload" && <PlayerUpload onNext={() => goTo("consent")} />}

      {step === "consent" && <PlayerConsent />}
    </div>
  );
}
