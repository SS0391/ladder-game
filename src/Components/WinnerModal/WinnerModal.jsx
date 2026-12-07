import { useGame } from "../../Context/GameContext/GameContext.jsx";
import Styles from "./WinnerModal.module.css";

const WinnerModal = () => {
  const { winner, players, startGame, resetGame } = useGame();

  if (!winner) return null;

  return (
    <div className={Styles.overlay}>
      <div className={Styles.modalCard}>
        <div className={Styles.trophy}>🏆</div>
        <h2>Gratulerer!</h2>

        <div className={Styles.playerDot} style={{ backgroundColor: winner.color }}>
          <span className={Styles.winnerName}>{winner.name}</span>
        </div>
        <p className={Styles.subtitle}>Nådde mål! og vant spillet!!</p>

        {/*Restart the game after a game has ended */}
        <div className={Styles.btnGroup}>
          <button className={Styles.rematchBtn} onClick={() => startGame(players.length)}>
            Nytt Spill({players.length} Spillere)
          </button>
          <button className={Styles.setupBtn} onClick={resetGame}>
            Endre antall spillere
          </button>
        </div>
      </div>
    </div>
  );
};

export default WinnerModal;
