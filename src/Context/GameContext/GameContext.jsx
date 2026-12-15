import { createContext, useContext, useEffect, useState } from "react";
import { useLocalStorage } from "../../Hooks/localStorage.js";
import { handleDiceRoll } from "../../utils/diceActions.jsx";
import { generateRandomBoards, newPlayers } from "../../utils/boardHelpers.js";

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

  useEffect(() => {
    if (gameState !== "playing" || !isMoving) return;

    const activePlayer = players[currentTurn];
    if (!activePlayer) return;

    if (activePlayer.position === 100) {
      setWinner(activePlayer);
      setGameState("finished");
      setIsMoving(false);
      setMessage(`${activePlayer.name} har vunnet spillet!`);
      return;
    }
    // check if player ends up on a ladder or a snake
    const jumpDestination = jumps[activePlayer.position];
    if (jumpDestination) {
      const isLadder = jumpDestination > activePlayer.position;
      setMessage(isLadder ? `${activePlayer.name} klatrer opp til ${jumpDestination}!` : `aiai ${activePlayer.name} tråkket på en slange og faller ned til ${jumpDestination}!`);
      // 600 milisek break before player moves
      // if player ends up on a snake - useEffect restarts step 3
      const timer = setTimeout(() => {
        setPlayers((prevPlayers) => prevPlayers.map((player, index) => (index === currentTurn ? { ...player, position: jumpDestination } : player)));
      }, 600);
      return () => clearTimeout(timer);
    }
    // Next player turn
    const nextTurnTimer = setTimeout(() => {
      const nextTurnIndex = (currentTurn + 1) % players.length;
      setCurrentTurn(nextTurnIndex);
      setIsMoving(false);
      setMessage(`${players[nextTurnIndex].name} sin tur`);
    }, 500);

    return () => clearTimeout(nextTurnTimer);
  }, [players, currentTurn, gameState, isMoving, jumps]);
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
