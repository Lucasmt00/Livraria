import axios from "axios";

const API_URL = "https://crudcrud.com/api/dc778d5f696f4e02bd2e65f16c9d41a1/books";

export async function getBooks() {
  const response = await axios.get(API_URL);
  return response.data;
}

export async function createBook(book: any) {
  const response = await axios.post(API_URL, book);
  return response.data;
}

export async function deleteBook(id: string) {
  await axios.delete(`${API_URL}/${id}`);
}

export async function updateBook(id: string, book: any) {
  const response = await axios.put(`${API_URL}/${id}`, book);
  return response.data;
}