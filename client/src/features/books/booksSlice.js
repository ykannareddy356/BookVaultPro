import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getBooks } from "./booksAPI";

const initialState = {
  books: [],
  loading: false,
  isAppending: false,
  error: null,

  page: 1,
  totalPages: 1,
  totalBooks: 0,
  hasMore: true,

  search: "",
  genre: "All",
  sort: "title",
};
export const fetchBooks = createAsyncThunk(
  "books/fetchBooks",
  async (filters, thunkAPI) => {
    try {
      return await getBooks(filters);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

const booksSlice = createSlice({
  name: "books",

  initialState,

  reducers: {
  setSearch(state, action) {
    state.search = action.payload;
  },
  setPage(state, action) {
    state.page = action.payload;
},

  setGenre(state, action) {
    state.genre = action.payload;
  },

  setSort(state, action) {
    state.sort = action.payload;
  },
},

  extraReducers: (builder) => {
    builder

      .addCase(fetchBooks.pending, (state, action) => {
  state.error = null;

  if (action.meta.arg.append) {
    state.isAppending = true;
  } else {
    state.loading = true;
  }
})

     .addCase(fetchBooks.fulfilled, (state, action) => {
  state.loading = false;
  state.isAppending = false;
  //state.books = action.payload.books;
  if (action.payload.append) {
  state.books = [
    ...state.books,
    ...action.payload.books,
  ];
} else {
  state.books = action.payload.books;
}
  state.page = action.payload.page;
  state.totalPages = action.payload.totalPages;
  state.totalBooks = action.payload.totalBooks;

  state.hasMore = action.payload.page < action.payload.totalPages;
})

      .addCase(fetchBooks.rejected, (state, action) => {
      state.loading = false;
state.isAppending = false;
state.error = action.payload;
      });
  },
});

export const {
  setSearch,
  setGenre,
  setSort,
  setPage,
} = booksSlice.actions;

export default booksSlice.reducer;