import BookCard from "./BookCard";

function BooksGrid({ books, lastBookElementRef }) {
  return (
    <div className="book-grid">
      {books.map((book, index) => {
        if (index === books.length - 1) {
          return (
            <div
              key={book._id}
              ref={lastBookElementRef}
            >
              <BookCard book={book} />
            </div>
          );
        }

        return (
          <BookCard
            key={book._id}
            book={book}
          />
        );
      })}
    </div>
  );
}

export default BooksGrid;