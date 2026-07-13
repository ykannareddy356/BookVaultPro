
import { useEffect, useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchBooks,
  setPage,
} from "../features/books/booksSlice";

import useDebounce from "../hooks/useDebounce";

import BooksToolbar from "../features/books/BooksToolbar";
import BooksGrid from "../features/books/BooksGrid";

function Books() {
  const dispatch = useDispatch();

  const observer = useRef();

  const {
    books,
    loading,
    isAppending,
    error,
    search,
    genre,
    sort,
    page,
    hasMore,
  } = useSelector((state) => state.books);

  const debouncedSearch = useDebounce(search, 500);

  // Reset to first page whenever filters change
  useEffect(() => {
    dispatch(setPage(1));
  }, [debouncedSearch, genre, sort, dispatch]);

  // Fetch books whenever page or filters change
  useEffect(() => {
    dispatch(
      fetchBooks({
        page,
        search: debouncedSearch,
        genre,
        sort,
        append: page > 1,
      })
    );
  }, [page, isAppending, debouncedSearch, genre, sort, dispatch]);

  // Infinite Scroll
  const lastBookElementRef = useCallback(
    (node) => {
      if (loading || isAppending) return;

      if (observer.current) {
        observer.current.disconnect();
      }

      observer.current = new IntersectionObserver((entries) => {
        if (
          entries[0].isIntersecting &&
          hasMore
        ) {
          dispatch(setPage(page + 1));
        }
      });

      if (node) {
        observer.current.observe(node);
      }
    },
    [loading, hasMore, page, dispatch]
  );

  return (
    <>
      <h1>Books</h1>

      <BooksToolbar />

      {loading && page === 1 && (
  <p>Loading books...</p>
)}

{isAppending && (
  <p>Loading more books...</p>
)}

      {error && <h2>{error}</h2>}
      {!loading && books.length === 0 && (
  <h3>No books found.</h3>
)}

      <BooksGrid
        books={books}
        lastBookElementRef={lastBookElementRef}
      />
    </>
  );
}

export default Books;
