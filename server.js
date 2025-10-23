const express = require("express");
const app = express();

// Use any free port (or environment variable if set)
const PORT = process.env.PORT || 0; // 0 lets Node pick a free port

app.use(express.json());
app.use(express.static("public"));


const bookRoutes = require("./routes/book");

app.use("/api/books", bookRoutes);

app.get("/", (req, res) => {
  res.send("📚 Welcome to the Book List API!");
});

// Start server
const server = app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${server.address().port}`);
});
