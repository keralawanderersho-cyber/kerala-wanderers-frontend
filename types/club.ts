export interface ClubLocation {
  type: "Point";
  coordinates: [number, number];
}

export interface ClubProfileInput {
  clubName: string;
  state: string;
  district: string;
  managerName: string;
  location: ClubLocation;
  city: string;
  pin: number;
  facilities: string[];
}

export interface ClubProfileResponse {
  success: boolean;
  message: string;
  club: {
    publicId: string;
    profilePictureUrl?: string;
    clubName: string;
    state: string;
    district: string;
    managerName: string;
    location: ClubLocation;
    city: string;
    pin: number;
    addressProofUrl?: string;
    facilities: string[];
  };
}
