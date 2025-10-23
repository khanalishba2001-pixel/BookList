const express = require("express");
const router = express.Router();

// Preloaded books
let books = [
  { id: 1, title: "1984", author: "George Orwell", read: true },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", read: false },
  { id: 3, title: "The Great Gatsby", author: "F. Scott Fitzgerald", read: false }
];
let nextId = 4; // auto-increment ID

// Keep deleted books for restore
let deletedBooks = [];

// 1. Return all books
router.get("/", (req, res) => {
  res.json(books);
});

// 2. Return book by ID
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).json({ error: "Book not found" });
  res.json(book);
});

// 3. Add a new book
router.post("/", (req, res) => {
  const { title, author, read } = req.body;
  if (!title || !author) return res.status(400).json({ error: "Title and Author are required" });

  const newBook = { id: nextId++, title, author, read: read || false };
  books.push(newBook);
  res.status(201).json(newBook);
});

// 4. Edit a book by ID
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).json({ error: "Book not found" });

  const { title, author, read } = req.body;
  if (title !== undefined) book.title = title;
  if (author !== undefined) book.author = author;
  if (read !== undefined) book.read = read;

  res.json(book);
});

// 5. Delete a book by ID
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return res.status(404).json({ error: "Book not found" });

  const deletedBook = books.splice(index, 1)[0];
  deletedBooks.push(deletedBook); // save for restore
  res.json({ message: "Book deleted", book: deletedBook });
});

// 6. Remove all books (optional)
router.delete("/", (req, res) => {
  books = [];
  res.json({ message: "All books deleted" });
});

// 7. Restore last deleted book
router.post("/restore", (req, res) => {
  if (deletedBooks.length === 0) return res.status(400).json({ error: "No deleted books to restore" });
  const book = deletedBooks.pop();
  books.push(book);
  res.json({ message: "Book restored", book });
});

module.exports = router;
