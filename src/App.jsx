import "./App.css";
import Board from "./Components/Board/Board";
import Controls from "./Components/Controls/Controls";
import SetupScreen from "./Components/SetupScreen/SetupScreen";
import { GameProvider, useGame } from "./Context/GameContext/GameContext";

const GameContent = () => {
  const { gameState } = useGame();
  if (gameState === "setup") {
    return <SetupScreen />;
  }

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        gap: "30px",
        padding: "20px",
      }}
    >
      <Board />
      <Controls />
    </div>
  );
};

function App() {
  return (
    <div>
      <GameProvider>
        <GameContent />
      </GameProvider>
    </div>
  );
}

export default App;
