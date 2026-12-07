import "./App.css";
import Board from "./Components/Board/Board";
import Controls from "./Components/Controls/Controls";
import SetupScreen from "./Components/SetupScreen/SetupScreen";
import ThemeToggle from "./Components/ThemeToggle/ThemeToggle";
import WinnerModal from "./Components/WinnerModal/WinnerModal";
import { GameProvider, useGame } from "./Context/GameContext/GameContext";
import { ThemeProvider } from "./Context/ThemeContext/ThemeContext";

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
        padding: "20px 20px 80px 20px",
      }}
    >
      <Board />
      <Controls />
      {gameState === "finished" && <WinnerModal />}
    </div>
  );
};

function App() {
  return (
    <div>
      <ThemeProvider>
        <GameProvider>
          <GameContent />
          <ThemeToggle />
        </GameProvider>
      </ThemeProvider>
    </div>
  );
}

export default App;
