import "./App.css";
import Board from "./Components/Board/Board.jsx";
import Controls from "./Components/Controls/Controls.jsx";
import SetupScreen from "./Components/SetupScreen/SetupScreen.jsx";
import ThemeToggle from "./Components/ThemeToggle/ThemeToggle.jsx";
import WinnerModal from "./Components/WinnerModal/WinnerModal.jsx";
import { GameProvider, useGame } from "./Context/GameContext/GameContext.jsx";
import { ThemeProvider } from "./Context/ThemeContext/ThemeContext.jsx";
import RulesModal from "./Components/RulesModal/RulesModal.jsx";

const GameContent = () => {
  const { gameState, openRules } = useGame();

  if (gameState === "setup") {
    return <SetupScreen />;
  }

  return (
    <>
      <button
        onClick={openRules}
        aria-label="Show game rules"
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          backgroundColor: "var(--bg-card)",
          color: "var(--text-main)",
          border: "2px solid var(--border-color)",
          fontSize: "1.1rem",
          fontWeight: "bold",
          cursor: "pointer",
          zIndex: 100,
        }}
      >
        ?
      </button>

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
      <RulesModal />
    </>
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
