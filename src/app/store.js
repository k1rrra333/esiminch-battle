import { configureStore } from "@reduxjs/toolkit";
import playerReducer from "../features/players/playerSlice";
import enemyReducer from "../features/players/enemySlice";

export const store = configureStore({
  reducer: {
    player: playerReducer,
    enemy: enemyReducer,
  },
});