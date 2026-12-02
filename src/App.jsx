import { useState, useEffect } from "react";
import { Routes, Route, NavLink, useParams } from "react-router";
import "./styles.css";

function Books() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/data/books.json")
      .then(response => {
        if (!response.ok) {
          throw new Error("Unable to load books");
        }
        return response.json();
      })
      .then(data => setBooks(data))
      .catch(error => setError(error.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading books...</p>;
  if (error) return <p role="alert">{error}</p>;
  if (books.length === 0) return <p>No books found.</p>;

  return (
    <section>
      <h1>Book Catalog</h1>
      <ul>
        {books.map(book => (
          <li key={book.id}>
            <NavLink to={`/books/${book.id}`}>
              {book.title}
            </NavLink>
            <p>{book.creator} — {book.category}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function BookDetails() {
  const { id } = useParams();

  return (
    <section>
      <h1>Book Details</h1>
      <p>Book ID: {id}</p>
      <NavLink to="/books">Back to Books</NavLink>
    </section>
  );
}

function Search() {
  return <h1>Search Books</h1>;
}

function NotFound() {
  return (
    <div>
      <h1>Page Not Found</h1>
      <NavLink to="/books">Back to Books</NavLink>
    </div>
  );
}

export default function App() {
  return (
    <main>
      <nav>
        <NavLink to="/books">Books</NavLink>
        {" | "}
        <NavLink to="/search">Search</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Books />} />
        <Route path="/books" element={<Books />} />
        <Route path="/books/:id" element={<BookDetails />} />
        <Route path="/search" element={<Search />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  );
}
