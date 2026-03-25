const express = require("express");
const os = require("os");

const app = express();
const PORT = 3000;

app.use(express.json());

const books = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin" },
  { id: 2, title: "The Pragmatic Programmer", author: "Andrew Hunt" },
  { id: 3, title: "Design Patterns", author: "Erich Gamma" }
];

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    app: "challenge-app",
    container: os.hostname()
  });
});

app.get("/api/books", (req, res) => {
  res.json(books);
});

app.post("/api/books", (req, res) => {
  const { title, author } = req.body;
  const newBook = {
    id: books.length + 1,
    title,
    author
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

app.listen(PORT, () => {
  console.log(`Challenge app running on port ${PORT}`);
});
