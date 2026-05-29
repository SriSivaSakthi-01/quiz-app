import React from "react";
import quizData from "../data";


function Category({ username, setCategory }) {

  return (

    <div className="card">

      <h1>👋 Welcome {username}</h1>

      <h2>Select Category</h2>

      <div className="categories">

        {Object.keys(quizData).map(
          (cat, index) => (

            <button
              key={index}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>

          )
        )}

      </div>

    </div>

  );

}

export default Category;