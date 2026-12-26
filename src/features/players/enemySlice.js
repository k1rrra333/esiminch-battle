import { createSlice } from "@reduxjs/toolkit";
import { playerAttack, enemyAttack } from "../combatActions";
const enemySlice = createSlice({
  name: "enemy",
  initialState: {
    hp: 100,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder.addCase(playerAttack, (state) => {
      state.hp -= 10;
    });
  },
});

export default enemySlice.reducer;