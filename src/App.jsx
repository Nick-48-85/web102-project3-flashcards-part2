import { useState } from "react";
import FlashCard from "./components/FlashCard";
import "./App.css";

const cardData = [
  {
    id: 1,
    question: "What does HTML stand for?",
    answer: "HyperText Markup Language",
    category: "Web Dev",
  },
  {
    id: 2,
    question: "What data structure uses FIFO (First In, First Out)?",
    answer: "Queue",
    category: "Data Structures",
  },
  {
    id: 3,
    question: "What does CSS stand for?",
    answer: "Cascading Style Sheets",
    category: "Web Dev",
  },
  {
    id: 4,
    question: "What is the time complexity of binary search?",
    answer: "O(log n)",
    category: "Algorithms",
  },
  {
    id: 5,
    question: "What programming language is known as the 'language of the web'?",
    answer: "JavaScript",
    category: "Languages",
  },
  {
    id: 6,
    question: "What data structure uses LIFO (Last In, First Out)?",
    answer: "Stack",
    category: "Data Structures",
  },
  {
    id: 7,
    question: "What does API stand for?",
    answer: "Application Programming Interface",
    category: "General CS",
  },
  {
    id: 8,
    question: "What sorting algorithm has a worst-case time complexity of O(n²) but is often fast in practice?",
    answer: "Quick Sort",
    category: "Algorithms",
  },
  {
    id: 9,
    question: "What does SQL stand for?",
    answer: "Structured Query Language",
    category: "Databases",
  },
  {
    id: 10,
    question: "In networking, what does TCP stand for?",
    answer: "Transmission Control Protocol",
    category: "Networks",
  },
];

function App() {
  const [cards, setCards] = useState(cardData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState(""); // "correct", "incorrect", ""
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [masteredCards, setMasteredCards] = useState([]);

  const currentCard = cards[currentIndex];

  const checkAnswer = (userGuess, correctAnswer) => {
    const normalize = (str) =>
      str.toLowerCase().replace(/[^a-z0-9\s]/g, "").trim();
    const normalizedGuess = normalize(userGuess);
    const normalizedAnswer = normalize(correctAnswer);

    // Exact match after normalization
    if (normalizedGuess === normalizedAnswer) return true;

    // Partial match - check if guess is contained in answer or vice versa
    if (
      normalizedAnswer.includes(normalizedGuess) &&
      normalizedGuess.length > 2
    )
      return true;
    if (
      normalizedGuess.includes(normalizedAnswer) &&
      normalizedAnswer.length > 2
    )
      return true;

    return false;
  };

  const handleSubmitGuess = () => {
    if (!guess.trim()) return;

    const isCorrect = checkAnswer(guess, currentCard.answer);

    if (isCorrect) {
      setFeedback("correct");
      const newStreak = currentStreak + 1;
      setCurrentStreak(newStreak);
      if (newStreak > longestStreak) {
        setLongestStreak(newStreak);
      }
    } else {
      setFeedback("incorrect");
      setCurrentStreak(0);
    }
  };

  const handleNext = () => {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      resetCardState();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      resetCardState();
    }
  };

  const resetCardState = () => {
    setIsFlipped(false);
    setGuess("");
    setFeedback("");
  };

  const handleShuffle = () => {
    const shuffled = [...cards];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setCards(shuffled);
    setCurrentIndex(0);
    resetCardState();
  };

  const handleMaster = () => {
    if (cards.length <= 1) return; // Don't remove the last card
    const mastered = cards[currentIndex];
    setMasteredCards([...masteredCards, mastered]);
    const newCards = cards.filter((_, i) => i !== currentIndex);
    setCards(newCards);
    if (currentIndex >= newCards.length) {
      setCurrentIndex(newCards.length - 1);
    }
    resetCardState();
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubmitGuess();
    }
  };

  return (
    <div className="app">
      <div className="header">
        <h1>🖥️ CS Trivia Flashcards</h1>
        <p className="subtitle">
          How well do you know your Computer Science fundamentals? Test yourself!
        </p>
        <p className="card-count">Number of cards: {cards.length}</p>
        <p className="streak-info">
          Current Streak: {currentStreak} | Longest Streak: {longestStreak}
        </p>
      </div>

      {currentCard && (
        <FlashCard
          card={currentCard}
          isFlipped={isFlipped}
          onFlip={() => setIsFlipped(!isFlipped)}
        />
      )}

      <div className="guess-section">
        <label htmlFor="guess-input">Guess the answer: </label>
        <input
          id="guess-input"
          type="text"
          value={guess}
          onChange={(e) => {
            setGuess(e.target.value);
            setFeedback("");
          }}
          onKeyDown={handleKeyPress}
          placeholder="Type your answer here..."
          className={`guess-input ${feedback}`}
        />
        <button className="btn submit-btn" onClick={handleSubmitGuess}>
          Submit Guess
        </button>
      </div>

      {feedback && (
        <p className={`feedback-text ${feedback}`}>
          {feedback === "correct" ? "✅ Correct!" : "❌ Incorrect, try again!"}
        </p>
      )}

      <div className="nav-section">
        <button
          className={`btn nav-btn ${currentIndex === 0 ? "disabled" : ""}`}
          onClick={handlePrev}
          disabled={currentIndex === 0}
        >
          ←
        </button>
        <button
          className={`btn nav-btn ${currentIndex === cards.length - 1 ? "disabled" : ""}`}
          onClick={handleNext}
          disabled={currentIndex === cards.length - 1}
        >
          →
        </button>
        <button className="btn shuffle-btn" onClick={handleShuffle}>
          Shuffle Cards
        </button>
        <button
          className="btn master-btn"
          onClick={handleMaster}
          disabled={cards.length <= 1}
        >
          ✓ Mastered
        </button>
      </div>

      {masteredCards.length > 0 && (
        <div className="mastered-section">
          <h3>Mastered Cards ({masteredCards.length})</h3>
          <div className="mastered-list">
            {masteredCards.map((card) => (
              <span key={card.id} className="mastered-tag">
                {card.question.substring(0, 30)}...
              </span>
            ))}
          </div>
        </div>
      )}

      <p className="student-info">Nicholas Campos | Z23649409</p>
    </div>
  );
}

export default App;
