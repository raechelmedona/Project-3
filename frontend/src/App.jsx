import { useState } from "react";

function App() {
  const [book, setBook] = useState({
    name: "",
    author: "",
    category: "",
    price: ""
  });

  const [books, setBooks] = useState([]);

  // Handle input changes
  const handleChange = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value
    });
  };

  // Add book
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!book.name || !book.author || !book.category || !book.price) {
      alert("Please fill all fields");
      return;
    }

    const newBook = {
      id: Date.now(),
      ...book
    };

    setBooks([...books, newBook]);

    setBook({
      name: "",
      author: "",
      category: "",
      price: ""
    });

    alert("Book added successfully!");
  };

  // Delete book
  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  return (
    <div>
      <h1>Book Registration System</h1>

      {/* Book Registration Form */}
      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Book Name"
          value={book.name}
          onChange={handleChange}
        />

        <br />
        <br />

        <input
          type="text"
          name="author"
          placeholder="Author Name"
          value={book.author}
          onChange={handleChange}
        />

        <br />
        <br />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={book.category}
          onChange={handleChange}
        />

        <br />
        <br />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={book.price}
          onChange={handleChange}
        />

        <br />
        <br />

        <button type="submit">Add Book</button>
      </form>

      <hr />

      {/* Display Books */}
      <h2>All Books</h2>

      {books.length === 0 ? (
        <p>No books registered yet.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Book Name</th>
              <th>Author</th>
              <th>Category</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {books.map((book) => (
              <tr key={book.id}>
                <td>{book.name}</td>
                <td>{book.author}</td>
                <td>{book.category}</td>
                <td>₹{book.price}</td>

                <td>
                  <button onClick={() => deleteBook(book.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;