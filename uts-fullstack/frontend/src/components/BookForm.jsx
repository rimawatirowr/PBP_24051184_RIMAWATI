import { useEffect, useState } from "react";

const emptyForm = { title: "", author: "", year: "", description: "" };

function BookForm({ onSubmit, editingBook, onCancel }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingBook) {
      setForm({
        title: editingBook.title || "",
        author: editingBook.author || "",
        year: editingBook.year || "",
        description: editingBook.description || "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingBook]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, year: form.year ? Number(form.year) : undefined });
    setForm(emptyForm);
  };

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h2>{editingBook ? "Ubah Buku" : "Tambah Buku"}</h2>
      <input
        name="title"
        placeholder="Judul"
        value={form.title}
        onChange={handleChange}
        required
      />
      <input
        name="author"
        placeholder="Penulis"
        value={form.author}
        onChange={handleChange}
        required
      />
      <input
        name="year"
        type="number"
        placeholder="Tahun terbit"
        value={form.year}
        onChange={handleChange}
      />
      <textarea
        name="description"
        placeholder="Deskripsi"
        rows="3"
        value={form.description}
        onChange={handleChange}
      />
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingBook ? "Simpan Perubahan" : "Tambah"}
        </button>
        {editingBook && (
          <button type="button" className="btn" onClick={onCancel}>
            Batal
          </button>
        )}
      </div>
    </form>
  );
}

export default BookForm;