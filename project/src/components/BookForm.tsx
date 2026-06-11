import { useState } from "react";
import { createBook } from "../services/api";

type Props = {
  loadBooks: () => Promise<void>;
};

function BookForm({loadBooks}: Props) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState("Quero Ler");

 async function handleSubmit(event: React.FormEvent) {
  event.preventDefault();

  await createBook({
    title,
    author,
    status,
  });

  await loadBooks();

  setTitle("");
  setAuthor("");
  setStatus("Quero Ler");
}

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Autor"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option>Lido</option>
        <option>Lendo</option>
        <option>Quero Ler</option>
      </select>

      <button type="submit">
        Adicionar Livro
      </button>
    </form>
  );
}

export default BookForm;