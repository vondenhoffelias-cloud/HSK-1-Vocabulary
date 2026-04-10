import { useState, useCallback } from 'react';
import vocabulary, { BATCH_SIZE } from './data/vocabulary';
import StudyScreen from './components/StudyScreen';
import BatchCompleteScreen from './components/BatchCompleteScreen';
import OverviewScreen from './components/OverviewScreen';
import ReviewDoneScreen from './components/ReviewDoneScreen';
import AllDoneScreen from './components/AllDoneScreen';
import './App.css';

const STORAGE_KEY = 'hsk1_known_v1';

function loadKnown() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw));
  } catch {
    return new Set();
  }
}

function saveKnown(set) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
}

function getBatchIndex(knownWords) {
  const totalBatches = Math.ceil(vocabulary.length / BATCH_SIZE);
  for (let i = 0; i < totalBatches; i++) {
    const batchWords = vocabulary.slice(i * BATCH_SIZE, (i + 1) * BATCH_SIZE);
    if (batchWords.some(w => !knownWords.has(w.hanzi))) return i;
  }
  return totalBatches - 1;
}

function getBatch(batchIndex) {
  return vocabulary.slice(batchIndex * BATCH_SIZE, (batchIndex + 1) * BATCH_SIZE);
}

export default function App() {
  const [knownWords, setKnownWords] = useState(loadKnown);
  const [screen, setScreen] = useState('study');
  const [currentBatchIndex, setCurrentBatchIndex] = useState(() => getBatchIndex(loadKnown()));
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [reviewBatchIndex, setReviewBatchIndex] = useState(null);

  const activeBatchIndex = isReviewMode && reviewBatchIndex !== null
    ? reviewBatchIndex
    : currentBatchIndex;
  const activeBatch = getBatch(activeBatchIndex);
  const hasMoreBatches = knownWords.size < vocabulary.length;

  const handleBatchComplete = useCallback((newKnownSet, wasReview) => {
    if (wasReview) {
      setScreen('review-done');
    } else {
      setKnownWords(newKnownSet);
      saveKnown(newKnownSet);
      if (newKnownSet.size >= vocabulary.length) {
        setScreen('all-done');
      } else {
        setScreen('batch-complete');
      }
    }
  }, []);

  const handleNextBatch = useCallback(() => {
    setKnownWords(prev => {
      const nextIndex = getBatchIndex(prev);
      setCurrentBatchIndex(nextIndex);
      return prev;
    });
    setIsReviewMode(false);
    setReviewBatchIndex(null);
    setScreen('study');
  }, []);

  const handleGoToOverview = useCallback(() => {
    setScreen('overview');
  }, []);

  const handleSelectBatch = useCallback((batchIdx) => {
    const nextNewIndex = getBatchIndex(knownWords);
    if (batchIdx === nextNewIndex) {
      setIsReviewMode(false);
      setReviewBatchIndex(null);
      setCurrentBatchIndex(batchIdx);
    } else {
      setIsReviewMode(true);
      setReviewBatchIndex(batchIdx);
    }
    setScreen('study');
  }, [knownWords]);

  const handleContinueFromOverview = useCallback(() => {
    const nextIndex = getBatchIndex(knownWords);
    setCurrentBatchIndex(nextIndex);
    setIsReviewMode(false);
    setReviewBatchIndex(null);
    setScreen('study');
  }, [knownWords]);

  const handleReset = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    const empty = new Set();
    setKnownWords(empty);
    setCurrentBatchIndex(0);
    setIsReviewMode(false);
    setReviewBatchIndex(null);
    setScreen('study');
  }, []);

  if (screen === 'all-done') {
    return <AllDoneScreen totalWords={vocabulary.length} onReset={handleReset} />;
  }

  if (screen === 'overview') {
    return (
      <OverviewScreen
        vocabulary={vocabulary}
        knownWords={knownWords}
        currentBatchIndex={getBatchIndex(knownWords)}
        onSelectBatch={handleSelectBatch}
        onContinue={handleContinueFromOverview}
      />
    );
  }

  if (screen === 'review-done') {
    return (
      <ReviewDoneScreen
        onBackToOverview={handleGoToOverview}
        onContinueNew={handleNextBatch}
      />
    );
  }

  if (screen === 'batch-complete') {
    return (
      <BatchCompleteScreen
        knownCount={knownWords.size}
        totalWords={vocabulary.length}
        onNextBatch={handleNextBatch}
        onViewProgress={handleGoToOverview}
        hasMoreBatches={hasMoreBatches}
      />
    );
  }

  return (
    <StudyScreen
      key={`${activeBatchIndex}-${isReviewMode}-${screen}`}
      batch={activeBatch}
      knownWords={knownWords}
      batchIndex={activeBatchIndex}
      totalWords={vocabulary.length}
      isReviewMode={isReviewMode}
      onBatchComplete={handleBatchComplete}
      onGoToOverview={handleGoToOverview}
    />
  );
}
