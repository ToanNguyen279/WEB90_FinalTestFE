import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const Position = ({ setIsOpen }) => {

    const [teacherPosition, setTeacherPosition] = useState([])

    useEffect(() => {
        const fetchTeacherPosition = async () => {
            const res = await axios.get("http://localhost:8080/teacher-positions")
            console.log("Teacher position", res.data)
            setTeacherPosition(res.data.data)
        }
        fetchTeacherPosition()
    }, [])

    return (
        <div>
            <div className='flex justify-end limit'>
                <button onClick={() => setIsOpen(true)} className='btn rounded-full p-[5px] font-bold'>Tạo vị trí</button>
            </div>

            <div className='limit'>
                <ul className='flex bg-gray-200 font-bold pt-1 pb-1'>
                    <li className='w-[10%]'>STT</li>
                    <li className='w-[10%]'>Mã</li>
                    <li className='w-[40%]'>Tên</li>
                    <li className='w-[40%]'>Mô tả</li>
                </ul>

                {teacherPosition.map((item, index) => (
                    <div className='flex gap-1 pt-1 pb-1 border-b-gray-600 border-b-1'>
                        <div className='w-[10%] truncate '>{index + 1}</div>
                        <div className='w-[10%] truncate'>{item.code}</div>
                        <div className='w-[40%] truncate'>{item.name}</div>
                        <div className='w-[40%] truncate'>{item.des}</div>
                    </div>
                ))}

            </div>
        </div>
    )
}

export default Position