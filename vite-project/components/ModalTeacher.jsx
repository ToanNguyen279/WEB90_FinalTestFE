import React from 'react'
import { useState } from 'react'
import { DatePicker } from "antd";
import dayjs from 'dayjs'
import { useEffect } from 'react';
import axios from 'axios';


const ModalTeacher = ({ setIsOpen }) => {

    const [position, setPosition] = useState([])

    const [positionTarget, setPositionTarget] = useState("Chọn vị trí công tác")

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phoneNumber: "",
        address: "",
        identity: "",
        dob: "",
        role: "TEACHER",
        teacherPositionsId: []
    })

    useEffect(() => {
        const fetchPosition = async () => {
            try {
                const res = await axios.get("http://localhost:8080/teacher-positions")
                setPosition(res.data.data)

            } catch (error) {
                console.log(error.message)
            }
        }

        fetchPosition()
    }, [])

    const dateFormat = "DD/MM/YYYY"

    const handleDateChange = (date) => {
        setFormData((prev) => ({
            ...prev,
            dob: date.toISOString()
        }))
        console.log(formData)
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        console.log(value)
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleChangeArray = (e) => {
        setPositionTarget(e.target.value)
        setFormData((prev) => ({
            ...prev,
            teacherPositionsId: [...prev.teacherPositionsId, e.target.value]
        }))
    }

    const handleSave = async (e) => {
        e.preventDefault();
        setIsOpen(false)
        console.log("formdata", formData)

        try {
            const res = await axios.post("http://localhost:8080/teachers", formData)
            console.log("Server trả về:", res.data);
            alert("Thêm giáo viên thành công!")

        } catch (error) {
            console.log(error.message)
        }


    }
    return (
        <>
            <div className=" modal bg-black/30 fixed inset-0 flex items-center justify-center z-50">
                <div className="bg-white rounded-xl p-6 w-[1000px] h-[600px] relative flex justify-center flex-col gap-5">
                    <div className='flex flex-col gap-5'>
                        <div className='flex justify-end'>
                            <button onClick={() => setIsOpen(false)} className=" btn rounded-full p-[5px] font-bold">Đóng</button>
                        </div>

                        <div>
                            <h1>Tạo thông tin giáo viên</h1>
                        </div>

                        <div className='flex gap-5 items-center'>
                            <div className='w-[30%]'>
                                <img src="/avatar.jpg" alt="" />
                            </div>

                            <div className='w-[70%]'>
                                <div class="flex items-center gap-3">
                                    <div class="flex-1 border-t border-indigo-200"></div>
                                    <h2 class="text-gray-800 font-semibold whitespace-nowrap">Thông tin cá nhân</h2>
                                    <div class="flex-5 border-t border-indigo-200"></div>
                                </div>

                                <div className='grid grid-cols-2 gap-5'>
                                    <div>
                                        <h2>Họ và tên</h2>
                                        <input className='inputModal p-2' onChange={handleChange} name='name' type="text" placeholder='VD: Nguyễn Văn A' />
                                    </div>

                                    <div>
                                        <h2>Ngày sinh</h2>

                                        <DatePicker
                                            format={dateFormat}
                                            value={formData.dob ? dayjs(formData.dob) : null}
                                            className="w-full p-2 border rounded"
                                            onChange={handleDateChange}
                                        />
                                    </div>

                                    <div>
                                        <h2>Số điện thoại</h2>
                                        <input className='inputModal p-2' onChange={handleChange} name='phoneNumber' type="text" placeholder='VD: Nguyễn Văn A' />
                                    </div>

                                    <div>
                                        <h2>Email</h2>
                                        <input className='inputModal p-2' onChange={handleChange} name='email' type="text" placeholder='VD: Nguyễn Văn A' />
                                    </div>

                                    <div>
                                        <h2>Số CCCD</h2>
                                        <input className='inputModal p-2' onChange={handleChange} name='identity' type="text" placeholder='VD: Nguyễn Văn A' />
                                    </div>

                                    <div>
                                        <h2>Địa chỉ</h2>
                                        <input className='inputModal p-2' onChange={handleChange} name='address' type="text" placeholder='VD: Nguyễn Văn A' />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='flex flex-col gap-3'>
                        <div class="flex items-center gap-3">
                            <div class="flex-1 border-t border-indigo-200"></div>
                            <h2 class="text-gray-800 font-semibold whitespace-nowrap">Thông tin công tác</h2>
                            <div class="flex-5 border-t border-indigo-200"></div>
                        </div>

                        <select className='p-2' value={positionTarget} onChange={handleChangeArray} name="" id="">
                            <option value="Chọn vị trí công tác" disabled>Chọn vị trí công tác</option>
                            {position.map((item) => (
                                <option value={item._id}>{item.name}</option>
                            ))}
                        </select>
                    </div>

                    <button className=" btn rounded-full p-[5px] font-bold" onClick={handleSave}>
                        Save
                    </button>
                </div>
            </div>

        </>
    )
}

export default ModalTeacher