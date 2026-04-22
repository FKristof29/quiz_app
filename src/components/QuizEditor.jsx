import { useState, useRef } from "react";

export default function QuizEditor({ onStart, wrongCount }) {
  const [questions, setQuestions] = useState([]);
  const [jsonText, setJsonText] = useState("");
  const [jsonError, setJsonError] = useState("");
  const [tab, setTab] = useState("editor");
  const fileRef = useRef();

  const emptyQ = () => ({
    id: Date.now(),
    category: "",
    question: "",
    options: ["", "", "", ""],
    correct: 0
  });

  function addQuestion() {
    setQuestions(q => [...q, emptyQ()]);
  }

  function removeQuestion(id) {
    setQuestions(q => q.filter(x => x.id !== id));
  }

  function updateQuestion(id, field, value) {
    setQuestions(q => q.map(x => x.id === id ? { ...x, [field]: value } : x));
  }

  function updateOption(id, i, value) {
    setQuestions(q => q.map(x => x.id === id
      ? { ...x, options: x.options.map((o, idx) => idx === i ? value : o) }
      : x
    ));
  }

  function saveJSON() {
    const blob = new Blob([JSON.stringify(questions, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "quiz.json"; a.click();
    URL.revokeObjectURL(url);
  }

  function loadFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try { setQuestions(JSON.parse(ev.target.result)); setJsonError(""); }
      catch { setJsonError("Érvénytelen JSON fájl!"); }
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  function applyJsonText() {
    try { setQuestions(JSON.parse(jsonText)); setJsonError(""); setTab("editor"); }
    catch { setJsonError("Érvénytelen JSON!"); }
  }

  function switchToJson() {
    setJsonText(JSON.stringify(questions, null, 2));
    setTab("json");
    setJsonError("");
  }

  const isValid = questions.length > 0 &&
    questions.every(q => q.question.trim() && q.options.every(o => o.trim()));

  return (
    <div className="page">
      <div className="card">
        <div className="card-title">🧠 Quiz szerkesztő</div>
        <div className="flex gap-2" style={{ marginBottom: 16, flexWrap: "wrap" }}>
          <button className="btn btn-primary btn-sm" onClick={addQuestion}>+ Kérdés</button>
          <button className="btn btn-ghost btn-sm" onClick={() => fileRef.current.click()}>📂 JSON betöltés</button>
          <input ref={fileRef} type="file" accept=".json" style={{ display: "none" }} onChange={loadFile} />
          <button className="btn btn-ghost btn-sm" onClick={saveJSON} disabled={questions.length === 0}>💾 Mentés</button>
          <button className="btn btn-ghost btn-sm" onClick={tab === "editor" ? switchToJson : applyJsonText}>
            {tab === "editor" ? "{ } JSON nézet" : "✓ Alkalmaz"}
          </button>
          {tab === "json" && (
            <button className="btn btn-ghost btn-sm" onClick={() => setTab("editor")}>← Vissza</button>
          )}
        </div>

        {jsonError && <div style={{ color: "var(--wrong)", fontSize: 13, marginBottom: 12 }}>⚠ {jsonError}</div>}

        {tab === "json" && (
          <textarea
            value={jsonText}
            onChange={e => setJsonText(e.target.value)}
            style={{ minHeight: 300, fontFamily: "monospace", fontSize: 13 }}
          />
        )}

        {tab === "editor" && (
          <>
            {questions.length === 0 && (
              <div className="text-center text-muted" style={{ padding: "40px 0" }}>
                Adj hozzá kérdéseket, vagy tölts be egy JSON fájlt!
              </div>
            )}
            {questions.map((q, qi) => (
              <div key={q.id} style={{
                background: "var(--card2)", borderRadius: 12, padding: 16,
                marginBottom: 12, border: "1px solid var(--border)"
              }}>
                <div className="flex gap-2" style={{ marginBottom: 10, alignItems: "center" }}>
                  <span style={{ fontWeight: 700, color: "var(--accent)" }}>#{qi + 1}</span>
                  <input
                    type="text" placeholder="Kategória"
                    value={q.category}
                    onChange={e => updateQuestion(q.id, "category", e.target.value)}
                    style={{ flex: 1 }}
                  />
                  <button className="btn btn-danger btn-sm" onClick={() => removeQuestion(q.id)}>✕</button>
                </div>
                <div className="form-group">
                  <label>Kérdés</label>
                  <textarea
                    placeholder="Kérdés szövege..."
                    value={q.question}
                    onChange={e => updateQuestion(q.id, "question", e.target.value)}
                    style={{ minHeight: 52 }}
                  />
                </div>
                <label>Válaszlehetőségek (jelöld a helyeset)</label>
                {q.options.map((opt, i) => (
                  <div key={i} className="flex gap-2" style={{ marginBottom: 6, alignItems: "center" }}>
                    <input
                      type="radio" name={`correct-${q.id}`}
                      checked={q.correct === i}
                      onChange={() => updateQuestion(q.id, "correct", i)}
                      style={{ width: "auto", accentColor: "var(--correct)" }}
                    />
                    <input
                      type="text" placeholder={`${String.fromCharCode(65 + i)} válasz`}
                      value={opt}
                      onChange={e => updateOption(q.id, i, e.target.value)}
                    />
                  </div>
                ))}
              </div>
            ))}
          </>
        )}
      </div>

      <div className="flex gap-2" style={{ flexWrap: "wrap" }}>
        <button className="btn btn-primary" onClick={() => onStart(questions, false)} disabled={!isValid}>
          ▶ Quiz indítása ({questions.length} kérdés)
        </button>
        {wrongCount > 0 && (
          <button className="btn btn-warn" onClick={() => onStart(questions, true)}>
            ⚠ Csak hibásak ({wrongCount})
          </button>
        )}
      </div>
    </div>
  );
}
