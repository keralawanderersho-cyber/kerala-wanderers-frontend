export type PlayerPosition = "forward" | "midfielder" | "defender" | "goalkeeper"
export type FootDominance = "left" | "right" | "both"

export type PlayerProfileInput = {
  fullName: string;
  dateOfBirth: string;
  gender: string;
  position: PlayerPosition;
  footDominance: FootDominance;
  bodyType: string;
  height: number;
};

export type PlayerProfileResponse = {
  success: boolean;
  message: string;
  player: {
    publicId: string;
    profilePictureUrl: string;
    fullName: string;
    age: number;
    dateOfBirth: string;
    gender: string;
    position: string;
    footDominance: string;
    bodyType: string;
    height: number;
    clubId: string;
  };
};
