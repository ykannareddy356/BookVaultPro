import { useDispatch, useSelector } from "react-redux";
import { setGenre, setSort, setPage } from "./booksSlice";

function FilterBar() {
  const dispatch = useDispatch();

  const {genre,sort,books} = useSelector((state) => state.books);
  const genres = ["All", ...new Set(books.map((book) => book.genre))];

  return (
    <div className="filter-bar">
      <select
        value={genre}
        onChange={(e) => {
  dispatch(setGenre(e.target.value));
  dispatch(setPage(1));
}}
      >
        {genres.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>
           {/* Sort Filter */}
      <select
        value={sort}
        onChange={(e) => {
  dispatch(setSort(e.target.value));
  dispatch(setPage(1));
}}
      >
        <option value="title">Title</option>
        <option value="author">Author</option>
      </select>
    </div>
  );
}

export default FilterBar;