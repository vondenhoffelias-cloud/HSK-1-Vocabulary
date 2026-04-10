import './AllDoneScreen.css';

export default function AllDoneScreen({ totalWords, onReset }) {
  return (
    <div className="all-done-screen">
      <div className="all-done-content">
        <div className="all-done-icon">✦</div>
        <h1 className="all-done-title">你学完了！</h1>
        <p className="all-done-pinyin">Nǐ xué wán le!</p>
        <p className="all-done-sub">
          You've mastered all {totalWords} HSK vocabulary words.
        </p>
        <div className="confetti-row">
          {"✦ ◎ ✦ ◎ ✦ ◎ ✦".split(' ').map((c, i) => (
            <span key={i} className="confetti-char" style={{ animationDelay: `${i * 0.15}s` }}>{c}</span>
          ))}
        </div>
        <button className="btn-reset" onClick={onReset}>
          Start over from scratch
        </button>
      </div>
    </div>
  );
}
