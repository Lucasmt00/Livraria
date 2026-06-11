import type { Book } from "../types/Book";
import { useState } from "react";

type Props = {
  book: Book;
  onDelete: (id: string) => void;
  onEdit: (book: Book) => void;
};

function BookItem({ book, onDelete, onEdit }: Props) {
  const [editing, setEditing] = useState(false);

  const [title, setTitle] = useState(book.title);
  const [author, setAuthor] = useState(book.author);
  const [status, setStatus] = useState(book.status);

  if (editing) {
    return (
      <div className="book-card">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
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

        <div className="card-buttons">
          <button
            className="save-btn"
            onClick={() => {
              onEdit({
                ...book,
                title,
                author,
                status,
              });

              setEditing(false);
            }}
          >
            Salvar
          </button>

          <button
            className="cancel-btn"
            onClick={() => setEditing(false)}
          >
            Cancelar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="book-card">
      <h3>{book.title}</h3>

      <p>
        <strong>Autor:</strong> {book.author}
      </p>

      <p>
        <strong>Status:</strong> {book.status}
      </p>

      <div className="card-buttons">
        <button
          className="delete-btn"
          onClick={() => onDelete(book._id!)}
        >
          Excluir
        </button>

        <button
          className="edit-btn"
          onClick={() => setEditing(true)}
        >
          Editar
        </button>
      </div>
    </div>
  );
}

export default BookItem;