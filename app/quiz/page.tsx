"use client";

import { useState } from "react";

const sampleQuestions = [
  {
    id: 1,
    question: "Quel organe est principalement responsable de la filtration du sang ?",
    choices: ["Le foie", "Le rein", "Le pancréas", "La rate"],
    correctAnswer: "Le rein",
    explanation:
      "Le rein est l’organe principal responsable de la filtration du sang et de la production de l’urine.",
  },
  {
    id: 2,
    question: "Quelle est la chambre du cœur qui propulse le sang dans l’aorte ?",
    choices: ["Oreillette droite", "Oreillette gauche", "Ventricule droit", "Ventricule gauche"],
    correctAnswer: "Ventricule gauche",
    explanation:
      "Le ventricule gauche éjecte le sang oxygéné dans l’aorte pour alimenter l’ensemble de l’organisme.",
  },
];

export default function QuizPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showCorrection, setShowCorrection] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = sampleQuestions[currentQuestionIndex];
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  function handleValidate() {
    if (!selectedAnswer) {
      alert("Veuillez sélectionner une réponse.");
      return;
    }

    if (!showCorrection && isCorrect) {
      setScore((prev) => prev + 1);
    }

    setShowCorrection(true);
  }

  function handleNextQuestion() {
    setSelectedAnswer("");
    setShowCorrection(false);

    if (currentQuestionIndex < sampleQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  }

  const isLastQuestion = currentQuestionIndex === sampleQuestions.length - 1;

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <section className="max-w-3xl mx-auto bg-white rounded-3xl shadow-md p-8">
        <a
          href="/"
          className="inline-block mb-6 text-sm text-slate-600 hover:text-slate-900"
        >
          ← Retour à l’accueil
        </a>

        <h1 className="text-3xl font-bold text-slate-900 mb-4">
          QCM de démonstration
        </h1>

        <p className="text-slate-600 mb-8">
          Question {currentQuestionIndex + 1} sur {sampleQuestions.length}
        </p>

        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-6">{currentQuestion.question}</h2>

          <div className="space-y-3">
            {currentQuestion.choices.map((choice) => (
              <label
                key={choice}
                className="flex items-center gap-3 border border-slate-200 rounded-2xl px-4 py-4 bg-slate-50 cursor-pointer"
              >
                <input
                  type="radio"
                  name={`question-${currentQuestion.id}`}
                  value={choice}
                  checked={selectedAnswer === choice}
                  onChange={(e) => setSelectedAnswer(e.target.value)}
                />
                <span>{choice}</span>
              </label>
            ))}
          </div>
        </div>

        {!showCorrection ? (
          <button
            onClick={handleValidate}
            className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-medium hover:bg-slate-800"
          >
            Valider ma réponse
          </button>
        ) : (
          <div className="space-y-6">
            <div
              className={`rounded-2xl p-4 ${
                isCorrect
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {isCorrect ? "Bonne réponse." : "Mauvaise réponse."}
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
              <h3 className="font-semibold mb-2">Explication</h3>
              <p className="text-slate-700">{currentQuestion.explanation}</p>
            </div>

            {!isLastQuestion ? (
              <button
                onClick={handleNextQuestion}
                className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-medium hover:bg-slate-800"
              >
                Question suivante
              </button>
            ) : (
              <div className="bg-slate-100 rounded-2xl p-6">
                <h3 className="text-2xl font-bold mb-2">Quiz terminé</h3>
                <p className="text-slate-700">
                  Ton score final est de {score} sur {sampleQuestions.length}.
                </p>
              </div>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
