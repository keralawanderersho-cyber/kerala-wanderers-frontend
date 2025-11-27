import { PlayerRegistrationFormInput } from "@/lib/schemas/profile";

export type PlayerState = {
  registrationData: PlayerRegistrationFormInput | null;
  preferenceData: {
    positions: {
      defender: boolean;
      goalkeeper: boolean;
      midfielder: boolean;
      forward: boolean;
    };
    footDominance: string; // "left" | "right" | "both"
  } | null;
  profileImage: {
    image: string;
    validity: string;
  } | null;
  lastUpdatedPage: string | null;
};
