import React, { useState, useEffect } from "react";

import quizData from "../data";



function Quiz({
  category,
  score,
  setScore,
  setShowResult
}) {

  const questions = quizData[category];

  const [current, setCurrent] = useState(0);

  const [selected, setSelected] = useState("");

  const [timeLeft, setTimeLeft] = useState(15);

  const nextQuestion = React.useCallback(() => {

    if (
      selected === questions[current].answer
    ) {

      setScore(score + 1);

    }

    setSelected("");

    setTimeLeft(15);

    if (current + 1 < questions.length) {

      setCurrent(current + 1);

    } else {

      setShowResult(true);

    }

  }, [selected, questions, current, score, setScore, setShowResult]);

  useEffect(() => {

    if (timeLeft === 0) {

      nextQuestion();

    }

    const timer = setInterval(() => {

      setTimeLeft((prev) => prev - 1);

    }, 1000);

    return () => clearInterval(timer);

  }, [timeLeft, nextQuestion]);

  const percentage =
    ((current + 1) / questions.length) * 100;

  return (

    <div className="card">

      <div className="top-bar">

        <div className="progress">

          <div
            className="progress-fill"
            style={{
              width: `${percentage}%`
            }}
          ></div>

        </div>

        <div
          className={
            timeLeft <= 5
              ? "timer danger"
              : "timer"
          }
        >
          ⏰ {timeLeft}s
        </div>

      </div>

      <h2>
        Question {current + 1}
        / {questions.length}
      </h2>

      <h1 className="question">
        {questions[current].question}
      </h1>

      <div className="options">

        {questions[current].options.map(
          (option, index) => (

            <button
              key={index}
              className={
                selected === option
                  ? "selected"
                  : ""
              }
              onClick={() => setSelected(option)}
            >
              {option}
            </button>

          )
        )}

      </div>

      <button
        className="next-btn"
        onClick={nextQuestion}
      >
        Next →
      </button>

    </div>

  );

}

export default Quiz;