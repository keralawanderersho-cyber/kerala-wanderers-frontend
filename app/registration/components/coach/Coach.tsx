"use client";

import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import CoachRegistration from "./CoachRegistration";
import CoachProfessional from "./CoachProfessional";
import CoachUpload from "./CoachUpload";
import CoachLocation from "./CoachLocation";
import CoachConsent from "./CoachConsent";
import CoachUnderReview from "./CoachUnderReview";

export default function Coach() {
  const searchParams = useSearchParams();

  const step = searchParams.get("step") ?? "registration";

  const router = useRouter();

  const goTo = (next: string) => {
    router.push(`/registration?step=${next}`, { scroll: false });
  };

  return (
    <div>
      {step === "registration" && (
        <CoachRegistration onNext={() => goTo("professional")} />
      )}
      {step === "professional" && (
        <CoachProfessional onNext={() => goTo("location")} />
      )}

      {step === "location" && <CoachLocation onNext={() => goTo("upload")} />}

      {step === "upload" && <CoachUpload onNext={() => goTo("consent")} />}

      {step === "consent" && <CoachConsent />}

      {step === "review" && <CoachUnderReview />}
    </div>
  );
}
