import React, { useState } from 'react';
import './style.css';

const questions = [
  {
    question: "¿Quién escribió el libro de Daniel?",
    options: ["Moisés", "Daniel", "Isaías", "Jeremías"],
    answer: "Daniel"
  },
  {
    question: "¿En qué capítulo de Daniel se encuentra la historia de los tres jóvenes en el horno?",
    options: ["Capítulo 1", "Capítulo 3", "Capítulo 6", "Capítulo 9"],
    answer: "Capítulo 3"
  },
  {
    question: "¿Qué rey soñó con la estatua de diferentes metales?",
    options: ["Nabucodonosor", "Darío", "Ciro", "Belsasar"],
    answer: "Nabucodonosor"
  }
];

const Original: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option: string) => {
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
  };

  if (showResult) {
    return (
      <div className="original">
        <h1>Resultado del Quiz</h1>
        <p>Tu puntuación: {score} / {questions.length}</p>
        <button onClick={resetQuiz}>Reiniciar</button>
      </div>
    );
  }

  return (
    <div className="original">
      <h1>Quiz Bíblico</h1>
      <div className="question">
        <h2>{questions[currentQuestion].question}</h2>
        <div className="options">
          {questions[currentQuestion].options.map(option => (
            <button key={option} onClick={() => handleAnswer(option)}>
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Original;