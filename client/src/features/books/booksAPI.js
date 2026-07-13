import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getBooks = async ({
  page = 1,
  search = "",
  genre = "All",
  sort = "title",
  append = false,
}) => {

  const params = new URLSearchParams();

  params.append("page", page);

  if (search) {
    params.append("search", search);
  }

  if (genre !== "All") {
    params.append("genre", genre);
  }

  params.append("sort", sort);

  const response = await API.get(`/books?${params.toString()}`);

  return {
  books: response.data.data,
  page: response.data.page,
  totalPages: response.data.totalPages,
  totalBooks: response.data.totalBooks,
  hasMore: response.data.hasMore,
  append,
};
};