export default function QuizResults({ results, questions, onBack, onRetryWrong }) {
  const correct = results.filter(r => r.correct).length;
  const score = Math.round((correct / results.length) * 100);
  const wrongIds = new Set(results.filter(r => !r.correct).map(r => r.id));
  const title = score >= 80 ? "Kiváló eredmény!" : score >= 50 ? "Szép munka!" : "Próbáld újra!";

  return (
    <div className="page">
      <div className="card text-center">
        <div style={{ fontSize: 28, fontWeight: 800, marginBottom: 12 }}>{title}</div>
        <div style={{
          width: 130, height: 130, borderRadius: "50%",
          border: "4px solid var(--accent)", margin: "0 auto 24px",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          background: "rgba(59,130,246,0.1)"
        }}>
          <strong style={{ fontSize: 32, fontWeight: 800, color: "var(--accent)" }}>{score}%</strong>
          <small style={{ color: "var(--muted)", fontSize: 13 }}>{correct}/{results.length} helyes</small>
        </div>
        <div className="flex gap-2" style={{ justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn btn-ghost" onClick={onBack}>← Szerkesztő</button>
          {wrongIds.size > 0 && (
            <button className="btn btn-warn" onClick={() => onRetryWrong(wrongIds)}>
              ⚠ Csak hibásak ({wrongIds.size})
            </button>
          )}
        </div>
      </div>

      <div className="card">
        <div className="card-title">Áttekintés</div>
        {results.map((r, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "flex-start", gap: 10,
            padding: "10px 14px", borderRadius: 10, marginBottom: 8,
            background: r.correct ? "rgba(34,197,94,0.08)" : "rgba(239,68,68,0.08)",
            border: `1px solid ${r.correct ? "rgba(34,197,94,0.2)" : "rgba(239,68,68,0.2)"}`
          }}>
            <span style={{ color: r.correct ? "var(--correct)" : "var(--wrong)", fontWeight: 700, flexShrink: 0 }}>
              {r.correct ? "✓" : "✗"}
            </span>
            <div>
              <div style={{ fontSize: 13, color: "var(--muted)" }}>{r.question}</div>
              {!r.correct && (() => {
                const q = questions.find(x => x.id === r.id);
                return q ? (
                  <div style={{ fontSize: 12, marginTop: 4, color: "var(--correct)" }}>
                    ✓ Helyes: {q.options[q.correct]}
                  </div>
                ) : null;
              })()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
