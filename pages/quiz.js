import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import questions from "../data/questions";

export default function Quiz() {
  const router = useRouter();
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState([]);
  const [score, setScore] = useState(0);

  const clickSound = useRef(null);
  const submitSound = useRef(null);

  useEffect(() => {
    clickSound.current = new Audio("/audio/click.mp3");
    clickSound.current.volume = 0.5;
    submitSound.current = new Audio("/audio/submit.mp3");
    submitSound.current.volume = 0.5;
  }, []);

  const q = questions[current];

  const canProceed = q.multi ? selected.length === 2 : selected.length === 1;

  const toggleSelect = (index) => {
    if (clickSound.current) {
      clickSound.current.currentTime = 0;
      clickSound.current.play().catch(() => {});
    }
    if (q.multi) {
      if (selected.includes(index)) {
        setSelected((prev) => prev.filter((i) => i !== index));
      } else if (selected.length < 2) {
        setSelected((prev) => [...prev, index]);
      }
    } else {
      setSelected([index]);
    }
  };

  const handleNext = () => {
    if (!canProceed) return;

    if (submitSound.current) {
      submitSound.current.currentTime = 0;
      submitSound.current.play().catch(() => {});
    }

    const isCorrect =
      selected.length === q.correct.length &&
      q.correct.every((c) => selected.includes(c));
    const newScore = isCorrect ? score + 1 : score;

    if (current + 1 < questions.length) {
      setScore(newScore);
      setCurrent(current + 1);
      setSelected([]);
    } else {
      localStorage.setItem("netrun-score", newScore);
      router.push("/result");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="progress">Question {current + 1} / {questions.length}</div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${((current + 1) / questions.length) * 100}%` }} />
        </div>
        <h2 className="question">{q.question}</h2>
        {q.multi && (
          <div className="multi-banner">
            ⚠️ This question requires exactly <strong>2 answers</strong> — select 2 to continue.
            <span className="multi-counter"> ({selected.length}/2 selected)</span>
          </div>
        )}
        <div className="options">
          {q.options.map((opt, i) => (
            <button
              key={i}
              className={`option ${selected.includes(i) ? "selected" : ""} ${q.multi && selected.length === 2 && !selected.includes(i) ? "disabled-option" : ""}`}
              onClick={() => toggleSelect(i)}
            >
              <span className="option-letter">{["A", "B", "C", "D"][i]}</span>
              {opt}
            </button>
          ))}
        </div>
        <button className="btn" onClick={handleNext} disabled={!canProceed}>
          {current + 1 === questions.length ? "See Results →" : "Next →"}
        </button>
      </div>
    </div>
  );
}