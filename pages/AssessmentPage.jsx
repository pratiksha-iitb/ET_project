/**
 * AssessmentPage.jsx
 *
 * Adaptive assessment engine.
 * Receives `subtopicIndex` (1-5) as a prop and loads the matching questions file.
 * Misconceptions and remedial content are shared across all subtopics.
 *
 * NO CHANGES NEEDED HERE unless you want to alter the adaptive logic itself.
 */

import { useState, useRef, useCallback } from "react";
import { difficultyMarks, evaluateAnswer, nextDifficulty, checkRemedial } from "../utils/adaptiveEngine";
import { misconceptionsContent } from "../data/misconceptions";

import QuestionCard from "../components/QuestionCard";
import HintBox from "../components/HintBox";
import FeedbackBox from "../components/FeedbackBox";
import RemedialContent from "../components/RemedialContent";

// ── Lazy-load the correct questions file based on subtopicIndex ──────────────
// Each file must follow the same JSON structure as questions1.json.
// IDs must be unique within each file (e.g., S2Q1, S2Q2, ... for subtopic 2).
import q1 from "../data/questions1.json";
import q2 from "../data/questions2.json";
import q3 from "../data/questions3.json";
import q4 from "../data/questions4.json";
import q5 from "../data/questions5.json";

const ALL_QUESTIONS = { 1: q1, 2: q2, 3: q3, 4: q4, 5: q5 };

function buildPool(subtopicIndex) {
  const qs = ALL_QUESTIONS[subtopicIndex] || [];
  return {
    easy: qs.filter(q => q.difficulty === "easy"),
    medium: qs.filter(q => q.difficulty === "medium"),
    hard: qs.filter(q => q.difficulty === "hard"),
  };
}

function pickQuestion(pool, difficulty, usedIds) {
  const remaining = pool[difficulty].filter(q => !usedIds.has(q.id));
  if (remaining.length === 0) return null;
  return remaining[Math.floor(Math.random() * remaining.length)];
}

const INIT_STATS = {
  num_easy_solved: 0,
  num_med_solved: 0,
  num_hard_solved: 0,
  marks_gained: 0,
  marks_total: 0,
  attempted: 0,
};

export default function AssessmentPage({ subtopicIndex, onComplete }) {
  // Build pool once for this subtopic
  const pool = useRef(buildPool(subtopicIndex));

  // ── Core state ──────────────────────────────────────────────────────────
  const [difficulty, setDifficulty] = useState("easy");
  const usedIds = useRef(new Set());

  const [current, setCurrent] = useState(() => {
    const q = pickQuestion(pool.current, "easy", usedIds.current);
    if (q) usedIds.current.add(q.id);
    return q;
  });

  const startTimeRef = useRef(Date.now());
  const pendingAction = useRef("same");

  // ── Stats — state for display, ref for synchronous reads ────────────────
  const [stats, setStats] = useState(INIT_STATS);
  const statsRef = useRef(INIT_STATS);

  function updateStats(updater) {
    setStats(prev => {
      const next = updater(prev);
      statsRef.current = next;
      return next;
    });
  }

  // ── Per-question state ───────────────────────────────────────────────────
  const [attempt, setAttempt] = useState(1);
  const [hintUsed, setHintUsed] = useState(false);
  const [selectedKey, setSelectedKey] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [showSolution, setShowSolution] = useState(false);
  const [phase, setPhase] = useState("answering");
  // phases: "answering" | "retry" | "next" | "solution"

  // ── Misconception tracking (shared across subtopics via parent if needed) ─
  const [mis, setMis] = useState({ 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0 });
  const misRef = useRef({ 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0 });

  function updateMis(key) {
    setMis(prev => {
      const next = { ...prev, [key]: prev[key] + 1 };
      misRef.current = next;
      return next;
    });
  }

  // ── Remedial / Done ───────────────────────────────────────────────────────
  const [remedialKey, setRemedialKey] = useState(null);
  const [assessmentDone, setAssessmentDone] = useState(false);

  // ── Load next question ────────────────────────────────────────────────────
  const loadNextQuestion = useCallback((diff) => {
    const q = pickQuestion(pool.current, diff, usedIds.current);
    if (!q) { setAssessmentDone(true); return; }

    usedIds.current.add(q.id);
    setCurrent(q);
    setDifficulty(diff);
    startTimeRef.current = Date.now();

    setAttempt(1);
    setHintUsed(false);
    setSelectedKey(null);
    setFeedback("");
    setShowSolution(false);
    setPhase("answering");
  }, []);

  // ── Answer handler ────────────────────────────────────────────────────────
  function handleSelect(opt) {
    const isCorrect = opt.is_correct === true;
    setSelectedKey(opt.key);

    if (!isCorrect) {
      const m = opt.misconception_mapped ?? 0;
      updateMis(m);
    }

    if (attempt === 1) {
      const responseTime = (Date.now() - startTimeRef.current) / 1000;

      if (isCorrect) {
        const { marks, action } = evaluateAnswer({
          isCorrect: true, responseTime, hintUsed, attempt: 1, difficulty,
        });
        pendingAction.current = action;

        updateStats(prev => {
          const u = { ...prev };
          u.marks_gained += marks;
          u.marks_total += difficultyMarks[difficulty];
          u.attempted += 1;
          if (difficulty === "easy") u.num_easy_solved += 1;
          if (difficulty === "medium") u.num_med_solved += 1;
          if (difficulty === "hard") u.num_hard_solved += 1;
          return u;
        });

        setFeedback(opt.feedback);
        setPhase("next");

      } else {
        // First attempt wrong — allow retry
        setFeedback(opt.feedback);
        setSelectedKey(null);
        setAttempt(2);
        setPhase("retry");
      }

    } else {
      // attempt === 2
      pendingAction.current = "same";

      if (isCorrect) {
        const { marks } = evaluateAnswer({
          isCorrect: true, responseTime: 0, hintUsed, attempt: 2, difficulty,
        });

        updateStats(prev => {
          const u = { ...prev };
          u.marks_gained += marks;
          u.marks_total += difficultyMarks[difficulty];
          u.attempted += 1;
          if (difficulty === "easy") u.num_easy_solved += 1;
          if (difficulty === "medium") u.num_med_solved += 1;
          if (difficulty === "hard") u.num_hard_solved += 1;
          return u;
        });

        setFeedback(opt.feedback);
        setPhase("next");

      } else {
        // Both attempts wrong — show solution, 0 marks
        updateStats(prev => ({
          ...prev,
          marks_total: prev.marks_total + difficultyMarks[difficulty],
          attempted: prev.attempted + 1,
        }));

        setFeedback(opt.feedback);
        setShowSolution(true);
        setPhase("solution");
      }
    }
  }

  // ── Shared: determine what comes next ────────────────────────────────────
  function proceedToNext() {
    const remKey = checkRemedial(misRef.current);
    if (remKey) {
      setMis(prev => { const n = { ...prev, [remKey]: 0 }; misRef.current = n; return n; });
      setRemedialKey(remKey);
      return;
    }

    const nextDiff = nextDifficulty(difficulty, pendingAction.current, statsRef.current);
    if (nextDiff === "end") { setAssessmentDone(true); return; }
    loadNextQuestion(nextDiff);
  }

  function handleNext() { proceedToNext(); }
  function handleRemedialContinue() { setRemedialKey(null); proceedToNext(); }

  // ── Render: Done ──────────────────────────────────────────────────────────
  if (assessmentDone) {
    const score = stats.marks_total > 0
      ? ((stats.marks_gained / stats.marks_total) * 100).toFixed(1)
      : "0.0";
    return (
      <div className="p-6 max-w-2xl mx-auto text-center mt-10 space-y-4">
        <h1 className="text-3xl font-bold text-green-700">Subtopic {subtopicIndex} Complete! 🎉</h1>
        <div className="bg-white rounded-2xl shadow-lg p-6 space-y-3">
          <p className="text-lg">Questions Attempted: <strong>{stats.attempted}</strong></p>
          <p className="text-lg">Marks Gained: <strong>{stats.marks_gained.toFixed(1)}</strong></p>
          <p className="text-lg">Total Marks: <strong>{stats.marks_total}</strong></p>
          <p className="text-2xl font-bold text-blue-600">Score: {score}%</p>
          <p className="text-sm text-gray-500">
            Easy: {stats.num_easy_solved} | Medium: {stats.num_med_solved} | Hard: {stats.num_hard_solved}
          </p>
        </div>
        {/* Button to go back to subtopic dashboard */}
        <button
          onClick={onComplete}
          className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition font-semibold"
        >
          ← Back to Subtopics
        </button>
      </div>
    );
  }

  // ── Render: Remedial ──────────────────────────────────────────────────────
  // if (remedialKey) {
  //   return (
  //     <div className="p-6 max-w-2xl mx-auto">
  //       <h1 className="text-3xl font-bold text-red-700">Misconception detected</h1>
  //       <RemedialContent
  //         content={misconceptionsContent[remedialKey]}
  //         onContinue={handleRemedialContinue}
  //       />
  //     </div>
  //   );
  // }
  if (remedialKey) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-100 py-10">
      <div className="max-w-3xl mx-auto px-6 space-y-6">

        {/* HEADER */}
        <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-lg border border-orange-200 text-center">
          <h1 className="text-3xl font-extrabold text-orange-700">
            ⚠️ Let’s Fix This Concept
          </h1>
          <p className="text-gray-600 mt-2">
            Looks like there’s a small misconception — no worries, let’s clear it up!
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div className="bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-blue-100">
          <RemedialContent
            content={misconceptionsContent[remedialKey]}
            onContinue={handleRemedialContinue}
          />
        </div>

        {/* MOTIVATION BOX */}
        <div className="bg-green-50 border border-green-300 p-4 rounded-2xl text-center">
          <p className="text-green-800 font-medium">
            💡 You’re improving! Understanding mistakes is the fastest way to learn.
          </p>
        </div>

      </div>
    </div>
  );
}

  if (!current) return <div className="text-center mt-10 text-gray-500">Loading...</div>;

  const isAnswered = phase === "next" || phase === "solution";

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-4">

      {/* Header */}
      <div className="flex justify-between text-sm text-gray-500 bg-gray-50 p-3 rounded-xl">
        <span>Subtopic <strong>{subtopicIndex}</strong> — <span className="capitalize">{difficulty}</span></span>
        <span>Easy: {stats.num_easy_solved} | Med: {stats.num_med_solved} | Hard: {stats.num_hard_solved}</span>
        <span>Score: {stats.marks_total > 0 ? ((stats.marks_gained / stats.marks_total) * 100).toFixed(0) : 0}%</span>
      </div>

      <QuestionCard
        question={current}
        onSelect={handleSelect}
        disabled={isAnswered}
        selectedKey={selectedKey}
      />

      {(phase === "answering" || phase === "retry") && (
        <HintBox hint={current.hint} used={hintUsed} onUse={() => setHintUsed(true)} />
      )}

      {feedback && (
        <FeedbackBox
          feedback={feedback}
          isCorrect={
            current.options.find(o => o.key === selectedKey)?.is_correct
          }
        />
      )}

      {phase === "retry" && (
        <div className="bg-yellow-50 border border-yellow-300 p-4 rounded-xl text-sm text-yellow-800">
          ⚠️ That's not quite right. You have one more attempt — choose carefully!
        </div>
      )}

      {showSolution && current.full_solution && (
        <div className="bg-blue-50 border border-blue-300 p-4 rounded-xl">
          <p className="font-semibold text-blue-800 mb-1">Full Solution:</p>
          <p className="text-blue-700 text-sm">{current.full_solution}</p>
        </div>
      )}

      {isAnswered && (
        <button
          onClick={handleNext}
          className="w-full bg-blue-600 text-white py-3 rounded-xl mt-4 hover:bg-blue-700 transition font-semibold"
        >
          Next Question →
        </button>
      )}
    </div>
  );
}
