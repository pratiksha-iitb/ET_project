/**
 * App.jsx — Top-level router for the multi-subtopic ITS.
 *
 * Flow:
 *   Dashboard → select subtopic (1-5)
 *     → ReadingPage (for that subtopic)
 *       → AssessmentPage (for that subtopic)
 *         → back to Dashboard (on complete)
 *
 * State is managed here so the dashboard can track which subtopics
 * the student has completed (shown as a ✓ badge on the cards).
 *
 * NO CHANGES NEEDED HERE unless you add more subtopics.
 */

import { useState } from "react";

import SubtopicDashboard from "./pages/SubtopicDashboard";
import AssessmentPage    from "./pages/AssessmentPage";

// Reading pages — one per subtopic
import ReadingPage1 from "./pages/ReadingPage1";
import ReadingPage2 from "./pages/ReadingPage2";
import ReadingPage3 from "./pages/ReadingPage3";
import ReadingPage4 from "./pages/ReadingPage4";
import ReadingPage5 from "./pages/ReadingPage5";

const READING_PAGES = {
  1: ReadingPage1,
  2: ReadingPage2,
  3: ReadingPage3,
  4: ReadingPage4,
  5: ReadingPage5,
};

// App-level screen states
// "dashboard"   → SubtopicDashboard
// "reading"     → ReadingPageN
// "assessment"  → AssessmentPage
const SCREENS = { DASHBOARD: "dashboard", READING: "reading", ASSESSMENT: "assessment" };

export default function App() {
  const [screen, setScreen]               = useState(SCREENS.DASHBOARD);
  const [activeSubtopic, setActiveSubtopic] = useState(null);   // 1-5
  const [completed, setCompleted]         = useState(new Set()); // subtopic IDs done

  function handleSelectSubtopic(id) {
    setActiveSubtopic(id);
    setScreen(SCREENS.READING);
  }

  function handleStartAssessment() {
    setScreen(SCREENS.ASSESSMENT);
  }

  function handleAssessmentComplete() {
    setCompleted(prev => new Set([...prev, activeSubtopic]));
    setActiveSubtopic(null);
    setScreen(SCREENS.DASHBOARD);
  }

  // ── Dashboard ──────────────────────────────────────────────────────────
  if (screen === SCREENS.DASHBOARD) {
    return (
      <SubtopicDashboard
        completed={completed}
        onSelect={handleSelectSubtopic}
      />
    );
  }

  // ── Reading ────────────────────────────────────────────────────────────
  if (screen === SCREENS.READING && activeSubtopic) {
    const ReadingPage = READING_PAGES[activeSubtopic];
    return (
      <ReadingPage onStartAssessment={handleStartAssessment} />
    );
  }

  // ── Assessment ─────────────────────────────────────────────────────────
  if (screen === SCREENS.ASSESSMENT && activeSubtopic) {
    return (
      <AssessmentPage
        subtopicIndex={activeSubtopic}
        onComplete={handleAssessmentComplete}
      />
    );
  }

  return null;
}
