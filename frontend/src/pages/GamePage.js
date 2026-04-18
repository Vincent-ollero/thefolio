import { useState } from "react";
import Nav from "../components/Nav";

const GamePage = () => {
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [randomNumber, setRandomNumber] = useState(generateNumber());

  function generateNumber() {
    return Math.floor(Math.random() * 10) + 1;
  }

  const checkGuess = () => {
    const num = Number(guess);

    if (!num) {
      setMessage("Please enter a number!");
      return;
    }

    if (num === randomNumber) {
      setMessage("🎉 Correct! You guessed the number!");
    } else if (num > randomNumber) {
      setMessage("Too high! Try again.");
    } else {
      setMessage("Too low! Try again.");
    }
  };

  const resetGame = () => {
    setRandomNumber(generateNumber());
    setGuess("");
    setMessage("Game reset. Guess again!");
  };

  return (
    <div>

      <main>
        <section className="hero">
          <h2>Guess the Number 🎯</h2>
          <p>Enter a number between 1 and 10</p>

          <input
            type="number"
            min="1"
            max="10"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
          />

          <br />

          <button onClick={checkGuess}>Guess</button>
          <button onClick={resetGame}>Try Again</button>

          <div style={{ marginTop: "20px" }}>{message}</div>
        </section>
      </main>

      <footer>
        <p>© 2026 Student Portfolio</p>
      </footer>
    </div>
  );
};

export default GamePage;