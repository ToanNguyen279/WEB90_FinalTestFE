import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const Teacher = ({ setIsOpen }) => {

    const [teacher, setTeacher] = useState([])

    const [page, setPage] = useState(1)

    const [limit, setLimit] = useState(5)

    const [totalPage, setTotalPage] = useState(0)

    const [totalTeacher, setTotalTeacher] = useState(0)

    useEffect(() => {
        const fetchTeacher = async () => {
            try {
                const res = await axios.get(`http://localhost:8080/teachers?page=${page}&limit=${limit}`)
                console.log(res.data)
                setTeacher(res.data.data)
                setTotalPage(res.data.totalPage)
                setTotalTeacher(res.data.totalTeacher)
            } catch (err) {
                console.log(err.message)
            }
        }
        fetchTeacher()
    }, [page, limit])

    console.log(teacher)

    const listPages = Array.from({ length: totalPage }, (_, i) => i + 1);

    return (
        <>
            <div className='flex justify-end limit'>
                <button onClick={() => setIsOpen(true)} className='btn rounded-full p-[5px] font-bold'>Tạo Giáo viên</button>
            </div>

            <div className='limit'>
                <ul className='flex bg-gray-200 font-bold pt-1 pb-1'>
                    <li className='w-[10%]'>Mã</li>
                    <li className='w-[20%]'>Giáo viên</li>
                    <li className='w-[20%]'>Trình độ</li>
                    <li className='w-[10%]'>Bộ môn</li>
                    <li className='w-[10%]'>TT Công tác</li>
                    <li className='w-[10%]'>Địa chỉ</li>
                    <li className='w-[10%]'>Trạng thái</li>
                    <li className='w-[10%]'>Hành động</li>
                </ul>

                {teacher.map((item) => (
                    <div className='flex gap-1 pt-1 pb-1 border-b-gray-600 border-b-1'>
                        <div className='w-[10%] truncate '>{item.code}</div>
                        <div className='w-[20%] truncate flex items-center gap-1'>
                            <div>
                                <img className='w-[50px]' src="/avatar.jpg" alt="" />
                            </div>

                            <div>
                                <h1>{item.userId.name}</h1>
                                <h2>{item.userId.email}</h2>
                                <h2>{item.userId.phoneNumber}</h2>

                            </div>
                        </div>
                        <div className='w-[20%] truncate'>
                            <h2>Bậc: {item.degrees?.[0]?.type || ""}</h2>

                            <h2>Chuyên ngành: {item.degrees?.[0]?.major || ""}</h2>
                        </div>
                        <div className='w-[10%] truncate'><h2>N/A</h2></div>
                        <div className='w-[10%] truncate'>{item.teacherPositionsId[0].name}</div>
                        <div className='w-[10%] truncate'>
                            <h2>{item.userId.address}</h2>
                        </div>
                        <div className='w-[10%] truncate'>Trạng thái</div>
                        <div className='w-[10%] truncate'><span>Chi tiết</span></div>
                    </div>
                ))}

                <div className='flex justify-end items-center gap-1'>

                    <h1>Tổng: {totalTeacher}</h1>


                    <div className='flex gap-2'>
                        {listPages.map((item) => (
                            <div className={item === page ? 'border border-blue-300 p-2' : 'p-2'} onClick={() => setPage(+item)}>{item}</div>
                        ))}

                    </div>


                    <select value={limit} onChange={(e) => {
                        setLimit(e.target.value)
                        setPage(1)
                    }}>
                        {[5, 10, 15].map((item) => (
                            <option value={item}>{item}</option>
                        ))}
                    </select>


                </div>


            </div>
        </>
    )
}

export default Teacher