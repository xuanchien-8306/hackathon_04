import React from 'react'
import { BookFilled } from '@ant-design/icons';

export default function Header() {
  return (
    <div className='bg-black text-white d-flex flex-column justify-center items-center  '>
        <h2 className=''><BookFilled/> Quản lý sách</h2>
        <p>Quản lý, chỉnh sửa và cập nhật danh sách trong hệ thống</p>
    </div>
  )
}
