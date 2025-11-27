import { ClubRegistrationSchema } from "@/lib/schemas/profile";


export interface ClubAddressState {
  location: string;
  city: string;
  pinCode: string;
  addressProof?: string; 
}

export interface ClubUploadState {
  facilities: string[];
  clubLogo?: string;
}


export type ClubState = {
  registrationData: ClubRegistrationSchema | null;
  address: ClubAddressState | null;
  upload: ClubUploadState | null;
  lastUpdatedPage: string | null;
  mediaValidity: string | null
};
