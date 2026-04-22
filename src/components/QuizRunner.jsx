import { useState, useEffect, useCallback } from "react";

const QUESTION_TIME = 20;

function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

export default function QuizRunner({ questions, wrongOnly, wrongIds, onFinish }) {
  const pool = wrongOnly ? questions.filter(q => wrongIds.has(q.id)) : questions;
  const [shuffled] = useState(() => shuffle(pool));
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [results, setResults] = useState([]);

  const current = shuffled[index];
  const pct = (timeLeft / QUESTION_TIME) * 100;
  const timerColor = timeLeft > 10 ? "var(--accent)" : timeLeft > 5 ? "var(--warn)" : "var(--wrong)";

  const next = useCallback((chosenIdx) => {
    const isCorrect = chosenIdx === current.correct;
    const newResults = [...results, { id: current.id, question: current.question, correct: isCorrect, chosen: chosenIdx }];
    setResults(newResults);
    setSelected(chosenIdx ?? -1);
    setTimeout(() => {
      if (index + 1 < shuffled.length) {
        setIndex(i => i + 1);
        setSelected(null);
        setTimeLeft(QUESTION_TIME);
      } else {
        onFinish(newResults);
      }
    }, 1300);
  }, [current, index, results, shuffled, onFinish]);

  useEffect(() => {
    if (selected !== null) return;
    if (timeLeft === 0) { next(null); return; }
    const t = setTimeout(() => setTimeLeft(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, selected, next]);

  return (
    <div className="page">
      <div className="card">
        <div className="flex gap-2" style={{ alignItems: "center", marginBottom: 12 }}>
          <span className="text-muted" style={{ fontWeight: 600 }}>{index + 1} / {shuffled.length}</span>
          {current.category && <span className="tag">{current.category}</span>}
          {wrongOnly && <span className="tag" style={{ background: "rgba(245,158,11,0.15)", color: "var(--warn)" }}>⚠ Hibás mód</span>}
          <div style={{ marginLeft: "auto" }}>
            <svg viewBox="0 0 36 36" width="44" height="44">
              <circle cx="18" cy="18" r="15" fill="none" stroke="var(--border)" strokeWidth="3"/>
              <circle cx="18" cy="18" r="15" fill="none" stroke={timerColor} strokeWidth="3"
                strokeDasharray={`${pct * 0.942} 94.2`} strokeLinecap="round"
                transform="rotate(-90 18 18)"
                style={{ transition: "stroke-dasharray 1s linear, stroke 0.3s" }}
              />
              <text x="18" y="22" textAnchor="middle" fontSize="10" fill={timerColor} fontWeight="bold">{timeLeft}</text>
            </svg>
          </div>
        </div>

        <div style={{ height: 4, background: "var(--border)", borderRadius: 4, marginBottom: 24 }}>
          <div style={{ height: "100%", background: "var(--accent)", borderRadius: 4, width: `${(index / shuffled.length) * 100}%`, transition: "width 0.4s" }} />
        </div>

        <h2 style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.4, marginBottom: 24 }}>{current.question}</h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {current.options.map((opt, i) => {
            let bg = "var(--card2)", border = "var(--border)", color = "var(--text)", opacity = 1;
            if (selected !== null) {
              if (i === current.correct) { bg = "rgba(34,197,94,0.15)"; border = "var(--correct)"; color = "var(--correct)"; }
              else if (i === selected)   { bg = "rgba(239,68,68,0.15)";  border = "var(--wrong)";   color = "var(--wrong)"; }
              else opacity = 0.35;
            }
            return (
              <button key={i} onClick={() => selected === null && next(i)} style={{
                display: "flex", alignItems: "center", gap: 14,
                padding: "14px 18px", borderRadius: 12,
                border: `1.5px solid ${border}`, background: bg,
                color, opacity, fontSize: 15, fontFamily: "inherit",
                cursor: selected === null ? "pointer" : "default", textAlign: "left",
                transition: "all 0.15s"
              }}>
                <span style={{
                  width: 28, height: 28, borderRadius: 8,
                  background: "rgba(255,255,255,0.08)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, fontWeight: 700, flexShrink: 0
                }}>{String.fromCharCode(65 + i)}</span>
                {opt}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
