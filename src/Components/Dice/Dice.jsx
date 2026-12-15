import Styles from "./Dice.module.css";

const DOT_POSITIONS = {
  1: new Array(4),
  2: new Array(2, 6),
  3: new Array(2, 4, 6),
  4: new Array(0, 2, 6, 8),
  5: new Array(0, 2, 4, 6, 8),
  6: new Array(0, 2, 3, 5, 6, 8),
};

const Dice = ({ value, isRolling }) => {
  const activeDots = value ? DOT_POSITIONS[value] : [];

  return (
    <div className={`${Styles.diceBox} ${isRolling ? Styles.rolling : ""}`}>
      {!value ? (
        <span className={Styles.placeholder}>?</span>
      ) : (
        <div className={Styles.dotsGrid}>
          {Array.from({ length: 9 }).map((_, index) => (
            <span key={index} className={activeDots.includes(index) ? Styles.dot : Styles.emptyCell} />
          ))}
        </div>
      )}
    </div>
  );
};
