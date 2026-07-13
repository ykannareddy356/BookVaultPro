import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  totalBooks: 1255,
  availableBooks: 950,
  borrowedBooks: 300,
  genres: 18,
};

const dashboardSlice = createSlice({
  name: "dashboard",

  initialState,

  reducers: {},
});

export default dashboardSlice.reducer;