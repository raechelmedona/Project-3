const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let books = [];

// Add Book
app.post("/books", (req, res) => {
    const book = req.body;

    books.push(book);

    res.json({
        message: "Book added successfully",
        book: book
    });
});

// Display All Books
app.get("/books", (req, res) => {
    res.json(books);
});

// Delete Book
app.delete("/books/:index", (req, res) => {
    const index = req.params.index;

    books.splice(index, 1);

    res.json({
        message: "Book deleted successfully"
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});