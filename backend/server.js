import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(express.static("dist"));
app.use(cors());

app.get("/", (req, res) => {
  res.send("Hello from the backend!");
});

app.get("/api/jokes", (req, res) => {
  const jokes = {
    jokes: [
      {
        id: 1,
        title: "Programmer Life",
        content:
          "Why do programmers prefer dark mode? Because light attracts bugs.",
      },
      {
        id: 2,
        title: "Debugging Pain",
        content: "I fixed a bug… then realized it was a feature.",
      },
      {
        id: 3,
        title: "Frontend Reality",
        content: "It works on my machine… but not on production. Classic.",
      },
      {
        id: 4,
        title: "Commit Message",
        content:
          "Git commit -m 'fixed everything' — the biggest lie in history.",
      },
      {
        id: 5,
        title: "JavaScript Truth",
        content:
          "JavaScript: where [] + {} = '[object Object]' and nobody questions it.",
      },
      {
        id: 6,
        title: "Deadline Mode",
        content:
          "I don’t need sleep, I need answers… and maybe Stack Overflow.",
      },
      {
        id: 7,
        title: "CSS Struggle",
        content: "CSS is like magic… but nobody really knows how it works.",
      },
      {
        id: 8,
        title: "Backend Mood",
        content:
          "99 little bugs in the code, take one down, patch it around… 127 bugs in the code.",
      },
      {
        id: 9,
        title: "API Design",
        content:
          "Good API design is like good code: it’s easy to use and hard to misuse.",
      },
    ],
  };

  res.json(jokes);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
