import React from "react";

function Result({
  score,
  username,
  restart
}) {

  const percentage = score * 50;

  let grade = "";

  if (percentage >= 80) {

    grade = "🏆 Excellent";

  }

  else if (percentage >= 50) {

    grade = "👍 Good";

  }

  else {

    grade = "📚 Practice More";

  }

  return (

    <div className="card">

      <h1>🎉 Quiz Completed</h1>

      <h2>{username}</h2>

      <div className="analysis">

        <p>📊 Score: {score}</p>

        <p>📈 Percentage: {percentage}%</p>

        <p>🏅 Grade: {grade}</p>

      </div>

      <button onClick={restart}>
        Play Again
      </button>

    </div>

  );

}

export default Result;