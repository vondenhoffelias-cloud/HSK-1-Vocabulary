import { useState, useEffect, useCallback } from 'react';
import FlashCard from './FlashCard';
import './StudyScreen.css';

export default function StudyScreen({
  batch,        // array of word objects {hanzi, pinyin, english}
  knownWords,   // Set of known hanzi
  batchIndex,   // which batch number (0-based)
  totalWords,
  isReviewMode,
  onBatchComplete,
  onGoToOverview,
}) {
  // Build the initial queue: each word gets a random direction
  const buildQueue = useCallback((words) =>
    words.map(w => ({
      ...w,
      direction: Math.random() < 0.5 ? 'zh-en' : 'en-zh',
    })), []);

  const [queue, setQueue] = useState(() => buildQueue(batch));
  const [clearedInBatch, setClearedInBatch] = useState(new Set()); // hanzi cleared this session
  const [isSliding, setIsSliding] = useState(false);
  const [batchDone, setBatchDone] = useState(false);

  // Current card is always head of queue
  const currentCard = queue[0] ?? null;

  // When all words are cleared, fire completion
  useEffect(() => {
    if (!batchDone && clearedInBatch.size === batch.length && batch.length > 0) {
      setBatchDone(true);
      const newKnown = isReviewMode
        ? knownWords // review mode: don't change saved progress
        : new Set([...knownWords, ...batch.map(w => w.hanzi)]);
      // Small delay to let slide animation finish, but state transition happens here
      setTimeout(() => onBatchComplete(newKnown, isReviewMode), 400);
    }
  }, [clearedInBatch, batch, batchDone, isReviewMode, knownWords, onBatchComplete]);

  const advanceQueue = useCallback((action) => {
    if (isSliding) return;
    setIsSliding(true);
    setTimeout(() => {
      setQueue(prev => {
        const [head, ...rest] = prev;
        if (action === 'gotit') {
          setClearedInBatch(c => new Set([...c, head.hanzi]));
          return rest;
        } else {
          // "again": reinsert 3 positions ahead (or at end if queue is short)
          const insertAt = Math.min(3, rest.length);
          const reinserted = { ...head, direction: Math.random() < 0.5 ? 'zh-en' : 'en-zh' };
          return [
            ...rest.slice(0, insertAt),
            reinserted,
            ...rest.slice(insertAt),
          ];
        }
      });
      setIsSliding(false);
    }, 300);
  }, [isSliding]);

  const handleGotIt = useCallback(() => advanceQueue('gotit'), [advanceQueue]);
  const handleAgain = useCallback(() => advanceQueue('again'), [advanceQueue]);

  const knownCount = knownWords.size;
  const overallProgress = Math.round((knownCount / totalWords) * 100);
  const batchProgress = Math.round((clearedInBatch.size / batch.length) * 100);

  return (
    <div className="study-screen">
      {/* Header */}
      <div className="study-header">
        <div className="study-title">
          {isReviewMode ? (
            <span className="review-badge">Review</span>
          ) : (
            <span className="batch-label">Batch {batchIndex + 1}</span>
          )}
        </div>
        <button className="known-link" onClick={onGoToOverview}>
          {knownCount} known ↗
        </button>
      </div>

      {/* Progress bar */}
      <div className="progress-bar-wrap">
        <div
          className="progress-bar-fill"
          style={{ width: `${batchProgress}%` }}
        />
      </div>

      {/* Dot row */}
      <div className="dot-row">
        {batch.map((w, i) => {
          const isCleared = clearedInBatch.has(w.hanzi);
          const isCurrent = currentCard && currentCard.hanzi === w.hanzi && !isCleared;
          return (
            <span
              key={w.hanzi}
              className={`dot ${isCleared ? 'dot-cleared' : isCurrent ? 'dot-current' : 'dot-pending'}`}
              title={w.hanzi}
            />
          );
        })}
      </div>

      {/* Card area */}
      <div className="card-area">
        {currentCard && (
          <FlashCard
            card={currentCard}
            onGotIt={handleGotIt}
            onAgain={handleAgain}
            isSliding={isSliding}
          />
        )}
      </div>

      {/* Queue count */}
      {queue.length > 0 && (
        <div className="queue-count">
          {queue.length} card{queue.length !== 1 ? 's' : ''} remaining
        </div>
      )}
    </div>
  );
}
