import './OverviewScreen.css';
import { BATCH_SIZE } from '../data/vocabulary';

export default function OverviewScreen({
  vocabulary,
  knownWords,
  currentBatchIndex,
  onSelectBatch,
  onContinue,
}) {
  const totalWords = vocabulary.length;
  const knownCount = knownWords.size;
  const totalBatches = Math.ceil(totalWords / BATCH_SIZE);
  const progress = knownCount / totalWords;

  // SVG ring
  const R = 56;
  const C = 2 * Math.PI * R;
  const strokeDashoffset = C * (1 - progress);

  return (
    <div className="overview-screen">
      <div className="overview-header">
        <h1 className="overview-title">Progress</h1>
      </div>

      {/* Ring */}
      <div className="ring-wrap">
        <svg width="144" height="144" viewBox="0 0 144 144">
          <circle cx="72" cy="72" r={R} fill="none" stroke="#e8ddd0" strokeWidth="10" />
          <circle
            cx="72" cy="72" r={R}
            fill="none"
            stroke="#7a9e7e"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 72 72)"
            style={{ transition: 'stroke-dashoffset 0.6s ease' }}
          />
        </svg>
        <div className="ring-label">
          <span className="ring-count">{knownCount}</span>
          <span className="ring-total">/ {totalWords}</span>
        </div>
      </div>

      <p className="overview-sub">
        {totalWords - knownCount} words remaining
      </p>

      <p className="overview-hint">Tap any batch to review it</p>

      {/* Batch grid */}
      <div className="batch-grid">
        {Array.from({ length: totalBatches }, (_, i) => {
          const startIdx = i * BATCH_SIZE;
          const batchWords = vocabulary.slice(startIdx, startIdx + BATCH_SIZE);
          const allKnown = batchWords.every(w => knownWords.has(w.hanzi));
          const isCurrent = i === currentBatchIndex;
          const isLocked = i > currentBatchIndex;

          const status = allKnown ? 'done' : isCurrent ? 'current' : isLocked ? 'locked' : 'done';

          return (
            <button
              key={i}
              className={`batch-tile batch-${status}`}
              onClick={() => onSelectBatch(i)}
            >
              <span className="tile-num">{i + 1}</span>
              <span className="tile-status-dot" />
            </button>
          );
        })}
      </div>

      {/* Continue button */}
      <div className="overview-footer">
        <button className="btn-continue" onClick={onContinue}>
          Continue studying →
        </button>
      </div>
    </div>
  );
}
