export default function ResultPage({ stats }) {
  const score = stats.marks_gained / stats.marks_total;

  return (
    <div className="text-center mt-20">
      <h1 className="text-3xl font-bold">Your Score</h1>
      <p className="text-xl mt-4">{score.toFixed(2)}</p>
    </div>
  );
}