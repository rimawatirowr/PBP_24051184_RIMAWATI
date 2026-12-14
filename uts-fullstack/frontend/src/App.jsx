import { useEffect, useState } from "react";
import api from "./api";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";

function App() {
  const [books, setBooks] = useState([]);
  const [editingBook, setEditingBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBooks = async () => {
    try {
      const res = await api.get("/");
      setBooks(res.data);
      setError("");
    } catch (err) {
      setError("Gagal memuat data. Pastikan backend sudah berjalan.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleSubmit = async (data) => {
    try {
      if (editingBook) {
        await api.put(`/${editingBook._id}`, data);
        setEditingBook(null);
      } else {
        await api.post("/", data);
      }
      fetchBooks();
    } catch (err) {
      setError("Gagal menyimpan data.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus buku ini?")) return;
    try {
      await api.delete(`/${id}`);
      if (editingBook && editingBook._id === id) setEditingBook(null);
      fetchBooks();
    } catch (err) {
      setError("Gagal menghapus data.");
    }
  };

  return (
    <div className="container">
      <h1>Katalog Buku</h1>
      {error && <p className="error">{error}</p>}
      <BookForm
        onSubmit={handleSubmit}
        editingBook={editingBook}
        onCancel={() => setEditingBook(null)}
      />
      {loading ? (
        <p>Memuat...</p>
      ) : (
        <BookList
          books={books}
          onEdit={setEditingBook}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

export default App;