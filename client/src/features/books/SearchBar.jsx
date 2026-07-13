import { useDispatch, useSelector } from "react-redux";
import { setSearch, setPage } from "./booksSlice";

function SearchBar() {
  const dispatch = useDispatch();

  const search = useSelector((state) => state.books.search);

  return (
    <input
      type="text"
      placeholder="Search books..."
      className="search-input"
      value={search}
      onChange={(e) => {
  dispatch(setSearch(e.target.value));
  dispatch(setPage(1));
}}
    />
  );
}

export default SearchBar;