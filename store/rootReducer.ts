import { combineReducers } from "@reduxjs/toolkit";
import playerReducer from "./slices/player/playerSlice";
import clubReducer from './slices/club/clubSlice';
import storage from "redux-persist/lib/storage";
import { persistReducer } from "redux-persist";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["player", "club"], // slices you want to persist
};

const rootReducer = combineReducers({
  player: playerReducer,
  club: clubReducer
});

export default persistReducer(persistConfig, rootReducer);
