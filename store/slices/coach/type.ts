import { CoachLocationInput, CoachProfessionalInput, CoachRegistrationInput } from "@/lib/schemas/profile";

export type UploadState = {
    profilePhoto: string;
    idProof: string;
    resume?: string;
    certificates: string[]    
}

export type CoachState = {
  registrationData: CoachRegistrationInput | null;
  professionalData: CoachProfessionalInput | null;
  locationData: CoachLocationInput | null;
  uploadData: UploadState | null;
  lastUpdatedPage: string | null;
  mediaValidity: string | null;
};
