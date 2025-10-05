import React, { useState } from 'react'
import axios from 'axios'

const ModalPosition = ({ setIsOpen }) => {

    const [data, setData] = useState({
        name: "",
        code: "",
        des: ""
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSave = async (e) => {
        e.preventDefault();
        setIsOpen(false)
        console.log("formdata", data)

        try {
            const res = await axios.post("http://localhost:8080/teacher-positions", data)
            console.log("Server trả về:", res.data);
            alert("Thêm vị trí thành công!")

        } catch (error) {
            console.log(error.message)
        }
    }

    return (
        <div>
            <div className=" modal bg-black/30 fixed inset-0 flex items-center justify-center z-50">
                <div className="bg-white rounded-xl p-6 w-[1000px] h-[600px] relative flex justify-center flex-col gap-5">
                    <div className='flex flex-col gap-5'>
                        <div className='flex justify-end'>
                            <button onClick={() => setIsOpen(false)} className=" btn rounded-full p-[5px] font-bold">Đóng</button>
                        </div>

                        <div className='font-bold'>
                            <h1>Tạo thông tin vị trí</h1>
                        </div>

                        <div>
                            <h2 className='font-bold'>Mã</h2>
                            <input className='inputModal p-2' onChange={handleChange} name='code' placeholder='Nhập mã vị trí' type="text" />
                        </div>

                        <div>
                            <h2 className='font-bold'>Tên</h2>
                            <input className='inputModal p-2' onChange={handleChange} name='name' placeholder='Nhập tên vị trí' type="text" />
                        </div>

                        <div>
                            <h2 className='font-bold'>Mô tả</h2>
                            <input className='inputModal p-2' onChange={handleChange} name='des' placeholder='Nhập mô tả vị trí' type="text" />
                        </div>
                    </div>

                    <button className=" btn rounded-full p-[5px] font-bold" onClick={handleSave}>
                        Save
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ModalPosition