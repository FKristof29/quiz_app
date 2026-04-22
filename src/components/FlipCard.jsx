import { useState } from "react";

export default function FlipCard({ front, back, starred, onStar }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div style={{ perspective: 1000, width: "100%", height: 260, cursor: "pointer" }}
      onClick={() => setFlipped(f => !f)}>
      <div style={{
        position: "relative", width: "100%", height: "100%",
        transformStyle: "preserve-3d",
        transition: "transform 0.5s",
        transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)"
      }}>
        <div style={{
          position: "absolute", inset: 0, backfaceVisibility: "hidden",
          background: "var(--card)", border: "2px solid var(--accent2)",
          borderRadius: 20, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", padding: 32, textAlign: "center"
        }}>
          <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 16, letterSpacing: 2, textTransform: "uppercase" }}>
            Elő oldal • kattints a lapozáshoz
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.4 }}>{front}</div>
        </div>
        <div style={{
          position: "absolute", inset: 0, backfaceVisibility: "hidden",
          transform: "rotateY(180deg)",
          background: "var(--card)", border: "2px solid var(--correct)",
          borderRadius: 20, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", padding: 32, textAlign: "center"
        }}>
          <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 16, letterSpacing: 2, textTransform: "uppercase" }}>
            Hátső oldal
          </div>
          <div style={{ fontSize: 20, lineHeight: 1.5, color: "var(--correct)" }}>{back}</div>
        </div>
      </div>

      <button onClick={e => { e.stopPropagation(); onStar(); }} style={{
        position: "absolute", top: 14, right: 14,
        background: "none", border: "none", cursor: "pointer",
        fontSize: 26, filter: starred ? "none" : "grayscale(1) opacity(0.4)",
        transition: "all 0.2s", transform: starred ? "scale(1.2)" : "scale(1)"
      }}>⭐</button>
    </div>
  );
}
