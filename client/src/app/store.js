import { configureStore } from "@reduxjs/toolkit";
import dashboardReducer from "../features/dashboard/dashboardSlice";
import booksReducer from "../features/books/booksSlice";

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
    books: booksReducer,
  },
});