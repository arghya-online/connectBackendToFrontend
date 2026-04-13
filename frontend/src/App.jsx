import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [jokes, setJokes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("/api/jokes")
      .then((response) => {
        const jokesData = Array.isArray(response.data)
          ? response.data
          : response.data?.jokes;

        setJokes(Array.isArray(jokesData) ? jokesData : []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching jokes:", error);
        setError("Failed to fetch jokes");
        setLoading(false);
      });
  });

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <>
      <h1>Let's See Jokes</h1>
      <p>JOKES : {jokes.length}</p>

      {jokes.map((joke) => (
        <div key={joke.id}>
          <h3>{joke.title}</h3>
          <p>{joke.content}</p>
        </div>
      ))}
    </>
  );
}

export default App;
