import { useState } from "react";
import FlashcardEditor from "../components/FlashcardEditor";
import FlashcardRunner from "../components/FlashcardRunner";

export default function FlashcardPage() {
  const [phase, setPhase] = useState("editor");
  const [cards, setCards] = useState([]);
  const [starredOnly, setStarredOnly] = useState(false);
  const [starred, setStarred] = useState(new Set());

  function toggleStar(id) {
    setStarred(s => {
      const next = new Set(s);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function start(loadedCards, onlyStarred) {
    setCards(loadedCards);
    setStarredOnly(onlyStarred);
    setPhase("running");
  }

  if (phase === "running") {
    return (
      <FlashcardRunner
        cards={cards}
        starredOnly={starredOnly}
        starred={starred}
        onStar={toggleStar}
        onBack={() => setPhase("editor")}
      />
    );
  }
  return <FlashcardEditor onStart={start} starredCount={starred.size} />;
}
