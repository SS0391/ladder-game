import Styles from "./RulesModal.module.css";
import { useGame } from "../../Context/GameContext/GameContext.jsx";

const RulesModal = () => {
  const { isRulesOpen, closeRules } = useGame();
  if (!isRulesOpen) return null;

  return (
    <div className={Styles.overlay}>
      <div className={Styles.modalCard}>
        <h2 className={Styles.title}>How to play</h2>
        <ul className={Styles.rulesList}>
          <li>
            <strong>Spillere:</strong> Velg mellom 2, 3, 4 spillere
          </li>
          <li>
            <strong>Mål:</strong> Vær første til å nå NR 100
          </li>
          <li>
            <strong>Stiger:</strong> Lander du på en stige så går du oppover
          </li>
          <li>
            <strong>Slange:</strong> Lander du på en stige så faller du ned
          </li>
          <li>
            <strong>Tilfeldige brett</strong> Nytt spill gir et nytt brett med forskjellige plasser hvor stigene og slangene er
          </li>
        </ul>
        <button className={Styles.closeBtn} onClick={closeRules}>
          Forstått!
        </button>
      </div>
    </div>
  );
};

export default RulesModal;
