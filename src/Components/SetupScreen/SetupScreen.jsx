import { useState } from "react";
import Styles from "./SetupScreen.module.css";
import { useGame } from "../../Context/GameContext/GameContext";

const SetupScreen = () => {
  const [selectedCount, setSelectedCount] = useState(2);
  const { startGame } = useGame();
  const playerOption = [2, 3, 4]; // --> Number of players

  return (
    <div className={Styles.setupContainer}>
      <h1 className={Styles.title}>StigeSpillet</h1>
      <p className={Styles.subtitle}>Velg antall spillere</p>

      <div className={Styles.optionGrid}>
        {playerOption.map((count) => (
          <button key={count} onClick={() => setSelectedCount(count)} className={`${Styles.optionBtn} ${selectedCount === count ? Styles.selecetedBtn : ""}`}>
            {count} Spillere
          </button>
        ))}
      </div>
      <button className={Styles.startBtn} onClick={() => startGame(selectedCount)}>
        Start Spillet
      </button>
    </div>
  );
};

export default SetupScreen;
