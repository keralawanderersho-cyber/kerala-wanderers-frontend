import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CoachState } from "./type";
import {
  CoachLocationInput,
  CoachProfessionalInput,
  CoachRegistrationInput,
} from "@/lib/schemas/profile";

const initialState: CoachState = {
  registrationData: null,
  professionalData: null,
  locationData: null,
  uploadData: null,
  lastUpdatedPage: null,
  mediaValidity: null,
};

export const coachSlice = createSlice({
  name: "coach",
  initialState,
  reducers: {
    // Registration
    saveRegistrationData: (
      state,
      action: PayloadAction<CoachRegistrationInput>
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

    // Professional
    saveProfessionalData: (
      state,
      action: PayloadAction<CoachProfessionalInput>
    ) => {
      state.professionalData = {
        ...state.professionalData,
        ...action.payload,
      };
      state.lastUpdatedPage = "professional";
    },

    clearProfessionalData: (state) => {
      state.professionalData = null;
    },

    // Location
    saveLocationData: (state, action: PayloadAction<CoachLocationInput>) => {
      state.locationData = {
        ...state.locationData,
        ...action.payload,
      };
      state.lastUpdatedPage = "location";
    },

    clearLocationData: (state) => {
      state.locationData = null;
    },

    // Upload
    setProfilePhoto: (state, action: PayloadAction<string>) => {
      if (!state.uploadData)
        state.uploadData = { profilePhoto: "", idProof: "", certificates: [] };
      state.uploadData.profilePhoto = action.payload;
      state.lastUpdatedPage = "upload";
    },

    setIdProof: (state, action: PayloadAction<string>) => {
      if (!state.uploadData)
        state.uploadData = { profilePhoto: "", idProof: "", certificates: [] };
      state.uploadData.idProof = action.payload;
      state.lastUpdatedPage = "upload";
    },

    setResume: (state, action: PayloadAction<string>) => {
      if (!state.uploadData)
        state.uploadData = { profilePhoto: "", idProof: "", certificates: [] };
      state.uploadData.resume = action.payload;
      state.lastUpdatedPage = "upload";
    },

    addCertificate: (state, action: PayloadAction<string>) => {
      if (!state.uploadData)
        state.uploadData = { profilePhoto: "", idProof: "", certificates: [] };
      state.uploadData.certificates.push(action.payload);
      state.lastUpdatedPage = "upload";
    },

    removeCertificate: (state, action: PayloadAction<string>) => {
      if (!state.uploadData) return;
      state.uploadData.certificates = state.uploadData.certificates.filter(
        (cert) => cert !== action.payload
      );
      state.lastUpdatedPage = "upload";
    },

    clearUploads: (state) => {
      state.uploadData = null;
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
  saveProfessionalData,
  clearProfessionalData,
  saveLocationData,
  clearLocationData,
  setProfilePhoto,
  setIdProof,
  setResume,
  addCertificate,
  removeCertificate,
  clearUploads,
} = coachSlice.actions;

export default coachSlice.reducer;
