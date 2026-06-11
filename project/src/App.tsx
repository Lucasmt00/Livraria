import BookForm from "./components/BookForm";
import { useState, useEffect } from "react";
import type { Book } from "./types/Book";
import BookList from "./components/BookList";
import { getBooks, deleteBook, updateBook } from "./services/api";

function App() {
  const [books, setBooks] = useState<Book[]>([]);

  async function handleEdit(book: Book) {
  await updateBook(book._id!, {
    title: book.title,
    author: book.author,
    status: book.status,
  });

  await loadBooks();
}

  async function handleDelete(id: string) {
  await deleteBook(id);
  await loadBooks();
}

  async function loadBooks() {
    const livros = await getBooks();
    setBooks(livros);
  }

  useEffect(() => {
    loadBooks();
  }, []);

  return (
    <>
      <h1>Catálogo de Livros</h1>

      <BookForm loadBooks={loadBooks}/>

      <BookList
  books={books}
  onDelete={handleDelete}
  onEdit={handleEdit}
/>
    </>
  );
}

export default App;