import { useDispatch, useSelector } from "react-redux";
import { playerAttack, enemyAttack } from "./features/combatActions";

function App() {
  const dispatch = useDispatch();

  const playerHP = useSelector((state) => state.player.hp);
  const enemyHP = useSelector((state) => state.enemy.hp);

  return (
    <div>
      <h1>Battle</h1>

      <h2>Player HP: {playerHP}</h2>
      <h2>Enemy HP: {enemyHP}</h2>

      <button onClick={() => dispatch(playerAttack())}>
        Attack enemy
      </button>

      <button onClick={() => dispatch(enemyAttack())}>
        Enemy attack
      </button>
    </div>
  );
}

export default App;