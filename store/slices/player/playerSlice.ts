import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { PlayerState } from "./types";
import { PlayerRegistrationFormInput } from "@/lib/schemas/profile";

const initialState: PlayerState = {
  registrationData: null,
  preferenceData: null,
  profileImage: null,
  lastUpdatedPage: null
};

export const playerSlice = createSlice({
  name: "player",
  initialState,
  reducers: {
    saveRegistrationData: (
      state,
      action: PayloadAction<PlayerRegistrationFormInput>
    ) => {
      state.registrationData = {
        ...state.registrationData,
        ...action.payload,
      };
      state.lastUpdatedPage = "registration"
    },

    clearRegistrationData: (state) => {
      state.registrationData = null;
    },

    savePreferenceData: (
      state,
      action: PayloadAction<{
        positions: {
          defender: boolean;
          goalkeeper: boolean;
          midfielder: boolean;
          forward: boolean;
        };
        footDominance: string;
      }>
    ) => {
      state.preferenceData = {
        ...state.preferenceData,
        ...action.payload,
      };
      state.lastUpdatedPage = "preferences"
    },

    clearPreferenceData: (state) => {
      state.preferenceData = null;
    },

    saveImageData: (
      state,
      action: PayloadAction<{
        image: string;
        validity: string;
      }>
    ) => {
      state.profileImage = {
        ...state.profileImage,
        ...action.payload,
      };
      state.lastUpdatedPage = "upload"
    },

    clearImageData: (state) => {
      state.profileImage = null;
    },
  },
});

export const {
  saveRegistrationData,
  clearRegistrationData,
  savePreferenceData,
  clearPreferenceData,
  saveImageData,
  clearImageData
} = playerSlice.actions;
export default playerSlice.reducer;
