import { createSlice } from "@reduxjs/toolkit";
import { playerAttack, enemyAttack } from "../combatActions";
const playerSlice = createSlice({
  name: "player",
  initialState: {
    hp: 100,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder.addCase(enemyAttack, (state) => {
      state.hp -= 10;
    });
  },
});

export default playerSlice.reducer;