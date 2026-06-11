import type { Book } from "../types/Book";
import BookItem from "./BookItem";

type Props = {
  books: Book[];
  onDelete: (id: string) => void;
  onEdit: (book: Book) => void;
};

function BookList({ books, onDelete, onEdit }: Props) {
  return (
    <div className="books-grid">
      {books.map((book) => (
        <BookItem 
        key={book._id}
        book={book}
        onDelete={onDelete}
        onEdit={onEdit} 
        />
      ))}
    </div>
  );
}

export default BookList;