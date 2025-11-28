export type CoachProfileInput = {
  fullName: string;
  dateOfBirth: string; // ISO string (YYYY-MM-DD)
  gender: string;
  certificationLevel: string;
  yearsOfExperience: number;
  preferredAgeGroup: string[];
  clubId: string;
  state: string;
  district: string;
  city: string;
};


export type CoachProfileResponse = {
  success: boolean;
  message: string;
  coach: {
    publicId: string;
    profilePictureUrl: string | null;
    fullName: string;
    dateOfBirth: string;
    gender: string;
    certificationLevel: string;
    yearsOfExperience: number;
    preferredAgeGroup: string[];
    clubId: string;
    idProofUrl: string | null;
    resumeUrl: string | null;
    certificatesUrl: string[];
    state: string;
    district: string;
    city: string;
  };
};
