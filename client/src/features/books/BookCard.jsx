function BookCard({ book }) {
  return (
    <div className="book-card">
      <h3>{book.title}</h3>

      <p>
        <strong>Author:</strong> {book.author}
      </p>

      <p>
        <strong>Genre:</strong> {book.genre}
      </p>

      <p>
        <strong>Status:</strong>{" "}
        {book.available ? "Available" : "Borrowed"}
      </p>
    </div>
  );
}

export default BookCard;