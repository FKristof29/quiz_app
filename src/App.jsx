import { useState } from "react";
import QuizPage from "./pages/QuizPage";
import FlashcardPage from "./pages/FlashcardPage";

export default function App() {
  const [page, setPage] = useState("quiz");

  return (
    <>
      <nav>
        <span className="nav-logo">⚡ LearnApp</span>
        <button className={`nav-link ${page === "quiz" ? "active" : ""}`} onClick={() => setPage("quiz")}>
          Quiz
        </button>
        <button className={`nav-link ${page === "flashcard" ? "active" : ""}`} onClick={() => setPage("flashcard")}>
          Flashcard
        </button>
      </nav>
      {page === "quiz"      && <QuizPage />}
      {page === "flashcard" && <FlashcardPage />}
    </>
  );
}
