import React, { useState } from "react";

function Login({ setUsername }) {
  
  const [name, setName] = useState("");

  return (

    <div className="card">

      <h1>🚀 Ultimate Quiz App</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={() => setUsername(name)}>
        Start Quiz
      </button>

    </div>
  );

}

export default Login;