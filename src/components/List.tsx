import React, { useState } from 'react';
import type { Book } from '../type';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Modal, Input } from "antd";

interface Props {
  books: Book[];
  onEdit: (id: number, title:string) => void;
  onDelete: (id: number) => void;
}

export default function List({ books, onEdit, onDelete }: Props) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [currentBook, setCurrentBook] = useState<Book | null>(null);
  const [editTitle, setEditTitle] = useState("");

  //Modal sửa
  const openEditModal = (book: Book) => {
    setCurrentBook(book);
    setEditTitle(book.title);
    setIsEditModalOpen(true);
  }

  //Xác nhận sửa
  const handleEdit = () => {
    if(currentBook){
      onEdit(currentBook.id, editTitle);
    }else{
      setIsEditModalOpen(false);
    }
  }

    // mở modal xoá
  const openDeleteModal = (book: Book) => {
    setCurrentBook(book);
    setIsDeleteModalOpen(true);
  };

  // xác nhận xoá
  const handleDeleteOk = () => {
    if (currentBook) {
      onDelete(currentBook.id);
    }
    setIsDeleteModalOpen(false);
  };
  return (
    <div className="flex justify-center mt-10">
      <table className="w-[800px] border border-gray-300 shadow-md rounded-lg overflow-hidden">
        <thead className="bg-blue-500 text-white">
          <tr>
            <th className="px-4 py-2 text-left">Id</th>   
            <th className="px-4 py-2 text-left">Tiêu đề</th>
            <th className="px-4 py-2 text-center">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr
              key={b.id}
              className="border-t hover:bg-gray-100 transition-colors"
            >
              <td className="px-4 py-2">{b.id}</td>
              <td className="px-4 py-2">{b.title}</td>
              <td className="px-4 py-2 text-center space-x-2">
                <button className="p-2 text-blue-600 hover:bg-blue-100 rounded" onClick={() => openEditModal(b)}>
                  <EditOutlined />
                </button>
                <button className="p-2 text-red-600 hover:bg-red-100 rounded" onClick={() => openDeleteModal(b)}>
                  <DeleteOutlined />
                </button>
              </td>
            </tr>
          ))}
          {books.length === 0 && (
            <tr>
              <td
                colSpan={3}
                className="text-center text-gray-500 py-4 italic"
              >
                Chưa có sách nào
              </td>
            </tr>
          )}
        </tbody>
      </table>

            {/* Modal sửa */}
      <Modal
        title="Sửa sách"
        open={isEditModalOpen}
        onOk={handleEdit}
        onCancel={() => setIsEditModalOpen(false)}
        okText="Lưu"
        cancelText="Hủy"
      >
        <Input
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
        />
      </Modal>

      {/* Modal xoá */}
      <Modal
        title="Xác nhận xoá"
        open={isDeleteModalOpen}
        onOk={handleDeleteOk}
        onCancel={() => setIsDeleteModalOpen(false)}
        okText="Xoá"
        cancelText="Hủy"
        okButtonProps={{ danger: true }}
      >
        <p>
          Bạn có chắc muốn xoá sách{" "}
          <b>{currentBook?.title}</b> không?
        </p>
      </Modal>

    </div>  
  );
}
