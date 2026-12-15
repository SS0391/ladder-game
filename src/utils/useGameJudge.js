import { useEffect } from "react";

export function useGameJudge({ gameState, isMoving, players, currentTurn, jumps, setWinner, setGameState, setIsMoving, setMessage, setPlayers, setCurrentTurn }) {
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
}
