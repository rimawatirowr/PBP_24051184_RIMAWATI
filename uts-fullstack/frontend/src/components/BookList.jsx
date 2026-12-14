import BookItem from "./BookItem";

function BookList({ books, onEdit, onDelete }) {
  if (books.length === 0) {
    return <p className="empty">Belum ada buku. Tambahkan buku pertamamu!</p>;
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookItem
          key={book._id}
          book={book}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default BookList;