import Styles from "./Board.module.css";
import { useGame } from "../../Context/GameContext/GameContext.jsx";

// Setup of the board --
// Setup to find x and y
const getSquareCenter = (squareNumb) => {
  const zeroBased = squareNumb - 1;
  const rowFromBottom = Math.floor(zeroBased / 10);
  const colInRow = zeroBased % 10;

  // Oddnumbers goes to the right
  // Even numbers goes to the left
  const xIndex = rowFromBottom % 2 === 0 ? colInRow : 9 - colInRow;
  const yIndex = 9 - rowFromBottom;

  return {
    x: xIndex * 10 + 5,
    y: yIndex * 10 + 5,
  };
};

const Board = () => {
  // Finds players from the GameContext
  const { players, jumps } = useGame();

  const renderSquares = () => {
    const squares = [];
    for (let row = 9; row >= 0; row--) {
      const isEvenRow = row % 2 === 0;
      for (let col = 0; col < 10; col++) {
        // Calculate zigzag square number
        const squareNumb = isEvenRow ? row * 10 + col + 1 : row * 10 + (9 - col) + 1;

        const playersHere = players.filter((p) => p.position === squareNumb);
        const isAlternateColor = (row + col) % 2 === 0;

        squares.push(
          <div key={squareNumb} className={`${Styles.square} ${isAlternateColor ? "Styles.squareLight" : "Styles.squareDark"} `}>
            <span className={Styles.squareNumb}>{squareNumb}</span>

            <div className={Styles.tokensContainer}>
              {playersHere.map((player) => (
                <div key={player.id} className={Styles.playerToken} style={{ backgroundColor: player.color }} title={player.name}></div>
              ))}
            </div>
          </div>,
        );
      }
    }
    return squares;
  };

  return (
    <div className={Styles.boardWrapper}>
      <div className={Styles.boardGrid}>{renderSquares()}</div>

      <svg className={Styles.boardOverlay} viewBox="0 0 100 100">
        {Object.entries(jumps).map(([startStr, end]) => {
          const start = Number(startStr);
          const isLadder = end > start;
          const p1 = getSquareCenter(start);
          const p2 = getSquareCenter(end);

          return (
            <g key={start}>
              <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} className={isLadder ? Styles.ladderLine : Styles.snakeLine} />
              <circle cx={p1.x} cy={p1.y} r="1.5" fill={isLadder ? "#2a9d8f" : "#e63946"} />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default Board;
