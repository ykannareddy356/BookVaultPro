import SearchBar from "./SearchBar";
import FilterBar from "./FilterBar";

function BooksToolbar() {
  return (
    <div className="books-toolbar">
      <SearchBar />
      <FilterBar />
    </div>
  );
}

export default BooksToolbar;