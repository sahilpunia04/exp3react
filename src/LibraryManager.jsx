import { useState } from "react";

export default function LibraryManager() {
  const [books, setBooks] = useState([
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee" },
  ]);

  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const addBook = () => {
    if (!title || !author) return;
    setBooks([...books, { id: Date.now(), title, author }]);
    setTitle("");
    setAuthor("");
  };

  const removeBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h1>Library Management System</h1>

      <input
        type="text"
        placeholder="Search books..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.input}
      />

      <div style={styles.addBox}>
        <input
          type="text"
          placeholder="Book Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.smallInput}
        />
        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          style={styles.smallInput}
        />
        <button onClick={addBook} style={styles.addBtn}>
          Add Book
        </button>
      </div>

      {filteredBooks.map((book) => (
        <div key={book.id} style={styles.card}>
          <div>
            <h3>{book.title}</h3>
            <p>by {book.author}</p>
          </div>
          <button
            onClick={() => removeBook(book.id)}
            style={styles.removeBtn}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    fontFamily: "Arial, sans-serif",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
  },
  addBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  smallInput: {
    flex: 1,
    padding: "10px",
  },
  addBtn: {
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "10px",
    cursor: "pointer",
  },
  card: {
    display: "flex",
    justifyContent: "space-between",
    border: "1px solid #ddd",
    padding: "15px",
    marginBottom: "10px",
  },
  removeBtn: {
    backgroundColor: "#dc2626",
    color: "#fff",
    border: "none",
    padding: "8px",
    cursor: "pointer",
  },
};
