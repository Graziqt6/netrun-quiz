import { useEffect, useState } from "react";
import { useRouter } from "next/router";

export default function Result() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [score, setScore] = useState(0);

  useEffect(() => {
    setName(localStorage.getItem("netrun-name") || "Explorer");
    setScore(parseInt(localStorage.getItem("netrun-score") || "0"));
  }, []);

  const getFeedback = (score) => {
    if (score <= 3) return "Keep exploring — Netrun has a lot to offer. Try again!";
    if (score <= 6) return "Good start! You're beginning to understand Netrun.";
    if (score <= 8) return "Great work! You have a solid grasp of Netrun.";
    if (score === 9) return "Almost perfect! You really know your stuff.";
    return "🏆 Perfect score! You are a true Netrun pioneer.";
  };

  return (
    <div className="container">
      <div className="card">
        {score === 10 && (
          <div className="perfect-badge">🏆 PERFECT SCORE</div>
        )}
        <h1>Quiz Complete!</h1>
        <p className="subtitle">Well done, <strong>{name}</strong>!</p>
        <div className="score-display">{score} / 10</div>
        <p className="feedback">{getFeedback(score)}</p>
        <button className="btn" onClick={() => router.push("/mark")}>
          Leave Your Mark →
        </button>
        <button className="btn-secondary" onClick={() => router.push("/")}>
          Try Again
        </button>
      </div>
<span className="credit">crafted by polaaok</span>
    </div>
  );
}