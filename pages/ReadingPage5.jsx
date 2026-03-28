/**
 * ReadingPage5.jsx — Subtopic 5: Powers with Negative Exponents
 *
 * HOW TO USE THIS FILE:
 * 1. Replace the <h1> title with your subtopic 5 name.
 * 2. Fill in the reading content sections below (definitions, examples, rules, etc.)
 * 3. You can add images, tables, or any JSX content inside the sections.
 * 4. Do NOT change the prop name "subtopicIndex" passed to the button — the
 *    navigation logic depends on it.
 * 5. Do NOT remove the "Start Assessment" button or change its onClick.
 */

export default function ReadingPage5({ onStartAssessment }) {
  return (
    <div className="p-8 max-w-3xl mx-auto space-y-6">

      {/* ── SUBTOPIC TITLE ─────────────────────────────────────────── */}
      {/* TODO: Replace with your actual subtopic 5 title */}
      <h1 className="text-2xl font-bold text-blue-800">
        Subtopic 5: Powers with Negative Exponents
      </h1>

      {/* ── SECTION 1: Introduction / Definition ──────────────────── */}
      {/* TODO: Add your introductory content here */}
      <section className="bg-white p-5 rounded-2xl shadow">
        <h2 className="text-lg font-semibold mb-2">Introduction</h2>
        {/* TODO: Replace placeholder text with your actual content */}
        <p className="text-gray-700">
          [TODO: Write your introduction/definition paragraph here.
          Example: "A negative exponent means take the reciprocal..."]
        </p>
      </section>

      {/* ── SECTION 2: Key Rule / Formula ─────────────────────────── */}
      {/* TODO: Add your main rule or formula */}
      <section className="bg-white p-5 rounded-2xl shadow">
        <h2 className="text-lg font-semibold mb-2">Key Rule</h2>
        {/* TODO: Replace with your formula */}
        <p className="text-gray-700 font-mono bg-gray-50 p-3 rounded">
          [TODO: e.g., a^(-m) = 1 / a^m]
        </p>
      </section>

      {/* ── SECTION 3: Worked Examples ────────────────────────────── */}
      {/* TODO: Add 2-3 worked examples */}
      <section className="bg-white p-5 rounded-2xl shadow">
        <h2 className="text-lg font-semibold mb-3">Worked Examples</h2>
        <div className="space-y-3">
          {/* TODO: Replace each example block with your actual examples */}
          <div className="bg-blue-50 p-3 rounded-xl">
            <p className="font-medium">[TODO: Example 1 question]</p>
            <p className="text-sm text-gray-600 mt-1">[TODO: Example 1 solution steps]</p>
          </div>
          <div className="bg-blue-50 p-3 rounded-xl">
            <p className="font-medium">[TODO: Example 2 question]</p>
            <p className="text-sm text-gray-600 mt-1">[TODO: Example 2 solution steps]</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: Common Mistakes ────────────────────────────── */}
      {/* TODO: List common mistakes students make for this subtopic */}
      <section className="bg-white p-5 rounded-2xl shadow">
        <h2 className="text-lg font-semibold mb-2">Common Mistakes to Avoid</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          {/* TODO: Replace with actual common mistakes */}
          <li>[TODO: Common mistake 1]</li>
          <li>[TODO: Common mistake 2]</li>
          <li>[TODO: Common mistake 3]</li>
        </ul>
      </section>

      {/* ── START ASSESSMENT BUTTON — DO NOT REMOVE ───────────────── */}
      <button
        onClick={onStartAssessment}
        className="w-full bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition font-semibold"
      >
        Start Assessment →
      </button>
    </div>
  );
}
