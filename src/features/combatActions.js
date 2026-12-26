import { createAction } from "@reduxjs/toolkit";

export const playerAttack = createAction("combat/playerAttack");
export const enemyAttack = createAction("combat/enemyAttack");