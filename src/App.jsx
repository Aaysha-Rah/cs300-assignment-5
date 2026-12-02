import { useState, useEffect } from "react";
import {
  Routes,
  Route,
  NavLink,
  useParams,
  useLocation
} from "react-router";
import "./styles.css";

function Books() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");

    fetch("/data/books.json")
      .then(response => {
        if (!response.ok) {
          throw new Error("Unable to load books");
        }
        return response.json();
      })
      .then(data => {
        if (!ignore) setBooks(data);
      })
      .catch(error => {
        if (!ignore) setError(error.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [retry]);

  if (loading) return <p role="status">Loading books...</p>;

  if (error) {
    return (
      <section>
        <p role="alert">{error}</p>
        <button onClick={() => setRetry(r => r + 1)}>
          Retry
        </button>
      </section>
    );
  }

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
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");
    setBook(null);

    fetch("/data/books.json")
      .then(response => {
        if (!response.ok) {
          throw new Error("Unable to load books");
        }
        return response.json();
      })
      .then(data => {
        if (!ignore) {
          setBook(data.find(b => b.id === id));
        }
      })
      .catch(error => {
        if (!ignore) setError(error.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id, retry]);

  if (loading) return <p role="status">Loading book...</p>;

  if (error) {
    return (
      <section>
        <p role="alert">{error}</p>
        <button onClick={() => setRetry(r => r + 1)}>
          Retry
        </button>
        <p>
          <NavLink to="/books">Back to Books</NavLink>
        </p>
      </section>
    );
  }

  if (!book) {
    return (
      <section>
        <h1>Book Not Found</h1>
        <NavLink to="/books">Back to Books</NavLink>
      </section>
    );
  }

  return (
    <section>
      <h1>Book Details</h1>
      <h2>{book.title}</h2>
      <p>Creator: {book.creator}</p>
      <p>Category: {book.category}</p>
      <p>Minutes: {book.minutes}</p>
      <p>{book.description}</p>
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
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;

    if (path === "/" || path === "/books") {
      document.title = "Book Catalog";
    } else if (path.startsWith("/books/")) {
      document.title = "Book Details";
    } else if (path === "/search") {
      document.title = "Search Books";
    } else {
      document.title = "Page Not Found";
    }

    document.getElementById("main-content")?.focus();
  }, [location.pathname]);

  return (
    <>
      <nav aria-label="Main navigation">
        <NavLink to="/books">Books</NavLink>
        {" | "}
        <NavLink to="/search">Search</NavLink>
      </nav>

      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Books />} />
          <Route path="/books" element={<Books />} />
          <Route path="/books/:id" element={<BookDetails />} />
          <Route path="/search" element={<Search />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}