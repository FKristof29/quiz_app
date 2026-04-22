import { useState } from "react";
import FlipCard from "./FlipCard";

export default function FlashcardRunner({ cards, starredOnly, starred, onStar, onBack }) {
  const pool = starredOnly ? cards.filter(c => starred.has(c.id)) : cards;
  const [index, setIndex] = useState(0);
  const current = pool[index];

  if (!current) {
    return (
      <div className="page text-center">
        <div className="card">
          <h2 style={{ marginBottom: 8 }}>Vége!</h2>
          <p className="text-muted" style={{ marginBottom: 20 }}>Minden kártyán végigmentél.</p>
          <button className="btn btn-ghost" onClick={onBack}>← Vissza</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="flex gap-2" style={{ alignItems: "center", marginBottom: 20 }}>
        <button className="btn btn-ghost btn-sm" onClick={onBack}>← Vissza</button>
        <span className="text-muted" style={{ marginLeft: "auto" }}>
          {index + 1} / {pool.length}
          {starredOnly && (
            <span className="tag" style={{ marginLeft: 8, background: "rgba(245,158,11,0.15)", color: "var(--warn)" }}>
              ⭐ Csillagozottak
            </span>
          )}
        </span>
      </div>

      <div style={{ height: 4, background: "var(--border)", borderRadius: 4, marginBottom: 24 }}>
        <div style={{ height: "100%", background: "var(--accent2)", borderRadius: 4, width: `${(index / pool.length) * 100}%`, transition: "width 0.3s" }} />
      </div>

      <div style={{ position: "relative", marginBottom: 24 }}>
        <FlipCard
          front={current.front}
          back={current.back}
          starred={starred.has(current.id)}
          onStar={() => onStar(current.id)}
        />
      </div>

      <div className="flex gap-2" style={{ justifyContent: "center" }}>
        <button className="btn btn-ghost" onClick={() => setIndex(i => Math.max(0, i - 1))} disabled={index === 0}>← Előző</button>
        <button className="btn btn-primary" onClick={() => setIndex(i => i + 1)} disabled={index >= pool.length - 1}>Következő →</button>
      </div>

      {starred.size > 0 && (
        <div style={{ marginTop: 20, textAlign: "center" }}>
          <span className="text-muted">⭐ {starred.size} csillagozott kártya</span>
        </div>
      )}
    </div>
  );
}
