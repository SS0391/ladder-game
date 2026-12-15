import { createContext, useContext, useEffect, useState } from "react";
import { useLocalStorage } from "../../Hooks/localStorage.js";
import { handleDiceRoll } from "../../utils/diceActions.jsx";
import { generateRandomBoards, newPlayers } from "../../utils/boardHelpers.js";
import { useGameJudge } from "../../utils/useGameJudge.js";
// the brain of the game --
const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [gameState, setGameState] = useState("setup");
  const [players, setPlayers] = useState([]); // list of players that are in the game
  const [currentTurn, setCurrentTurn] = useState(0); // whos turn it is
  const [diceValue, setDiceValue] = useState(null); // value of the dice
  const [isMoving, setIsMoving] = useState(false); // set as false so the player only moves when it is that specific players turn
  const [winner, setWinner] = useState(false); // save who wins
  const [message, setMessage] = useState(""); // msg next up
  const [jumps, setJumps] = useState({});
  const [isRolling, setIsRolling] = useState(false);

  // Rules popup

  const [hasSeenRules, setHasSeenRules] = useLocalStorage("hasSeenRules", false);
  const [isRulesOpen, setIsRulesOpen] = useState(!hasSeenRules);

  const openRules = () => setIsRulesOpen(true);
  const closeRules = () => {
    setHasSeenRules(true);
    setIsRulesOpen(false);
  };

  const rollDice = () => {
    handleDiceRoll({
      gameState,
      isMoving,
      isRolling,
      setIsRolling,
      players,
      currentTurn,
      setMessage,
      setDiceValue,
      setPlayers,
      setIsMoving,
    });
  };
  // Setup of players
  // create an playerobject and depends on how many players is choosed
  const startGame = (playerCount) => {
    const createdPlayers = newPlayers(playerCount);
    setJumps(generateRandomBoards(5, 5));

    (setPlayers(createdPlayers), setCurrentTurn(0), setDiceValue(null), setWinner(null), setIsMoving(false), setGameState("playing"), setMessage(`${createdPlayers[0].name}'sin tur!`), setIsRolling(false));
  };

  useGameJudge({ gameState, isMoving, players, currentTurn, jumps, setWinner, setGameState, setIsMoving, setMessage, setPlayers, setCurrentTurn });
  // restarts the game / page
  const resetGame = () => {
    setGameState("setup");
    setPlayers([]);
    setWinner(null);
    setDiceValue(null);
  };
  // Make values and functions availeble for all components in the project
  return <GameContext.Provider value={{ gameState, players, currentTurn, diceValue, isMoving, winner, message, jumps, isRulesOpen, openRules, closeRules, startGame, rollDice, resetGame, isRolling }}>{children}</GameContext.Provider>;
};

export function useGame() {
  const context = useContext(GameContext);

  if (context === undefined) {
    throw new Error("useGame must be used in a GameProvider");
  }

  return context;
}
