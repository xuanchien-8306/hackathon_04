import { PlusOutlined } from '@ant-design/icons';
import { Input, Button } from 'antd';
import type { Book } from '../type';
import { useState } from 'react';

interface Props{
    onAdd: (book: Book) => void;
}

export default function Form({onAdd}: Props) {

    const [title, setTitle] = useState("");

    const handleAdd = () => {
    if (!title.trim()) return;

    // chỉ gửi title, để App tự tạo id
    const newBook: Book = { id: 0, title }; 
    onAdd(newBook);
    setTitle(""); // reset input
  };

    
  return (
    <div className="flex justify-center mt-10">
        <div className='flex gap-[8px] w-[800px] '>
            <Input placeholder="Nhập tiêu đề sách" onChange={(e) => setTitle(e.target.value)} value={title}/>
            <Button onClick={handleAdd} type="primary" icon={<PlusOutlined />}>   
                Thêm mới
            </Button>
        </div>
    </div>      
  )     
}
