function BookItem({ book, onEdit, onDelete }) {
  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p className="book-meta">
        {book.author}
        {book.year ? ` · ${book.year}` : ""}
      </p>
      {book.description && <p>{book.description}</p>}
      <div className="card-actions">
        <button className="btn" onClick={() => onEdit(book)}>
          Ubah
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(book._id)}>
          Hapus
        </button>
      </div>
    </div>
  );
}

export default BookItem;