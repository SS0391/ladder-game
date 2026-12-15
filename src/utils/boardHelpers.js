export const PLAYER_COLORS = ["#e63946", "#1d3557", "#2a9d8f", "#f4a261"]; // Colors on the different players

// Array.from makes an new list
// save the players and resetts the game back to start
export const newPlayers = (playerCount) =>
  Array.from({ length: playerCount }, (_, index) => ({
    id: index + 1,
    name: `Spiller ${index + 1}`, // create an ID for each and every player
    position: 1, // sets the start position of the players
    color: PLAYER_COLORS[index], // give each player a color to seperate them
  }));

// This creates random boards from game to game
export const generateRandomBoards = (ladderCount = 5, snakeCount = 5) => {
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
