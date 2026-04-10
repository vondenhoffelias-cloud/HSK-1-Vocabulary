import { useState, useEffect } from 'react';
import './FlashCard.css';

export default function FlashCard({ card, onGotIt, onAgain, isSliding }) {
  const [flipped, setFlipped] = useState(false);

  // Reset flip state when card changes
  useEffect(() => {
    setFlipped(false);
  }, [card]);

  if (!card) return null;

  const isChinese = card.direction === 'zh-en';

  return (
    <div className={`card-wrapper ${isSliding ? 'slide-out' : ''}`}>
      <div
        className={`card ${flipped ? 'flipped' : ''}`}
        onClick={() => !flipped && setFlipped(true)}
        role="button"
        aria-label={flipped ? 'Card flipped' : 'Tap to reveal answer'}
      >
        {/* Front face */}
        <div className="card-face card-front">
          {isChinese ? (
            <>
              <div className="card-label">Chinese → English</div>
              <div className="hanzi">{card.hanzi}</div>
              <div className="pinyin-hint">{card.pinyin}</div>
              <div className="tap-hint">tap to reveal</div>
            </>
          ) : (
            <>
              <div className="card-label">English → Chinese</div>
              <div className="english-prompt">{card.english}</div>
              <div className="tap-hint">tap to reveal</div>
            </>
          )}
        </div>

        {/* Back face */}
        <div className="card-face card-back">
          {isChinese ? (
            <>
              <div className="card-label">English</div>
              <div className="english-answer">{card.english}</div>
              <div className="back-also">
                <span className="hanzi-small">{card.hanzi}</span>
                <span className="pinyin-small">{card.pinyin}</span>
              </div>
            </>
          ) : (
            <>
              <div className="card-label">Chinese</div>
              <div className="hanzi">{card.hanzi}</div>
              <div className="pinyin-hint">{card.pinyin}</div>
            </>
          )}
        </div>
      </div>

      {flipped && (
        <div className="answer-buttons">
          <button className="btn-again" onClick={onAgain}>
            Again soon
          </button>
          <button className="btn-gotit" onClick={onGotIt}>
            Got it ✓
          </button>
        </div>
      )}
    </div>
  );
}
