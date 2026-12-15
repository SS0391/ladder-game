import { createContext, useContext, useEffect, useState } from "react";
import { useLocalStorage } from "../../Hooks/localStorage.js";
// Setup of ladders and snake -- might changed to something else -- want to make the board random from game to game
// export const JUMPS = {
//   4: 14, // stige
//   9: 31, // stige
//   11: 50, // mellom lang stige
//   28: 81, // lang stige
//   17: 7, // slange
//   19: 3, // Slange
//   54: 34, // slange
//   98: 13, // slange rett før mål
// }; slettes snart

const PLAYER_COLORS = ["#e63946", "#1d3557", "#2a9d8f", "#f4a261"]; // Colors on the different players

const generateRandomBoards = (ladderCount = 5, snakeCount = 5) => {
  const newBoards = {};
  const usedSquares = new Set([1, 100]);
  // function to give players random maps from game to game
  const getRandomFreeSquare = (min, max) => {
    let square;
    do {
      square = Math.floor(Math.random() * (max - min + 1)) + min;
    } while (usedSquares.has(square));
    usedSquares.add(square);
    return square;
  };
  // create the ladders
  for (let i = 0; i < ladderCount; i++) {
    const start = getRandomFreeSquare(2, 85);
    const end = getRandomFreeSquare(start + 5, 98);
    newBoards[start] = end;
  }
  // create the snakes
  for (let i = 0; i < snakeCount; i++) {
    const start = getRandomFreeSquare(15, 99);
    const end = getRandomFreeSquare(2, start - 5);
    newBoards[start] = end;
  }
  return newBoards;
};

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

  // Setup of players

  // create an playerobject and depends on how many players is choosed
  const startGame = (playerCount) => {
    setJumps(generateRandomBoards(5, 5));
    // Array.from makes an new list
    const newPlayers = Array.from({ length: playerCount }, (_, index) => ({
      id: index + 1,
      name: `Spiller ${index + 1}`, // create an ID for each and every player
      position: 1, // sets the start position of the players
      color: PLAYER_COLORS[index], // give each player a color to seperate them
    }));
    // save the players and resetts the game back to start
    (setPlayers(newPlayers), setCurrentTurn(0), setDiceValue(null), setWinner(null), setIsMoving(false), setGameState("playing"), setMessage(`${newPlayers[0].name}'sin tur!`), setIsRolling);
  };

  const rollDice = () => {
    if (gameState !== "playing" || isMoving) return;
    setIsRolling(true);
    const finalRoll = Math.floor(Math.random() * 6) + 1;
    const activePlayer = players[currentTurn];
    setMessage(`${activePlayer.name} triller!!!`);

    const rollInterval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
    }, 80);

    setTimeout(() => {
      clearInterval(rollInterval);
      setDiceValue(finalRoll);
      setIsRolling(false);
      setMessage(`${activePlayer.name} trillet ${finalRoll}`);

      let stepsTaken = 0;
      const moveInterval = setInterval(() => {
        stepsTaken += 1;

        setPlayers((prevPlayers) =>
          prevPlayers.map((player, index) => {
            if (index !== currentTurn) return player;
            const nextPos = Math.min(player.position + 1, 100);
            return { ...player, position: nextPos };
          }),
        );

        if (stepsTaken >= finalRoll || activePlayer.position + stepsTaken >= 100) {
          clearInterval(moveInterval);
          setIsMoving(true);
        }
      }, 250);
    }, 600);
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
