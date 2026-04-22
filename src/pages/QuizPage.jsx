import { useState } from "react";
import QuizEditor from "../components/QuizEditor";
import QuizRunner from "../components/QuizRunner";
import QuizResults from "../components/QuizResults";

export default function QuizPage() {
  const [phase, setPhase] = useState("editor");
  const [questions, setQuestions] = useState([]);
  const [results, setResults] = useState([]);
  const [wrongOnly, setWrongOnly] = useState(false);
  const [wrongIds, setWrongIds] = useState(new Set());

  function startQuiz(qs, wrongOnlyMode) {
    setQuestions(qs);
    setWrongOnly(wrongOnlyMode);
    setPhase("running");
  }

  function onFinish(res) {
    setResults(res);
    const newWrong = new Set([...wrongIds, ...res.filter(r => !r.correct).map(r => r.id)]);
    const nowCorrect = new Set(res.filter(r => r.correct).map(r => r.id));
    nowCorrect.forEach(id => newWrong.delete(id));
    setWrongIds(newWrong);
    setPhase("result");
  }

  function retryWrong(ids) {
    setWrongIds(ids);
    setWrongOnly(true);
    setPhase("running");
  }

  if (phase === "running") {
    return <QuizRunner questions={questions} wrongOnly={wrongOnly} wrongIds={wrongIds} onFinish={onFinish} />;
  }
  if (phase === "result") {
    return <QuizResults results={results} questions={questions} onBack={() => setPhase("editor")} onRetryWrong={retryWrong} />;
  }
  return <QuizEditor onStart={startQuiz} wrongCount={wrongIds.size} />;
}
