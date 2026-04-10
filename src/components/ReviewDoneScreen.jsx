import './ReviewDoneScreen.css';

export default function ReviewDoneScreen({ onBackToOverview, onContinueNew }) {
  return (
    <div className="review-done-screen">
      <div className="review-done-content">
        <div className="review-done-icon">◎</div>
        <h1 className="review-done-title">Review complete</h1>
        <p className="review-done-sub">
          Your saved progress is unchanged.
        </p>
        <div className="review-done-buttons">
          <button className="btn-secondary" onClick={onBackToOverview}>
            ← Back to overview
          </button>
          <button className="btn-primary" onClick={onContinueNew}>
            Continue new batch →
          </button>
        </div>
      </div>
    </div>
  );
}
