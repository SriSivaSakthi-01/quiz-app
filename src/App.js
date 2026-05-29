import React, { useState } from "react";

import "./App.css";

import Login from "./components/Login";
import Category from "./components/Category";
import Quiz from "./components/Quiz";
import Result from "./components/Result";

function App() {

  const [username, setUsername] = useState("");

  const [category, setCategory] = useState("");

  const [score, setScore] = useState(0);

  const [showResult, setShowResult] = useState(false);

  return (

    <div className="app">

      {!username ? (

        <Login setUsername={setUsername} />

      ) : !category ? (

        <Category
          username={username}
          setCategory={setCategory}
        />

      ) : showResult ? (

        <Result
          score={score}
          username={username}
          restart={() => {
            setCategory("");
            setScore(0);
            setShowResult(false);
          }}
        />

      ) : (

        <Quiz
          category={category}
          setScore={setScore}
          score={score}
          setShowResult={setShowResult}
        />

      )}

    </div>

  );

}

export default App;