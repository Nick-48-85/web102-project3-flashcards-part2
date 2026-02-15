import { useState } from "react";

const FlashCard = ({ card, isFlipped, onFlip }) => {
  return (
    <div className="flashcard-container" onClick={onFlip}>
      <div className={`flashcard ${isFlipped ? "flipped" : ""}`}>
        <div className="flashcard-front">
          <p className="card-category">{card.category}</p>
          <p className="card-question">{card.question}</p>
        </div>
        <div className="flashcard-back">
          <p className="card-answer">{card.answer}</p>
        </div>
      </div>
    </div>
  );
};

export default FlashCard;
