import { useState, useRef } from "react";

export default function FlashcardEditor({ onStart, starredCount }) {
  const [cards, setCards] = useState([]);
  const [jsonText, setJsonText] = useState("");
  const [jsonError, setJsonError] = useState("");
  const [tab, setTab] = useState("editor");
  const fileRef = useRef();

  function addCard() {
    setCards(c => [...c, { id: Date.now(), front: "", back: "" }]);
  }

  function removeCard(id) { setCards(c => c.filter(x => x.id !== id)); }

  function updateCard(id, field, value) {
    setCards(c => c.map(x => x.id === id ? { ...x, [field]: value } : x));
  }

  function saveJSON() {
    const blob = new Blob([JSON.stringify(cards, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "flashcards.json"; a.click();
    URL.revokeObjectURL(url);
  }

  function loadFile(e) {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try { setCards(JSON.parse(ev.target.result)); setJsonError(""); }
      catch { setJsonError("Érvénytelen JSON fájl!"); }
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  function applyJson() {
    try { setCards(JSON.parse(jsonText)); setJsonError(""); setTab("editor"); }
    catch { setJsonError("Érvénytelen JSON!"); }
  }

  const isValid = cards.length > 0 && cards.every(c => c.front.trim() && c.back.trim());

  return (
    <div className="page">
      <div className="card">
        <div className="card-title">🃏 Flashcard szerkesztő</div>
        <div className="flex gap-2" style={{ marginBottom: 16, flexWrap: "wrap" }}>
          <button className="btn btn-primary btn-sm" onClick={addCard}>+ Kártya</button>
          <button className="btn btn-ghost btn-sm" onClick={() => fileRef.current.click()}>📂 JSON betöltés</button>
          <input ref={fileRef} type="file" accept=".json" style={{ display: "none" }} onChange={loadFile} />
          <button className="btn btn-ghost btn-sm" onClick={saveJSON} disabled={cards.length === 0}>💾 Mentés</button>
          <button className="btn btn-ghost btn-sm" onClick={() => {
            if (tab === "editor") { setJsonText(JSON.stringify(cards, null, 2)); setTab("json"); }
            else applyJson();
          }}>
            {tab === "editor" ? "{ } JSON nézet" : "✓ Alkalmaz"}
          </button>
          {tab === "json" && <button className="btn btn-ghost btn-sm" onClick={() => setTab("editor")}>← Vissza</button>}
        </div>

        {jsonError && <div style={{ color: "var(--wrong)", fontSize: 13, marginBottom: 12 }}>⚠ {jsonError}</div>}

        {tab === "json" && (
          <textarea value={jsonText} onChange={e => setJsonText(e.target.value)}
            style={{ minHeight: 300, fontFamily: "monospace", fontSize: 13 }} />
        )}

        {tab === "editor" && (
          <>
            {cards.length === 0 && (
              <div className="text-center text-muted" style={{ padding: "40px 0" }}>
                Adj hozzá kártyákat, vagy tölts be egy JSON fájlt!
              </div>
            )}
            {cards.map((card, i) => (
              <div key={card.id} style={{
                background: "var(--card2)", borderRadius: 12, padding: 16,
                marginBottom: 12, border: "1px solid var(--border)"
              }}>
                <div className="flex gap-2" style={{ alignItems: "center", marginBottom: 10 }}>
                  <span style={{ fontWeight: 700, color: "var(--accent2)" }}>#{i + 1}</span>
                  <button className="btn btn-danger btn-sm" style={{ marginLeft: "auto" }} onClick={() => removeCard(card.id)}>✕</button>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Elő oldal</label>
                    <textarea placeholder="Kérdés / fogalom..."
                      value={card.front} onChange={e => updateCard(card.id, "front", e.target.value)}
                      style={{ minHeight: 80 }} />
                  </div>
                  <div className="form-group">
                    <label>Hátső oldal</label>
                    <textarea placeholder="Válasz / magyarázat..."
                      value={card.back} onChange={e => updateCard(card.id, "back", e.target.value)}
                      style={{ minHeight: 80 }} />
                  </div>
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      <div className="flex gap-2" style={{ flexWrap: "wrap" }}>
        <button className="btn btn-primary" onClick={() => onStart(cards, false)} disabled={!isValid}>
          ▶ Tanulás ({cards.length} kártya)
        </button>
        {starredCount > 0 && (
          <button className="btn btn-warn" onClick={() => onStart(cards, true)}>
            ⭐ Csak csillagozottak ({starredCount})
          </button>
        )}
      </div>
    </div>
  );
}
