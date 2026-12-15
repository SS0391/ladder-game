export const handleDiceRoll = ({ gameState, isMoving, isRolling, setIsRolling, players, currentTurn, setMessage, setDiceValue, setPlayers, setIsMoving }) => {
  if (gameState !== "playing" || isMoving || isRolling) return;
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
