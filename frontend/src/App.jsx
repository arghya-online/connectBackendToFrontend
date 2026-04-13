import React from "react";
function App() {
  const jokes = [];

  return (
    <>
      <h1>Let's See Jokes</h1>
      <p>JOKES : {jokes.length}</p>

      {jokes.map((joke) => (
        <div key={joke.id}>
          <h3>{joke.setup}</h3>
          <p>{joke.punchline}</p>
        </div>
      ))}
    </>
  );
}

export default App;
