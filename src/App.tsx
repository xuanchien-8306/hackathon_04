import { useState } from "react";
import Form from "./components/Form"
import Header from "./components/Header"
import type { Book } from "./type";
import List from "./components/List";

function App() {
  const [books, setBooks] = useState<Book[]>([
    { id: 1, title: "Đắc nhân tâm" }
  ]);

  //Thêm
  const handleAddBook = (book: Book) => {
    const newBook = {
      ...book,
      id:books[books.length - 1].id + 1,
    };
    setBooks([...books, newBook]);
  }

  //Sửa
  const handleEdit = (id: number, title: string) => {
    setBooks(
      books.map((b) => (b.id === id ? {...b, title} : b))
    )
  }

  //xoá
  const handleDelete = (id: number) => {
    setBooks(books.filter((b) => b.id !== id));
  }

  return (
    <div>
      <Header/>
      <Form onAdd={handleAddBook}/>
      <List books={books} onEdit={handleEdit} onDelete={handleDelete}/>
    </div>
  )
}

export default App
