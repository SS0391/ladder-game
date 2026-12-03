import Styles from "./Board.module.css";
import { useGame, JUMPS } from "../../Context/GameContext/GameContext.jsx";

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

const Board = () => {};
