import { useState, useEffect } from "react";
import "./App.css";
import Board from "./components/Board";
import Confetti from "react-confetti";

function App() {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [isXTurn, setIsXTurn] = useState(true);
  const [gameStarted, setGameStarted] = useState(false);
  const [selectedStarter, setSelectedStarter] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  // Choose X
  const chooseX = () => {
    setSelectedStarter("X");
  };

  // Choose O
  const chooseO = () => {
    setSelectedStarter("O");
  };
  const playGame = () => {
    if (!selectedStarter) {
      alert("Please choose who starts first!");
      return;
    }

    setBoard(Array(9).fill(""));
    setIsXTurn(selectedStarter === "X");
    setGameStarted(true);
  };

  const calculateWinner = () => {
    for (let combo of winningCombinations) {
      const [a, b, c] = combo;

      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }

    return null;
  };

  const winner = calculateWinner();

  const handleClick = (index) => {
    if (!gameStarted) return;

    if (board[index] !== "" || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";

    setBoard(newBoard);
    setIsXTurn(!isXTurn);
  };
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (winner) {
      setShowConfetti(true);

      const timer = setTimeout(() => {
        setShowConfetti(false);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [winner]);

  const restartGame = () => {
    setBoard(Array(9).fill(""));
    setSelectedStarter(null);
    setGameStarted(false);
    setIsXTurn(true);
  };

  return (
    <div className="app">
      {!gameStarted ? (
        <>
          <h1>Welcome To Tic Tac Toe Game</h1>

          <div className="start-buttons">
            <h2>Choose Who Starts</h2>

            <button
              className={selectedStarter === "X" ? "selected" : ""}
              onClick={chooseX}
            >
              X Starts
            </button>

            <button
              className={selectedStarter === "O" ? "selected" : ""}
              onClick={chooseO}
            >
              O Starts
            </button>

            <br />

            <button className="play-btn" onClick={playGame}>
              ▶ Play Game
            </button>
          </div>
        </>
      ) : (
        <>
          {showConfetti && (
            <Confetti
              width={windowSize.width}
              height={windowSize.height}
              numberOfPieces={1200}
              recycle={true}
              gravity={0.25}
              wind={0.02}
            />
          )}

          {winner ? (
            <div className="winner-message">
              <h2>🎉 Congratulations! 🎉</h2>
              <h3>🏆 Player {winner} Wins the Game! 🏆</h3>
            </div>
          ) : board.every((cell) => cell !== "") ? (
            <div className="draw-message">
              <h2>🤝 It's a Draw!</h2>
              <h3>Great Match! Try Again 😊</h3>
            </div>
          ) : (
            <h2>Turn: {isXTurn ? "X" : "O"}</h2>
          )}

          <Board board={board} handleClick={handleClick} />

          <button className="restart-btn" onClick={restartGame}>
            Restart Game
          </button>
        </>
      )}
    </div>
  );
}

export default App;
