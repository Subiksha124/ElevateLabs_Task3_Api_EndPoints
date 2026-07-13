import express from "express";

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// In-memory books array
let books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
  },
  {
    id: 2,
    title: "Clean Code",
    author: "Robert C. Martin",
  },
];

// Home Route
app.get("/", (req, res) => {
  res.send("Welcome to the Book REST API!");
});

// GET - All Books
app.get("/books", (req, res) => {
  res.status(200).json(books);
});

// POST - Add Book
app.post("/books", (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({
      message: "Title and Author are required",
    });
  }

  const newBook = {
    id: books.length ? books[books.length - 1].id + 1 : 1,
    title,
    author,
  };

  books.push(newBook);

  res.status(201).json({
    message: "Book added successfully",
    book: newBook,
  });
});

// PUT - Update Book
app.put("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({
      message: "Book not found",
    });
  }

  const { title, author } = req.body;

  if (title) book.title = title;
  if (author) book.author = author;

  res.status(200).json({
    message: "Book updated successfully",
    book,
  });
});

// DELETE - Delete Book
app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Book not found",
    });
  }

  const deletedBook = books.splice(index, 1);

  res.status(200).json({
    message: "Book deleted successfully",
    book: deletedBook[0],
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});