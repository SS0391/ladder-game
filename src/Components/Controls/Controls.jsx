import Styles from "./Controls.module.css";
import { useGame } from "../../Context/GameContext/GameContext.jsx";

const Controls = () => {
  const { players, currentTurn, diceValue, isMoving, gameState, message, rollDice, resetGame } = useGame();

  const activePlayer = players[currentTurn];

  return (
    <div className={Styles.controlContainer}>
      {/*Show the players turn */}
      <div className={Styles.turnIndicator}>
        <span className={Styles.playerDot} style={{ backgroundColor: activePlayer.color }} />
        <h2>{activePlayer.name}'s sin tur</h2>
      </div>
      <div className={Styles.diceSection}>
        <div className={Styles.diceBox}>{diceValue ? diceValue : "?"}</div>
        {gameState === "finished" ? (
          <button className={Styles.rollBtn} onClick={rollDice} disabled={isMoving} style={{ opacity: isMoving ? 0.6 : 1 }}>
            {isMoving ? "Bevegers seg" : "Trill terningen"}
          </button>
        ) : (
          <button className={Styles.rollBtn} onClick={rollDice} disabled={isMoving} style={{ opacity: isMoving ? 0.6 : 1 }}>
            {isMoving ? "Beveger seg..." : "Trill terningen"}
          </button>
        )}
      </div>
      {/**Status */}
      <p className={Styles.msg}>{diceValue ? `Siste kast var ${diceValue}` : "Press Start knapp til å starte"}</p>

      <div className={Styles.scoreboard}>
        <h3>Players</h3>
        <ul>
          {players.map((player, i) => (
            <li key={player.id} className={`${Styles.playerRow} ${i === currentTurn ? Styles.activeRow : ""}`}>
              <div className={Styles.playerInfo}>
                <span className={Styles.playerDot} style={{ backgroundColor: player.color }} />
                <span>{player.name}</span>
              </div>
              <span className={Styles.positionBadge}>Square {player.position}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Controls;
