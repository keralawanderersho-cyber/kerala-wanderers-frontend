import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ClubRegistrationSchema } from "@/lib/schemas/profile";

import { ClubAddressState, ClubState, ClubUploadState } from "./types";

const initialState: ClubState = {
  registrationData: null,
  address: null,
  upload: null,
  lastUpdatedPage: null,
  mediaValidity: null,
};

export const clubSlice = createSlice({
  name: "club",
  initialState,
  reducers: {
    // ---------- REGISTRATION ----------
    saveRegistrationData: (
      state,
      action: PayloadAction<ClubRegistrationSchema>
    ) => {
      state.registrationData = {
        ...state.registrationData,
        ...action.payload,
      };
      state.lastUpdatedPage = "registration";
    },

    clearRegistrationData: (state) => {
      state.registrationData = null;
    },

    // ---------- ADDRESS ----------
    saveAddressData: (state, action: PayloadAction<ClubAddressState>) => {
      state.address = { ...state.address, ...action.payload };
      state.lastUpdatedPage = "address";
    },

    clearAddressData: (state) => {
      state.address = null;
    },

    // ---------- UPLOAD ----------
    saveUploadData: (state, action: PayloadAction<ClubUploadState>) => {
      state.upload = {
        ...state.upload,
        ...action.payload,
      };
      state.lastUpdatedPage = "upload";
    },

    clearUploadData: (state) => {
      state.upload = null;
    },

    // ---------- OPTIONAL MEDIA VALIDITY ----------
    setMediaValidity: (state, action: PayloadAction<string | null>) => {
      state.mediaValidity = action.payload;
    },
  },
});

export const {
  saveRegistrationData,
  clearRegistrationData,
  saveAddressData,
  clearAddressData,
  saveUploadData,
  clearUploadData,
  setMediaValidity,
} = clubSlice.actions;

export default clubSlice.reducer;
