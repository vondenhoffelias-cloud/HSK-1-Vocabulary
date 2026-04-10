import './BatchCompleteScreen.css';

export default function BatchCompleteScreen({
  knownCount,
  totalWords,
  onNextBatch,
  onViewProgress,
  hasMoreBatches,
}) {
  const progress = Math.round((knownCount / totalWords) * 100);

  return (
    <div className="complete-screen">
      <div className="complete-content">
        <div className="complete-icon">✦</div>
        <h1 className="complete-title">Batch complete!</h1>
        <p className="complete-sub">
          You've cleared {knownCount} of {totalWords} words
        </p>

        <div className="overall-bar-wrap">
          <div className="overall-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="overall-pct">{progress}% of HSK vocabulary known</div>

        <div className="complete-buttons">
          <button className="btn-secondary" onClick={onViewProgress}>
            View all progress
          </button>
          {hasMoreBatches ? (
            <button className="btn-primary" onClick={onNextBatch}>
              Next batch →
            </button>
          ) : (
            <button className="btn-primary" onClick={onViewProgress}>
              See overview ↗
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
