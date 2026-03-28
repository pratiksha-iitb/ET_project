/**
 * SubtopicDashboard.jsx
 *
 * Landing screen listing all 5 subtopics.
 *
 * HOW TO CUSTOMISE:
 * - Edit the `SUBTOPICS` array: set `title` and `description` for each subtopic.
 * - Do NOT change the `id` values (1–5) — they map to ReadingPageN and questionsN.json.
 * - Do NOT change prop names `completed` or `onSelect`.
 */

// TODO: Replace each title and description with your actual subtopic content

const SUBTOPICS = [
  {
    id: 1,
    title: "Powers with Negative Exponents",
    description:
      "Understand how negative exponents work and learn to convert them using the reciprocal rule.",
    icon: "🔄",
  },
  {
    id: 2,
    title: "Expanded Form using Exponents",
    description:
      "Represent numbers and decimals in expanded form using powers of 10.",
    icon: "🔢",
  },
  {
    id: 3,
    title: "Laws of Exponents",
    description:
      "Apply product, quotient, and power laws to simplify expressions.",
    icon: "📐",
  },
  {
    id: 4,
    title: "Expressing numbers in Standard Form",
    description:
      "Combine multiple exponent rules to solve complex expressions step-by-step.",
    icon: "⚡",
  },
  {
    id: 5,
    title: "Comparing very large and very small numbers",
    description:
      "Explore how exponents are used in science, measurements, and real-world problems.",
    icon: "🌍",
  },
];

const COLORS = [
  "from-blue-100 to-blue-50",
  "from-purple-100 to-purple-50",
  "from-green-100 to-green-50",
  "from-yellow-100 to-yellow-50",
  "from-pink-100 to-pink-50",
];

export default function SubtopicDashboard({ onSelect, completed = new Set() }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-100 py-10">

      <div className="max-w-6xl mx-auto px-6 space-y-10">

        {/* ── HEADER ───────────────── */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-700 to-purple-600 bg-clip-text text-transparent">
            Power Play 🚀
          </h1>
          <p className="text-gray-600 text-lg">
            Choose a subtopic and start learning step-by-step
          </p>
          <p className="text-gray-600 font-bold text-lg">
            Exponents and Powers (Grade 8)
          </p>
        </div>

        {/* ── PROGRESS BAR ───────────────── */}
        <div className="bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow border border-blue-100">
          <p className="text-sm text-gray-600 mb-2">
            Progress: {completed.size} / 5 completed
          </p>

          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="bg-gradient-to-r from-green-400 to-blue-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${(completed.size / 5) * 100}%` }}
            />
          </div>
        </div>

        {/* ── SUBTOPIC CARDS ───────────────── */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {SUBTOPICS.map(sub => {
            const isDone = completed.has(sub.id);

            return (
              <button
                key={sub.id}
                onClick={() => onSelect(sub.id)}
                className={`text-left p-6 rounded-3xl shadow-lg border transition transform 
                hover:scale-105 hover:-translate-y-1 hover:shadow-2xl
                bg-gradient-to-r ${COLORS[sub.id - 1]}
                ${isDone
                    ? "border-green-400 ring-2 ring-green-300"
                    : "border-white"
                  }`}
              >

                {/* TOP ROW */}
                <div className="flex justify-between items-center mb-3">
                  <span className="text-4xl drop-shadow-sm">{sub.icon}</span>

                  {isDone && (
                    <span className="text-green-700 font-bold text-sm bg-green-100 px-2 py-1 rounded-lg">
                      ✓ Done
                    </span>
                  )}
                </div>

                {/* SUBTOPIC NUMBER */}
                <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">
                  Subtopic {sub.id}
                </p>

                {/* TITLE */}
                <h2 className="text-lg font-semibold text-blue-900">
                  {sub.title}
                </h2>

                {/* DESCRIPTION */}
                <p className="text-sm text-gray-600 mt-2">
                  {sub.description}
                </p>

              </button>
            );
          })}
        </div>

        {/* ── COMPLETION MESSAGE ───────────────── */}
        {completed.size === 5 && (
          <div className="bg-green-100 border border-green-400 p-5 rounded-2xl text-center shadow animate-pulse">
            <p className="text-green-800 font-bold text-lg">
              🎉 All subtopics completed! You're a pro!
            </p>
          </div>
        )}

      </div>
    </div>
  );
}