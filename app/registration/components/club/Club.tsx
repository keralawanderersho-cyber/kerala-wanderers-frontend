"use client";

import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { clearImageData } from "@/store/slices/player/playerSlice";
import { useEffect } from "react";
import ClubRegistration from "./ClubRegistration";
import ClubAddress from "./ClubAddress";
import ClubUpload from "./ClubUpload";
import ClubConsent from "./ClubConsent";
import ClubUnderVerification from "./ClubUnderVerification";

export default function Club() {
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
        <ClubRegistration onNext={() => goTo("address")} />
      )}

      {step === "address" && (
        <ClubAddress onNext={() => goTo("upload")} />
      )}

      {step === "upload" && <ClubUpload onNext={() => goTo("consent")} />}

      {step === "consent" && <ClubConsent />}

      {step === "review" && <ClubUnderVerification />}
    </div>
  );
}
